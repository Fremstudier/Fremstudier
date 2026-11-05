"use client";

import { MAX_EXTRA, fmtGrade, parseGrade } from "@/lib/data";
import { setGrade, useGrade } from "@/lib/grade";

const EXTRA_STEPS = Array.from({ length: MAX_EXTRA * 2 + 1 }, (_, i) => i / 2);

// The same fields everywhere, so a grade typed once is there on every page.
export function GradeFields({ idPrefix }: { idPrefix: string }) {
  const { raw, extra, hasR1 } = useGrade();
  const grade = parseGrade(raw);
  const bad = raw !== "" && grade === null;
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
            {bad ? "Skriv et snitt mellom 1,0 og 6,0, eller poeng (for eksempel 52,4)." : "Lagres ikke, og sendes ingen steder."}
          </span>
        </div>
        {grade?.kind !== "poeng" && (
          <div className="field">
            <label htmlFor={`${idPrefix}-extra`}>Realfags- og språkpoeng</label>
            <select className="input select" id={`${idPrefix}-extra`} value={extra} onChange={(e) => setGrade({ extra: Number(e.target.value) })}>
              {EXTRA_STEPS.map((n) => <option key={n} value={n}>{n === 0 ? "Ingen" : `${fmtGrade(n)} poeng`}</option>)}
            </select>
          </div>
        )}
      </div>
      <label className="check"><input type="checkbox" checked={hasR1} onChange={(e) => setGrade({ hasR1: e.target.checked })} />Jeg har Matematikk R1 eller tilsvarende</label>
    </>
  );
}
