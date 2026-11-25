import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CareerStudies } from "@/components/CareerStudies";
import { PayInfo } from "@/components/PayInfo";
import { StudyFilm, type Scene } from "@/components/StudyFilm";
import { CAREERS, careerBySlug, leadsTo, totalYears } from "@/lib/careers";
import { PROGRAMS, STUDY_ITEMS, uniById } from "@/lib/catalog";
import { fmtGrade } from "@/lib/data";
import { reqText } from "@/lib/requirements";
import { fmtPayRange, payOf } from "@/lib/salary";

export const instant = false;

export function generateStaticParams() {
  return CAREERS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/yrke/[slug]">): Promise<Metadata> {
  const c = careerBySlug((await params).slug);
  if (!c) return { title: "Siden finnes ikke | Frem" };
  return { title: `Bli ${c.title} | Frem`, description: `Veien til å bli ${c.title}: fag, studier, år og hva som kommer etterpå.`, alternates: { canonical: `/yrke/${c.slug}` } };
}

const years = (n: number) => `${String(n).replace(".", ",")} år`;

export default async function CareerPage({ params }: PageProps<"/yrke/[slug]">) {
  const c = careerBySlug((await params).slug);
  if (!c) notFound();
  const studies = PROGRAMS.filter((p) => leadsTo(c, p));
  const items = STUDY_ITEMS.filter((s) => leadsTo(c, s));
  const cuts = studies.flatMap((p) => (p.points ? [p.points] : [])).sort((a, b) => a - b);
  const open = studies.filter((p) => p.points === 0).length;
  const schools = new Set(studies.map((p) => p.uni)).size;
  const reqs = new Map<string, number>();
  studies.forEach((p) => reqs.set(p.reqCode ?? "GENS", (reqs.get(p.reqCode ?? "GENS") ?? 0) + 1));
  const mainReq = [...reqs.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
  const need = reqText(mainReq);
  const total = totalYears(c);
  const pay = payOf([c.slug]);
  const medians = pay.map((r) => r.median);
  const related = CAREERS.filter((x) => x.slug !== c.slug && x.art === c.art && c.art).slice(0, 4);
  const firstSchool = studies[0] && uniById(studies[0].uni);

  const school = studies.length
    ? `Du trenger generell studiekompetanse.${need ? ` De fleste studiene krever også: ${need}` : " De fleste studiene krever ingen spesielle fag."}`
    : undefined;
  const grades = cuts.length ? `Poenggrensene var fra ${fmtGrade(cuts[0])} til ${fmtGrade(cuts[cuts.length - 1])} i 2026, i kvoten for førstegangsvitnemål.` : undefined;

  const scenes: Scene[] = [
    { visual: "motif", kind: "text", title: `Bli ${c.title}`, text: c.what },
    ...(school ? [{ visual: "city" as const, kind: "text" as const, title: "På videregående", text: school }] : []),
    ...c.steps.map((s) => ({ visual: "timeline" as const, kind: "text" as const, title: s.years ? `${s.title}, ${years(s.years)}` : s.title, text: s.text })),
    ...(studies.length ? [{ visual: "people" as const, kind: "stat" as const, title: schools === 1 ? `studier ved ${firstSchool?.name}` : `studier ved ${schools} skoler`, value: studies.length, unit: "studier" }] : []),
    { visual: "plane", kind: "text", title: studies.length ? "Slik søker du" : "Veien dit", text: studies.length ? "Gjennom Samordna opptak, vanligvis innen 15. april." : c.other ?? "" },
  ];

  return (
    <article className="wrap page study">
      <nav className="crumbs small" aria-label="Brødsmulesti">
        <Link href="/yrke">Yrker</Link>
        <span aria-hidden="true">/</span>
        <span>{c.title[0].toUpperCase() + c.title.slice(1)}</span>
      </nav>

      <header className="study-head">
        <h1 className="d1">Bli {c.title}.</h1>
        <p className="sub">{c.what}</p>
      </header>

      <StudyFilm scenes={scenes} city="" years={Math.max(2, Math.round(total) || 3)} subject={c.art} label={`Veien til å bli ${c.title}`} />

      <dl className="facts">
        {total > 0 && <div><dt>Tid fra du begynner</dt><dd>{c.steps.some((s) => !s.years) ? `Minst ${years(total)}` : years(total)}</dd></div>}
        <div><dt>Studier som passer</dt><dd>{studies.length || "Annen vei"}</dd></div>
        {cuts.length > 0 ? <div><dt>Poenggrense 2026</dt><dd>{cuts.length > 1 ? `${fmtGrade(cuts[0])}–${fmtGrade(cuts[cuts.length - 1])}` : fmtGrade(cuts[0])}</dd></div> : open > 0 ? <div><dt>Poenggrense 2026</dt><dd>Alle kom inn</dd></div> : null}
        {pay.length > 0 && <div><dt>Typisk månedslønn</dt><dd>{fmtPayRange(Math.min(...medians), Math.max(...medians))}</dd></div>}
      </dl>

      <section aria-labelledby="veien">
        <h2 className="d3" id="veien">Veien dit</h2>
        <ol className="route">
          {school && <li><b>På videregående</b><p>{school}</p>{grades && <p className="muted">{grades}</p>}</li>}
          {c.steps.map((s) => <li key={s.title}><b>{s.title}{s.years ? `, ${years(s.years)}` : ""}</b><p>{s.text}</p></li>)}
          <li><b>Du er {c.title}</b></li>
        </ol>
        {c.other && <p className="muted route-other">{c.other}</p>}
      </section>

      {pay.length > 0 && (
        <section className="guide-section" aria-labelledby="lonn">
          <h2 className="d3" id="lonn">Hva tjener du?</h2>
          <PayInfo rows={pay} spread />
        </section>
      )}

      {items.length > 0 && (
        <section className="guide-section" aria-labelledby="studiene">
          <h2 className="d3" id="studiene">Studiene som passer</h2>
          <CareerStudies items={items} />
        </section>
      )}

      {related.length > 0 && (
        <section className="guide-section" aria-labelledby="lignende">
          <h2 className="d3" id="lignende">Beslektede yrker</h2>
          <ul className="pills">{related.map((r) => <li key={r.slug}><Link href={`/yrke/${r.slug}`}>{r.title[0].toUpperCase() + r.title.slice(1)}</Link></li>)}</ul>
        </section>
      )}

      <p className="small muted study-src">
        Veien er oppsummert av Frem{c.ut ? <> fra <a href={`https://utdanning.no/yrker/beskrivelse/${c.ut}`} target="_blank" rel="noopener">utdanning.no</a></> : ""}, kontrollert 04.11.2026. Studiene og poengene er fra Samordna opptak. Krav kan endre seg, så sjekk skolen før du velger.
      </p>
    </article>
  );
}
