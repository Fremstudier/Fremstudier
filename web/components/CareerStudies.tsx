"use client";

import Link from "next/link";
import { useState } from "react";
import type { StudyItem } from "@/lib/catalog";
import { fitOf, fmtGrade, parseGrade, requirements } from "@/lib/data";
import { useGrade } from "@/lib/grade";
import { GradeFields } from "./GradeFields";
import { StateIcon } from "./StateIcon";

const PAGE = 12;

// The studies behind a job, with the visitor's grades if they gave them.
export function CareerStudies({ items }: { items: StudyItem[] }) {
  const [shown, setShown] = useState(PAGE);
  const [open, setOpen] = useState(false);
  const { raw, extra, hasR1 } = useGrade();
  const grade = parseGrade(raw);
  const sorted = [...items].sort((a, b) => a.uniName.localeCompare(b.uniName, "nb") || a.name.localeCompare(b.name, "nb"));

  return (
    <div className="career-studies">
      <button className="link-btn" type="button" aria-expanded={open} onClick={() => setOpen(!open)}>{grade ? `Karakterer: ${fmtGrade(grade.value)}` : "Se hva karakterene dine rekker til"}</button>
      {open && <GradeFields idPrefix="career" />}
      <ul className="study-list">
        {sorted.slice(0, shown).map((s) => {
          const f = grade ? fitOf(requirements(s, s, grade, hasR1, extra), s.country, s.points) : null;
          return (
            <li key={s.id}>
              <Link className="study-row" href={`/studie/${s.id}`}>
                <span className="study-main"><b>{s.name}</b><span>{s.uniName}, {s.loc}</span></span>
                <span className="study-meta">
                  <span>{s.points ? `${fmtGrade(s.points)} poeng` : s.points === 0 ? "Alle kom inn" : `${s.yrs} år`}</span>
                  {f && <span className={`state ${f.state}`}><StateIcon state={f.state} />{f.text}</span>}
                </span>
                <svg className="ico chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
              </Link>
            </li>
          );
        })}
      </ul>
      {shown < sorted.length && <button className="btn alt more-btn" type="button" onClick={() => setShown(shown + PAGE)}>Vis flere ({sorted.length - shown} igjen)</button>}
    </div>
  );
}
