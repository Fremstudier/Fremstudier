"use client";

import { OPPTAK, parseGrade, requirements, type Program, type ReqState, type University } from "@/lib/data";
import { useGrade } from "@/lib/grade";
import { GradeFields } from "./GradeFields";
import { StateIcon } from "./StateIcon";

const LABEL: Record<ReqState, string> = { met: "Oppfylt", unmet: "Ikke oppfylt", unk: "Kan ikke vurderes" };

// One study, requirement by requirement. Guidance, never a verdict.
export function GradeCheck({ study, school }: {
  study: Pick<Program, "points" | "math" | "subjects"> & { reqText?: string };
  school: Pick<University, "country" | "english">;
}) {
  const { raw, extra, hasR1 } = useGrade();
  const reqs = requirements(study, school, parseGrade(raw), hasR1, extra);
  return (
    <div className="grade-check">
      <GradeFields idPrefix="study" />
      <ul className="req-rows" aria-live="polite">
        {reqs.map((r) => (
          <li key={r.what}>
            <div className="req-top">
              <b>{r.what}</b>
              <span className={`state ${r.state}`}><StateIcon state={r.state} />{LABEL[r.state]}</span>
            </div>
            <p>{r.detail}</p>
          </li>
        ))}
      </ul>
      <p className="small muted">
        Veiledning, ikke opptak. Skolen avgjør selv hvem som får plass.{" "}
        <a href={OPPTAK.sources.points} target="_blank" rel="noopener">Slik regnes poeng</a>.
      </p>
    </div>
  );
}
