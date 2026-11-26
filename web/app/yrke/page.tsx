import type { Metadata } from "next";
import Link from "next/link";
import { CareerList, type CareerRow } from "@/components/CareerList";
import { Spot } from "@/components/Spots";
import { CAREERS, leadsTo, totalYears } from "@/lib/careers";
import { STUDY_ITEMS } from "@/lib/catalog";
import { fmtPayRange, jobFacts } from "@/lib/salary";

export const metadata: Metadata = {
  title: "Hva vil du bli? | Frem",
  description: "Velg et yrke og se veien dit: fag, studier, år, lønn og hvor mange som jobber der.",
};

const rows: CareerRow[] = CAREERS.map((c) => {
  const f = jobFacts(c.slug);
  return {
    slug: c.slug, title: c.title, what: c.what,
    studies: STUDY_ITEMS.filter((s) => leadsTo(c, s)).length,
    years: totalYears(c),
    atLeast: c.steps.some((s) => !s.years),
    pay: f.pay ? fmtPayRange(f.low ?? f.pay, f.pay) : null,
    payValue: f.pay,
    jobs: f.jobs,
  };
});

export default function CareersPage() {
  return (
    <div className="wrap page">
      <header className="page-head">
        <h1 className="d2">Hva vil du bli?</h1>
        <p className="sub">Velg et yrke, så viser vi veien dit og hvilke studier som passer. Du kan også skrive yrket i <Link href="/utforsk">søket</Link>.</p>
        <Spot name="trio" />
      </header>
      <CareerList rows={rows} />
    </div>
  );
}
