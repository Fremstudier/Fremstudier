"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { fmtGrade, parseGrade, pointsFrom } from "@/lib/data";
import { setGrade, useGrade } from "@/lib/grade";
import { GradeFields } from "./GradeFields";

export type LimitRow = [id: string, name: string, school: string, points: number | null, math: boolean, place: string, short: string];

// The front page's answer: how far these grades reach across every Norwegian study.
// The cut-offs load on the first valid grade, so the page itself stays small.
export function GradeHome() {
  const { raw, extra, hasR1, remember } = useGrade();
  const grade = parseGrade(raw);
  const wanted = grade !== null;
  const [rows, setRows] = useState<LimitRow[] | null>(null);

  useEffect(() => {
    if (!wanted || rows) return;
    fetch("/api/grenser").then((r) => r.json()).then(setRows).catch(() => setRows([]));
  }, [wanted, rows]);

  const have = grade ? pointsFrom(grade, extra) : 0;
  const within = (rows ?? []).filter((r) => r[3] !== null && r[3] <= have);
  const reached = within.filter((r) => !r[4] || hasR1);
  const needR1 = within.length - reached.length;
  const unknown = (rows ?? []).filter((r) => r[3] === null).length;
  const best = reached.filter((r) => r[3]).sort((a, b) => b[3]! - a[3]!).slice(0, 3);

  return (
    <div className="grade-home">
      <GradeFields idPrefix="home" />
      {grade && rows?.length ? (
        <div className="grade-result" aria-live="polite">
          <p className="grade-big"><b>{reached.length.toLocaleString("nb-NO")}</b> av {rows.length.toLocaleString("nb-NO")} studier</p>
          <p className="muted">
            Med {fmtGrade(have)} poeng var du over grensen her i 2026, i kvoten for førstegangsvitnemål.
            {needR1 > 0 ? ` ${needR1} til krever Matematikk R1.` : ""}
            {unknown > 0 ? ` ${unknown} har ingen oppgitt grense.` : ""}
          </p>
          {best.length > 0 && (
            <>
              <h3 className="sec-h">Det høyeste du når</h3>
              <ul className="grade-best">
                {best.map(([id, name, school, points]) => (
                  <li key={id}><Link href={`/studie/${id}`}>{name}</Link><span className="muted">{school} · {fmtGrade(points!)} poeng</span></li>
                ))}
              </ul>
            </>
          )}
          <Link className="btn" href="/utforsk?sorter=hoyest" onClick={() => setGrade({ onlyFits: true })}>Se hele listen</Link>
          <p className="small muted">Veiledning, ikke opptak. Grensene endrer seg hvert år. {remember ? "Karakterene huskes bare på denne enheten." : "Karakterene forsvinner når du lukker siden."}</p>
        </div>
      ) : null}
    </div>
  );
}
