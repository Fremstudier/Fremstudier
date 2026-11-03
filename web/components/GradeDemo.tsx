"use client";

import Link from "next/link";
import { useState } from "react";
import {
  MAX_EXTRA, OPPTAK, fmtGrade, parseGrade, pointsFrom, programById, requirements, uniById, type GradeInput, type ReqState,
} from "@/lib/data";
import { Disclosure } from "./Disclosure";
import { StateIcon } from "./StateIcon";

const EXTRA_STEPS = Array.from({ length: MAX_EXTRA * 2 + 1 }, (_, i) => i / 2);

// Guidance, never a verdict: the overall line is only "met" when every
// requirement is met, and anything that cannot be assessed stays visible.
function summary(states: ReqState[], hasGrade: boolean): { state: ReqState; text: string } {
  if (!hasGrade) return { state: "unk", text: "Skriv inn snitt eller poeng" };
  const met = states.filter((s) => s === "met").length;
  const unmet = states.filter((s) => s === "unmet").length;
  const unk = states.filter((s) => s === "unk").length;
  const parts = [`${met} av ${states.length} oppfylt`];
  if (unk) parts.push(`${unk} kan ikke vurderes`);
  if (unmet) return { state: "unmet", text: parts.join(" · ") };
  if (unk) return { state: "unk", text: parts.join(" · ") };
  return { state: "met", text: parts.join(" · ") };
}

const LABEL: Record<ReqState, string> = { met: "Oppfylt", unmet: "Ikke oppfylt", unk: "Kan ikke vurderes" };

// Grades stay in component state only: nothing is stored or sent.
// With one study it lists each requirement; with several it shows one line per study.
export function GradeDemo({ ids, grouped = false }: { ids: string[]; grouped?: boolean }) {
  const [raw, setRaw] = useState("4,6");
  const [extra, setExtra] = useState(0);
  const [hasR1, setHasR1] = useState(false);
  const input = parseGrade(raw);
  const single = ids.length === 1;

  const hint =
    input === null
      ? "Skriv snittet (1,0–6,0) eller poengene dine (for eksempel 52,4)."
      : input.kind === "snitt"
        ? `Snitt ${fmtGrade(input.value)} gir ${fmtGrade(pointsFrom(input, extra))} skolepoeng ved norske studier.`
        : `Vi leser ${fmtGrade(input.value)} som poeng. Amerikanske skoler trenger snittet.`;

  return (
    <div className="demo">
      <div className="demo-form">
        <div className="field">
          <label htmlFor="demo-grade">Snitt eller poeng</label>
          <input
            className="input"
            id="demo-grade"
            inputMode="decimal"
            autoComplete="off"
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            aria-invalid={input === null}
            aria-describedby="demo-grade-msg"
          />
          {/* Validated inline as you type, never on submit */}
          <span id="demo-grade-msg" className={input === null ? "errtxt" : "hint"}>{hint}</span>
        </div>
        {input?.kind !== "poeng" && (
          <div className="field">
            <label htmlFor="demo-extra">Realfags- og språkpoeng</label>
            <select className="input select" id="demo-extra" value={extra} onChange={(e) => setExtra(Number(e.target.value))}>
              {EXTRA_STEPS.map((n) => (
                <option key={n} value={n}>{n === 0 ? "Ingen" : `${fmtGrade(n)} poeng`}</option>
              ))}
            </select>
            <span className="hint">Gjelder norske studier. Maks {MAX_EXTRA} poeng.</span>
          </div>
        )}
        <label className="check">
          <input type="checkbox" checked={hasR1} onChange={(e) => setHasR1(e.target.checked)} />
          Jeg har Matematikk R1 eller tilsvarende
        </label>
        <p className="small muted">
          Veiledning, ikke opptak. Skolen avgjør selv hvem som får plass. {OPPTAK.note}{" "}
          <a href={OPPTAK.sources.points} target="_blank" rel="noopener">Slik regnes poeng</a>.
        </p>
      </div>

      {single ? (
        <ul className="req-rows" aria-live="polite">
          {requirements(programById(ids[0]), input, hasR1, extra).map((r) => (
            <li key={r.what}>
              <div className="req-top">
                <b>{r.what}</b>
                <span className={`state ${r.state}`}><StateIcon state={r.state} />{LABEL[r.state]}</span>
              </div>
              <p>{r.detail}</p>
            </li>
          ))}
        </ul>
      ) : grouped ? (
        <Groups ids={ids} input={input} hasR1={hasR1} extra={extra} />
      ) : (
        <Rows ids={ids} input={input} hasR1={hasR1} extra={extra} />
      )}
    </div>
  );
}

type CheckProps = { ids: string[]; input: GradeInput | null; hasR1: boolean; extra: number };

function Rows({ ids, input, hasR1, extra }: CheckProps) {
  return (
    <ul className="demo-rows" aria-live="polite">
      {ids.map((id) => {
        const p = programById(id);
        const u = uniById(p.uni);
        const s = summary(requirements(p, input, hasR1, extra).map((r) => r.state), input !== null);
        return (
          <li key={id}>
            <Link className="demo-row" href={`/studie/${p.id}`}>
              <span>
                <b>{p.name}</b>
                <span className="demo-uni">{u.name}, {u.country}</span>
              </span>
              <span className={`state ${s.state}`}>
                <StateIcon state={s.state} />
                {s.text}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

// Many studies: a one-line answer first, the lists behind tap-to-open rows.
function Groups({ ids, input, hasR1, extra }: CheckProps) {
  if (input === null) return <p className="group-sum muted">Skriv inn snitt eller poeng for å se resultatet.</p>;
  const missing = ids.filter((id) => requirements(programById(id), input, hasR1, extra).some((r) => r.state === "unmet"));
  const promising = ids.filter((id) => !missing.includes(id));
  return (
    <div className="groups" aria-live="polite">
      <p className="group-sum">
        <b>{promising.length} av {ids.length}</b> studier ser lovende ut. Ingen krav er brutt, men noe kan ikke vurderes før du søker.
      </p>
      <div className="disc-list">
        {promising.length > 0 && (
          <Disclosure title="Ser lovende ut" hint={`${promising.length} studier`}>
            <Rows ids={promising} input={input} hasR1={hasR1} extra={extra} />
          </Disclosure>
        )}
        {missing.length > 0 && (
          <Disclosure title="Mangler noe" hint={`${missing.length} studier`}>
            <Rows ids={missing} input={input} hasR1={hasR1} extra={extra} />
          </Disclosure>
        )}
      </div>
    </div>
  );
}
