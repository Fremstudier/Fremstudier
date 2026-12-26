"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import posthog from "posthog-js";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { FRESH, setInspire } from "@/lib/inspire";
import { QUESTIONS } from "@/lib/questions";
import { Spot } from "./Spots";

const KEY = "frem:start";

// Runs before the first paint on the front page. Shows the start page once per device.
// /?start shows it again, and /?hopp goes straight in.
const SHOW = `try{var q=location.search;if(/[?&]start\\b/.test(q)||(!/[?&]hopp\\b/.test(q)&&!localStorage.getItem("${KEY}")))document.documentElement.dataset.start="1"}catch(e){}`;

// Four of the questions from "Usikker?", with six answers each, so one tap is enough.
// The numbers point into QUESTIONS, and the answers lead to the same list of studies.
const TEST: { step: number; q: string; options: number[] }[] = [
  { step: 0, q: "Hva gjør du helst en fridag?", options: [0, 1, 2, 3, 4, 5] },
  { step: 1, q: "Hvilket fag liker du best?", options: [0, 2, 3, 4, 7, 10] },
  { step: 3, q: "Hva vil du at jobben din skal gjøre?", options: [0, 2, 3, 4, 6, 7] },
  { step: 4, q: "Hvor ser du deg selv jobbe?", options: [0, 1, 2, 3, 5, 8] },
];

export function StartPage() {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const closing = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [at, setAt] = useState(-1);
  const [picks, setPicks] = useState<Record<number, number[]>>({});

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
  const leave = () => {
    delete document.documentElement.dataset.start;
    dialog.current?.close();
  };
  const skip = (e: { preventDefault: () => void }) => { e.preventDefault(); seen("skip"); leave(); };
  const begin = (e: MouseEvent) => { e.preventDefault(); seen("elev"); setAt(0); };

  const answer = (option: number | null) => {
    const next = { ...picks, [TEST[at].step]: option === null ? [] : [option] };
    setPicks(next);
    if (at + 1 < TEST.length) { setAt(at + 1); return; }
    const answered = Object.values(next).filter((p) => p.length).length;
    posthog.capture("start_test_completed", { answered_question_count: answered });
    // With no answers there is nothing to match on, so the chat on "Usikker?" takes over.
    setInspire(answered ? { ...FRESH, picks: next, step: QUESTIONS.length + 1 } : FRESH);
    router.push("/usikker");
  };

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SHOW }} />
      <dialog ref={dialog} className="start" aria-labelledby="start-h" onCancel={skip}>
        {at < 0 ? (
          <div className="start-in" key="who">
            <Spot name="signpost" />
            <h1 id="start-h" ref={title} tabIndex={-1}>Velkommen til Frem. Hvem er du?</h1>
            <div className="start-pick">
              <Link className="btn" href="/usikker" onClick={begin}>Jeg er elev<span>Ta en test på 30 sekunder</span></Link>
              <Link className="btn second" href="/foresatte" onClick={() => seen("foresatt")}>Jeg er foresatt<span>Få fakta om å studere i Norge</span></Link>
            </div>
            <Link className="start-link" href="/?hopp" onClick={skip}>Gå rett til nettsiden</Link>
          </div>
        ) : (
          <div className="start-in" key={at}>
            <div className="start-steps" aria-hidden="true"><span style={{ width: `${((at + 1) / TEST.length) * 100}%` }} /></div>
            <p className="small">Spørsmål {at + 1} av {TEST.length}</p>
            <h1 id="start-h" ref={title} tabIndex={-1}>{TEST[at].q}</h1>
            <ul className="start-options">
              {TEST[at].options.map((o) => (
                <li key={o}><button type="button" onClick={() => answer(o)}>{QUESTIONS[TEST[at].step].options[o].label}</button></li>
              ))}
              <li><button type="button" onClick={() => answer(null)}>Ingen av disse</button></li>
            </ul>
            <div className="start-row">
              <button className="start-link" type="button" onClick={() => setAt(at - 1)}>Tilbake</button>
              <Link className="start-link" href="/?hopp" onClick={skip}>Avslutt testen</Link>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
