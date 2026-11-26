"use client";

import Link from "next/link";
import { useState } from "react";

export type CareerRow = { slug: string; title: string; what: string; studies: number; years: number; atLeast: boolean; pay: string | null; payValue: number | null; jobs: number | null };

const SORTS = [
  { key: "navn", label: "A–Å" },
  { key: "lonn", label: "Høyest lønn" },
  { key: "jobber", label: "Flest jobber" },
  { key: "kortest", label: "Kortest utdanning" },
] as const;
type Sort = (typeof SORTS)[number]["key"];

const yrs = (n: number) => `${String(n).replace(".", ",")} år`;
// Jobs without a figure go last, in A–Å order, whatever the sort.
const last = (v: number | null) => (v === null ? Infinity : v);

export function CareerList({ rows }: { rows: CareerRow[] }) {
  const [sort, setSort] = useState<Sort>("navn");
  const byName = (a: CareerRow, b: CareerRow) => a.title.localeCompare(b.title, "nb");
  const sorted = [...rows].sort((a, b) =>
    sort === "lonn" ? last(a.payValue === null ? null : -a.payValue) - last(b.payValue === null ? null : -b.payValue) || byName(a, b)
      : sort === "jobber" ? last(a.jobs === null ? null : -a.jobs) - last(b.jobs === null ? null : -b.jobs) || byName(a, b)
        : sort === "kortest" ? last(a.years || null) - last(b.years || null) || byName(a, b)
          : byName(a, b));
  const meta = (r: CareerRow) =>
    sort === "lonn" ? (r.pay ? `${r.pay} i måneden` : "Ingen lønnstall")
      : sort === "jobber" ? (r.jobs ? `Ca. ${(Math.round(r.jobs / 100) * 100 || r.jobs).toLocaleString("nb-NO")} jobber` : "Ingen egne tall")
        : sort === "kortest" ? (r.years ? `${r.atLeast ? "Minst " : ""}${yrs(r.years)}` : "Annen vei")
          : r.studies ? `${r.studies} ${r.studies === 1 ? "studium" : "studier"}` : "Annen vei";

  return (
    <>
      <div className="career-sort">
        <label htmlFor="career-sort">Sorter</label>
        <select className="input select" id="career-sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
          {SORTS.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
        </select>
      </div>
      <ul className="study-list" aria-live="polite">
        {sorted.map((r) => (
          <li key={r.slug}>
            <Link className="study-row" href={`/yrke/${r.slug}`}>
              <span className="study-main"><b>{r.title[0].toUpperCase() + r.title.slice(1)}</b><span>{r.what}</span></span>
              <span className="study-meta"><span>{meta(r)}</span></span>
              <svg className="ico chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
            </Link>
          </li>
        ))}
      </ul>
      {sort !== "navn" && (
        <p className="small muted career-note">
          {sort === "lonn" && "Typisk månedslønn før skatt i SSBs yrkesgruppe for yrket, 2025. Nyutdannede tjener ofte mindre."}
          {sort === "jobber" && "Antall jobber med lønn i yrket i 2025, fra SSB. Det sier hvor mange som jobber der i dag, ikke hvor mange stillinger som er ledige. Yrker som deler gruppe med andre, har ikke eget tall."}
          {sort === "kortest" && "Tiden fra du begynner å studere til du kan jobbe i yrket, med de vanlige stegene. Noen veier tar lengre tid."}
        </p>
      )}
    </>
  );
}
