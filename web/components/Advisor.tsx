"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { needsHuman, OPENING, respond, type Chip, type Msg } from "@/lib/advisor";
import { getGrade, setGrade } from "@/lib/grade";
import { FRESH, getInspire, setInspire, useInspire } from "@/lib/inspire";
import { indexRows, vocabOf, type Indexed, type StudyRow } from "@/lib/match";
import { StateIcon } from "./StateIcon";

type Reply = { say: string[]; picks: { name: string; href: string; meta: string }[]; links: { href: string; label: string }[] };

/** Asks the AI. Any trouble gives null, and then the program in lib/advisor answers instead. */
async function askAi(chat: Msg[], text: string): Promise<Msg | null> {
  // A hard moment earlier in the talk stays out of what is sent.
  const kept = chat.filter((m, i) => !(m.from === "you" ? needsHuman(m.text) : chat[i - 1]?.from === "you" && needsHuman((chat[i - 1] as { text: string }).text)));
  const turns = kept.slice(-8).map((m) => (m.from === "you" ? { from: "you", text: m.text } : { from: "frem", text: [...m.say, ...(m.picks ?? []).map((p) => `${p.name} (${p.meta})`), ...(m.ask ? [m.ask] : [])].join("\n") }));
  if (turns[0]?.from === "frem") turns.unshift({ from: "you", text: "Hei" });
  try {
    const r = await fetch("/api/spor", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ turns: [...turns, { from: "you", text }] }), signal: AbortSignal.timeout(28_000) });
    if (!r.ok) return null;
    const a = (await r.json()) as Reply;
    return { from: "frem", say: a.say, picks: a.picks.map((p) => ({ key: p.href, ...p })), links: a.links.length ? a.links : undefined };
  } catch { return null; }
}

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
            <li key={p.href}>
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

/**
 * A conversation about what to study. Without the AI everything happens in the browser; see
 * lib/advisor. With it, and only after a yes, written questions go to lib/agent on the server.
 */
