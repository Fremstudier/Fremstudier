"use client";

import { useState } from "react";
import { MAX_EXTRA, fmtGrade, parseGrade } from "@/lib/data";
import { setGrade, useGrade } from "@/lib/grade";

const EXTRA_STEPS = Array.from({ length: MAX_EXTRA * 2 }, (_, i) => (i + 1) / 2);

// The same fields everywhere, so a grade typed once is there on every page.
export function GradeFields({ idPrefix }: { idPrefix: string }) {
  const { raw, extra, hasR1, remember } = useGrade();
  const grade = parseGrade(raw);
  const bad = raw !== "" && grade === null;
  // First a yes or no, and only then how many points, so nobody has to know the rules to answer.
  const [asked, setAsked] = useState<boolean | null>(null);
  const yes = asked ?? extra > 0;
  const answer = (v: boolean) => {
    setAsked(v);
    setGrade({ extra: v ? extra || 0.5 : 0 });
  };
  return (
    <>
      <div className="grade-filter">
        <div className="field">
          <label htmlFor={`${idPrefix}-grade`}>Snitt eller poeng</label>
          <input
            className="input" id={`${idPrefix}-grade`} inputMode="decimal" autoComplete="off" placeholder="For eksempel 4,6"
            value={raw} onChange={(e) => setGrade({ raw: e.target.value })}
            aria-invalid={bad} aria-describedby={`${idPrefix}-grade-msg`}
          />
          <span id={`${idPrefix}-grade-msg`} className={bad ? "errtxt" : "hint"}>
            {bad ? "Skriv et snitt mellom 1,0 og 6,0, eller poeng (for eksempel 52,4)." : remember ? "Huskes bare på denne enheten. Sendes ingen steder." : "Lagres ikke, og sendes ingen steder."}
          </span>
        </div>
        {grade?.kind !== "poeng" && (
          <div className="field">
            <span className="label" id={`${idPrefix}-sci`}>Har du realfag eller språk som gir ekstrapoeng?</span>
            <div className="seg" role="group" aria-labelledby={`${idPrefix}-sci`}>
              <button type="button" aria-pressed={yes} onClick={() => answer(true)}>Ja</button>
              <button type="button" aria-pressed={!yes} onClick={() => answer(false)}>Nei</button>
            </div>
          </div>
        )}
        {grade?.kind !== "poeng" && yes && (
          <div className="field">
            <label htmlFor={`${idPrefix}-extra`}>Hvor mange ekstrapoeng?</label>
            <select className="input select" id={`${idPrefix}-extra`} value={extra || 0.5} onChange={(e) => setGrade({ extra: Number(e.target.value) })}>
              {EXTRA_STEPS.map((n) => <option key={n} value={n}>{fmtGrade(n)} poeng</option>)}
            </select>
            <span className="hint">R1 og R2 gir til sammen 1,5 poeng. Maks er 4.</span>
          </div>
        )}
      </div>
      <label className="check"><input type="checkbox" checked={hasR1} onChange={(e) => setGrade({ hasR1: e.target.checked })} />Jeg har Matematikk R1 eller tilsvarende</label>
      <label className="check"><input type="checkbox" checked={remember} onChange={(e) => setGrade({ remember: e.target.checked })} />Husk karakterene på denne enheten</label>
    </>
  );
}
