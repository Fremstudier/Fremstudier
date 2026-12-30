"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import posthog from "posthog-js";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { FRESH, setInspire } from "@/lib/inspire";
import { QUESTIONS } from "@/lib/questions";
import { QUICK, quickWishes } from "@/lib/quick";
import { Logo } from "./Logo";
import { Mini } from "./Spots";

const KEY = "frem:start";

// Runs before the first paint on the front page. Shows the start page once per device.
// /?start shows it again, and /?hopp goes straight in.
const SHOW = `try{var q=location.search;if(/[?&]start\\b/.test(q)||(!/[?&]hopp\\b/.test(q)&&!localStorage.getItem("${KEY}")))document.documentElement.dataset.start="1"}catch(e){}`;

// The first screen is see-through, with the front page's own landscape behind it.
export function StartPage() {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const closing = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [at, setAt] = useState(-1);
  const [answers, setAnswers] = useState<(number | null)[]>([]);

  // A real modal dialog keeps the keyboard and screen readers on the start page.
  useEffect(() => {
    clearTimeout(closing.current);
    const d = dialog.current;
    if (!d || !document.documentElement.dataset.start) return;
    if (!d.open) d.showModal();
    title.current?.focus();
    // Leaving the front page closes the start page too. The wait lets an effect that
    // only restarts (React does this in development) keep it open.
    return () => {
      closing.current = setTimeout(() => {
        delete document.documentElement.dataset.start;
        d.close();
      }, 0);
    };
  }, []);

  useEffect(() => {
    if (at < 0) return;
    dialog.current?.scrollTo({ top: 0 });
    title.current?.focus();
  }, [at]);

  const seen = (choice: string) => {
    try { localStorage.setItem(KEY, "1"); } catch {}
    posthog.capture("start_page_choice", { choice });
  };
  const skip = (e: { preventDefault: () => void }) => {
    e.preventDefault();
    seen(at < 0 ? "skip" : "test_stopped");
    delete document.documentElement.dataset.start;
    dialog.current?.close();
  };
  const begin = (e: MouseEvent) => { e.preventDefault(); seen("elev"); setAt(0); };

  const answer = (option: number | null) => {
    const next = [...answers.slice(0, at), option];
    setAnswers(next);
    if (at + 1 < QUICK.length) { setAt(at + 1); return; }
    const wishes = quickWishes(next);
    posthog.capture("start_test_completed", { answered_question_count: next.filter((a) => a !== null).length });
    // Without a single interest there is nothing to match on, so the chat on "Usikker?" takes over.
    setInspire(wishes.some((w) => w.kind === "like") ? { ...FRESH, boosts: wishes, quick: true, step: QUESTIONS.length + 1 } : FRESH);
    router.push("/usikker");
  };

  const q = at < 0 ? null : QUICK[at];
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SHOW }} />
      <dialog ref={dialog} className="start" data-stage={q ? "test" : "who"} aria-labelledby="start-h" onCancel={skip}>
        {!q ? (
          <div className="start-in" key="who">
            <span className="start-logo"><Logo /></span>
            <h1 id="start-h" ref={title} tabIndex={-1}>Finn ut hva du kan bli.</h1>
            <div className="start-pick">
              <Link className="btn" href="/usikker" onClick={begin}><b>Jeg er elev</b><span>Fem spørsmål, 30 sekunder</span></Link>
              <Link className="btn second" href="/foresatte" onClick={() => seen("foresatt")}><b>Jeg er foresatt</b><span>Fakta om å studere i Norge</span></Link>
            </div>
            <div className="start-row">
              <Link className="start-link" href="/usikker" onClick={() => { seen("question"); setInspire(FRESH); }}>Still et spørsmål</Link>
              <Link className="start-link" href="/?hopp" onClick={skip}>Til nettsiden</Link>
            </div>
          </div>
        ) : (
          <div className="start-in" key={at}>
            <div className="start-bar">
              <button className="start-back" type="button" onClick={() => setAt(at - 1)} aria-label="Tilbake"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>
              <span className="start-steps" role="img" aria-label={`Spørsmål ${at + 1} av ${QUICK.length}`}>
                {QUICK.map((x, i) => <i key={x.q} data-on={i <= at} />)}
              </span>
              <Link className="start-link" href="/?hopp" onClick={skip}>Avslutt</Link>
            </div>
            <h1 id="start-h" ref={title} tabIndex={-1}>{q.q}</h1>
            <ul className={q.options.some((o) => o.art) ? "start-cards" : "start-options"}>
              {q.options.map((o, i) => (
                <li key={o.label}><button type="button" onClick={() => answer(i)}>{o.art && <Mini name={o.art} />}<span>{o.label}</span></button></li>
              ))}
            </ul>
            {q.options.some((o) => o.art) && <button className="start-link" type="button" onClick={() => answer(null)}>Ingen av disse</button>}
          </div>
        )}
      </dialog>
    </>
  );
}