export function Advisor({ ai, onQuestions, onList }: { ai: boolean; onQuestions: () => void; onList: () => void }) {
  const { chat, ai: said } = useInspire();
  const [waiting, setWaiting] = useState("");
  const [consent, setConsent] = useState("");
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const log = useRef<HTMLOListElement>(null);
  const field = useRef<HTMLInputElement>(null);

  // Fetch early, so the first answer comes at once.
  useEffect(() => { loadRows().catch(() => undefined); }, []);

  // Coming from the test, the talk is already under way, so start there and not at the top of the page.
  const box = useRef<HTMLElement>(null);
  useEffect(() => { if (getInspire().chat[0]?.from === "frem") box.current?.scrollIntoView({ block: "start" }); }, []);

  const asks = useRef<HTMLDivElement>(null);
  useEffect(() => { if (consent) asks.current?.scrollIntoView({ block: "center" }); }, [consent]);

  const toMine = () => requestAnimationFrame(() => {
    const mine = log.current?.querySelectorAll(".chat-you");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    mine?.[mine.length - 1]?.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
  });

  const send = async (input: { text: string } | { chip: Chip }) => {
    if (busy) return;
    if ("chip" in input && input.chip.open === "list") return onList();
    if ("text" in input && !input.text.trim()) return;
    // Ask before the first question leaves the browser, and never for someone in a hard place.
    const human = "text" in input && needsHuman(input.text);
    if (ai && "text" in input && !human && !getInspire().ai) { setConsent(input.text.trim()); field.current?.blur(); return; }
    setBusy(true);
    setFailed(false);
    try {
      if (ai && "text" in input && !human && getInspire().ai === "yes") {
        const text = input.text.trim();
        setDraft("");
        setWaiting(text);
        if (window.matchMedia("(pointer: coarse)").matches) field.current?.blur();
        toMine();
        const reply = await askAi(getInspire().chat, text);
        setWaiting("");
        if (reply) { setInspire({ chat: [...getInspire().chat, { from: "you", text }, reply] }); toMine(); return; }
      }
      const { rows, vocab } = await loadRows();
      const r = respond({ state: getInspire(), rows, vocab, grades: getGrade() }, input);
      setInspire(r.state);
      if (r.grades) setGrade(r.grades);
      if ("text" in input) setDraft("");
      // On a phone the keyboard would cover the answer.
      if (window.matchMedia("(pointer: coarse)").matches) field.current?.blur();
      toMine();
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  const choose = (answer: "yes" | "no") => {
    const text = consent;
    setInspire({ ai: answer });
    setConsent("");
    void send({ text });
  };

  return (
    <section className="chat" ref={box} aria-label="Snakk med Frem">
      <ol className="chat-log" ref={log} role="log" aria-live="polite">
        {chat[0]?.from !== "frem" && <Said m={OPENING} first live={chat.length === 0} onChip={(chip) => send({ chip })} />}
        {chat.map((m, i) => <Said key={i} m={m} live={i === chat.length - 1} onChip={(chip) => send({ chip })} />)}
        {waiting && <><li className="chat-you"><span className="sr-only">Du: </span>{waiting}</li><li className="chat-frem"><p className="muted chat-wait">Leter i studiene<span aria-hidden="true"><i /><i /><i /></span></p></li></>}
      </ol>
      {consent && (
        <div className="chat-consent" ref={asks} role="group" aria-labelledby="ki-h">
          <h2 className="d3" id="ki-h">Skal en KI svare deg?</h2>
          <p>Da sendes det du skriver til Claude, en KI fra det amerikanske selskapet Anthropic. Frem lagrer det ikke. Ikke skriv navn, adresse eller andre private ting. En KI kan ta feil, så sjekk viktige ting hos skolen.</p>
          <button className="btn" type="button" onClick={() => choose("yes")}>Ja, jeg er 15 år eller eldre</button>
          <button className="btn alt" type="button" onClick={() => choose("no")}>Nei, svar uten KI</button>
        </div>
      )}
      <form className="chat-form" onSubmit={(e) => { e.preventDefault(); void send({ text: draft }); }}>
        {failed && <p role="alert">Vi fikk ikke hentet studiene. Sjekk nettet og prøv igjen.</p>}
        <div className="chat-field">
          <label className="sr-only" htmlFor="chat-text">Skriv til Frem</label>
          <input id="chat-text" ref={field} value={draft} maxLength={300} autoComplete="off" enterKeyHint="send" placeholder={chat.length ? "Skriv her" : "Jeg liker … / Hva er …?"} onChange={(e) => setDraft(e.target.value)} />
          <button type="submit" aria-label="Send" disabled={busy}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg></button>
        </div>
      </form>
      {ai && said === "yes"
        ? <p className="small muted">Du snakker med en KI, og den kan ta feil. Sjekk viktige ting hos skolen eller Samordna opptak. <button type="button" className="link-btn" onClick={() => setInspire({ ai: "no" })}>Slå av KI</button></p>
        : <p className="small muted">{ai && !said ? "Du velger selv om en KI skal svare. Vi spør før noe sendes." : "Ikke en KI. Svarene hentes fra studiene på Frem, og det du skriver blir i nettleseren din."}{ai && said === "no" && <> <button type="button" className="link-btn" onClick={() => setInspire({ ai: undefined })}>Bruk KI</button></>}</p>}
      <div className="chat-foot">
        {chat.length > 0
          ? <><button type="button" className="link-btn" onClick={onList}>Se hele listen</button><button type="button" className="link-btn" onClick={() => { setInspire(FRESH); window.scrollTo({ top: 0 }); }}>Begynn på nytt</button></>
          : <button type="button" className="link-btn" onClick={onQuestions}>Vil du heller svare på faste spørsmål?</button>}
      </div>
    </section>
  );
}
