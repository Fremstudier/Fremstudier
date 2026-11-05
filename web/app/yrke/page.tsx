import type { Metadata } from "next";
import Link from "next/link";
import { CAREERS, leadsTo } from "@/lib/careers";
import { STUDY_ITEMS } from "@/lib/catalog";
import { Spot } from "@/components/Spots";

export const metadata: Metadata = {
  title: "Hva vil du bli? | Frem",
  description: "Velg et yrke og se veien dit: fag, studier, år og hva som kommer etterpå.",
};

const rows = [...CAREERS].sort((a, b) => a.title.localeCompare(b.title, "nb")).map((c) => ({ c, n: STUDY_ITEMS.filter((s) => leadsTo(c, s)).length }));

export default function CareersPage() {
  return (
    <div className="wrap page">
      <header className="page-head">
        <h1 className="d2">Hva vil du bli?</h1>
        <p className="sub">Velg et yrke, så viser vi veien dit og hvilke studier som passer. Du kan også skrive yrket i <Link href="/utforsk">søket</Link>.</p>
        <Spot name="trio" />
      </header>
      <ul className="study-list">
        {rows.map(({ c, n }) => (
          <li key={c.slug}>
            <Link className="study-row" href={`/yrke/${c.slug}`}>
              <span className="study-main"><b>{c.title[0].toUpperCase() + c.title.slice(1)}</b><span>{c.what}</span></span>
              <span className="study-meta"><span>{n ? `${n} ${n === 1 ? "studium" : "studier"}` : "Annen vei"}</span></span>
              <svg className="ico chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
