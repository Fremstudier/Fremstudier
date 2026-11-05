"use client";

import Link from "next/link";
import { useState } from "react";
import { fmtGrade, parseGrade } from "@/lib/data";
import { setGrade } from "@/lib/grade";

const HALVES = (max: number) => Array.from({ length: max * 2 + 1 }, (_, i) => i / 2);
const AGES = [["0", "Under 20"], ["2", "20 år"], ["4", "21 år"], ["6", "22 år"], ["8", "23 år eller eldre"]];
const EXTRAS = [["none", "Ingen", 0, 0], ["folk", "Folkehøgskole", 2, 0], ["service", "Førstegangs- eller siviltjeneste", 2, 1], ["sp30", "30–59 studiepoeng eller fagskole", 1, 0], ["sp60", "60 studiepoeng eller fagskole", 2, 0]] as const;

// A what-if sum for the conversation with a student. Nothing typed here is kept or sent.
export function PointsCalc() {
  const [raw, setRaw] = useState("");
  const [science, setScience] = useState(0);
  const [language, setLanguage] = useState(0);
  const [age, setAge] = useState(0);
  const [extra, setExtra] = useState<(typeof EXTRAS)[number]["0"]>("none");
  const parsed = parseGrade(raw);
  const grade = parsed?.kind === "snitt" ? parsed.value * 10 : null;
  const add = EXTRAS.find((e) => e[0] === extra)!;
  const yrs = age / 2 + 19;

  const today = grade === null ? null : (() => {
    const school = grade + Math.min(4, science + language);
    return { school, total: school + age + add[2], first: yrs <= 21 };
  })();
  const later = grade === null ? null : (() => {
    const school = grade + Math.min(2, science / 2);
    return { school, total: school + add[3], first: yrs <= 23 };
  })();

  return (
    <div className="calc">
      <div className="calc-form">
        <div className="field">
          <label htmlFor="c-grade">Karaktersnitt</label>
          <input className="input" id="c-grade" inputMode="decimal" autoComplete="off" placeholder="For eksempel 4,6" value={raw} onChange={(e) => setRaw(e.target.value)} aria-invalid={raw !== "" && grade === null} aria-describedby="c-msg" />
          <span id="c-msg" className={raw !== "" && grade === null ? "errtxt" : "hint"}>{raw !== "" && grade === null ? "Skriv et snitt mellom 1,0 og 6,0." : "Lagres ikke, og sendes ingen steder."}</span>
        </div>
        <div className="field">
          <label htmlFor="c-sci">Realfagspoeng</label>
          <select className="input select" id="c-sci" value={science} onChange={(e) => setScience(Number(e.target.value))}>{HALVES(4).map((n) => <option key={n} value={n}>{fmtGrade(n)}</option>)}</select>
        </div>
        <div className="field">
          <label htmlFor="c-lang">Språkpoeng</label>
          <select className="input select" id="c-lang" value={language} onChange={(e) => setLanguage(Number(e.target.value))}>{HALVES(4).map((n) => <option key={n} value={n}>{fmtGrade(n)}</option>)}</select>
        </div>
        <div className="field">
          <label htmlFor="c-age">Alder det året eleven søker</label>
          <select className="input select" id="c-age" value={age} onChange={(e) => setAge(Number(e.target.value))}>{AGES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
        </div>
        <div className="field">
          <label htmlFor="c-extra">Tilleggspoeng</label>
          <select className="input select" id="c-extra" value={extra} onChange={(e) => setExtra(e.target.value as typeof extra)}>{EXTRAS.map((o) => <option key={o[0]} value={o[0]}>{o[1]}</option>)}</select>
        </div>
      </div>

      {today && later && (
        <div className="calc-result" aria-live="polite">
          <table className="plain-table">
            <thead>
              <tr><th scope="col"><span className="sr-only">Poeng</span></th><th scope="col">Søker til 2027</th><th scope="col">Søker til 2028 eller senere</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">Skolepoeng</th><td>{fmtGrade(today.school)}</td><td>{fmtGrade(later.school)}</td></tr>
              <tr><th scope="row">Konkurransepoeng</th><td>{fmtGrade(today.total)}</td><td>{fmtGrade(later.total)}</td></tr>
              <tr><th scope="row">Kvote for førstegangsvitnemål</th><td>{today.first ? "Ja, hvis vitnemålet ikke er endret" : "Nei, for gammel"}</td><td>{later.first ? "Ja, hvis vitnemålet ikke er endret" : "Nei, for gammel"}</td></tr>
            </tbody>
          </table>
          <Link className="btn alt" href="/utforsk?sorter=hoyest" onClick={() => setGrade({ raw: String(today.school).replace(".", ","), extra: 0, hasR1: false, onlyFits: true })}>Se studiene eleven når</Link>
          <p className="small muted">Kjønnspoeng og poeng for opptaksprøver er ikke med. De gjelder bare enkelte studier. 2028-tallene bygger på regjeringens vedtak og er ikke prøvd i et ekte opptak ennå.</p>
        </div>
      )}
    </div>
  );
}
