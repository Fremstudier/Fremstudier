"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { OPENING, respond, type Chip, type Msg } from "@/lib/advisor";
import { getGrade, setGrade } from "@/lib/grade";
import { FRESH, getInspire, setInspire, useInspire } from "@/lib/inspire";
import { indexRows, vocabOf, type Indexed, type StudyRow } from "@/lib/match";
import { StateIcon } from "./StateIcon";

let cache: Promise<{ rows: Indexed[]; vocab: string[] }> | null = null;

/** The catalogue, fetched once per visit and shared by the chat and the list. */
export function loadRows() {
  cache ??= fetch("/api/inspirasjon").then((r) => {
    if (!r.ok) throw new Error(String(r.status));
    return r.json();
  }).then((d: StudyRow[]) => {
    const rows = indexRows(d);
    return { rows, vocab: vocabOf(rows) };
  }).catch((e) => { cache = null; throw e; });
  return cache;
}

function Go({ href, children }: { href: string; children: React.ReactNode }) {
  if (href.startsWith("/")) return <Link href={href}>{children}</Link>;
  if (href.startsWith("tel:")) return <a href={href}>{children}</a>;
  return <a href={href} target="_blank" rel="noopener">{children}</a>;
}

function Said({ m, live, first, onChip }: { m: Msg; live: boolean; first?: boolean; onChip: (c: Chip) => void }) {
  if (m.from === "you") return <li className="chat-you"><span className="sr-only">Du: </span>{m.text}</li>;
  return (
    <li className={m.urgent ? "chat-frem chat-urgent" : "chat-frem"}>
      <span className="sr-only">Frem:</span>
      {m.say.map((s, i) => <p key={i} className={first ? "chat-first" : undefined}>{s}</p>)}
      {m.rows && <dl className="chat-rows">{m.rows.map(([a, b], i) => <div key={i}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>}
      {m.picks && m.picks.length > 0 && (
        <ul className="chat-picks">
          {m.picks.map((p) => (
            <li key={p.name}>
              <Link href={p.href}>
                <b>{p.name}</b>
                <span className="muted">{p.meta}</span>
                {p.hook && <span>{p.hook}</span>}
                {p.fit && <span className={`state ${p.fit.state}`}><StateIcon state={p.fit.state} />{p.fit.text}</span>}
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {m.links && <div className="chat-links">{m.links.map((l) => <Go key={l.href} href={l.href}>{l.label}</Go>)}</div>}
      {/* Only the newest question can be answered, so old buttons do not pile up. */}
      {live && m.ask && <p className="chat-ask">{m.ask}</p>}
      {live && m.chips && <ul className="field-filter">{m.chips.map((c) => <li key={c.label}><button type="button" onClick={() => onChip(c)}>{c.label}</button></li>)}</ul>}
    </li>
  );
}

/** A conversation about what to study. Everything happens in the browser; see lib/advisor. */
export function Advisor({ onQuestions, onList }: { onQuestions: () => void; onList: () => void }) {
  const { chat } = useInspire();
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const log = useRef<HTMLOListElement>(null);
  const field = useRef<HTMLInputElement>(null);

  // Fetch early, so the first answer comes at once.
  useEffect(() => { loadRows().catch(() => undefined); }, []);

  const send = async (input: { text: string } | { chip: Chip }) => {
    if (busy) return;
    if ("chip" in input && input.chip.open === "list") return onList();
    if ("text" in input && !input.text.trim()) return;
    setBusy(true);
    setFailed(false);
    try {
      const { rows, vocab } = await loadRows();
      const r = respond({ state: getInspire(), rows, vocab, grades: getGrade() }, input);
      setInspire(r.state);
      if (r.grades) setGrade(r.grades);
      if ("text" in input) setDraft("");
      // On a phone the keyboard would cover the answer.
      if (window.matchMedia("(pointer: coarse)").matches) field.current?.blur();
      requestAnimationFrame(() => {
        const mine = log.current?.querySelectorAll(".chat-you");
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        mine?.[mine.length - 1]?.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
      });
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="chat" aria-label="Snakk med Frem">
      <ol className="chat-log" ref={log} role="log" aria-live="polite">
        <Said m={OPENING} first live={chat.length === 0} onChip={(chip) => send({ chip })} />
        {chat.map((m, i) => <Said key={i} m={m} live={i === chat.length - 1} onChip={(chip) => send({ chip })} />)}
      </ol>
      <form className="chat-form" onSubmit={(e) => { e.preventDefault(); void send({ text: draft }); }}>
        {failed && <p role="alert">Vi fikk ikke hentet studiene. Sjekk nettet og prøv igjen.</p>}
        <div className="chat-field">
          <label className="sr-only" htmlFor="chat-text">Skriv til Frem</label>
          <input id="chat-text" ref={field} value={draft} maxLength={300} autoComplete="off" enterKeyHint="send" placeholder={chat.length ? "Skriv her" : "Jeg liker … / Hva er …?"} onChange={(e) => setDraft(e.target.value)} />
          <button type="submit" aria-label="Send" disabled={busy}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg></button>
        </div>
      </form>
      <p className="small muted">Ikke en KI. Svarene hentes fra studiene på Frem, og det du skriver blir i nettleseren din.</p>
      <div className="chat-foot">
        {chat.length > 0
          ? <><button type="button" className="link-btn" onClick={onList}>Se hele listen</button><button type="button" className="link-btn" onClick={() => { setInspire(FRESH); window.scrollTo({ top: 0 }); }}>Begynn på nytt</button></>
          : <button type="button" className="link-btn" onClick={onQuestions}>Vil du heller svare på faste spørsmål?</button>}
      </div>
    </section>
  );
}
