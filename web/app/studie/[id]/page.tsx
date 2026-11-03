import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArtDefs } from "@/components/ArtDefs";
import { GradeDemo } from "@/components/GradeDemo";
import { LoanCalc } from "@/components/LoanCalc";
import { StudyFilm } from "@/components/StudyFilm";
import { vignettes } from "@/lib/art";
import { Disclosure } from "@/components/Disclosure";
import { FIELD_ART, PROGRAMS, VERIFIED, WHY, fmtNok, fmtUsd, uniById } from "@/lib/data";

export function generateStaticParams() {
  return PROGRAMS.map((p) => ({ id: p.id }));
}

const find = (id: string) => PROGRAMS.find((p) => p.id === id);

export async function generateMetadata({ params }: PageProps<"/studie/[id]">): Promise<Metadata> {
  const p = find((await params).id);
  if (!p) return { title: "Siden finnes ikke | Frem" };
  return { title: `${p.name} ved ${uniById(p.uni).name} | Frem`, description: p.desc };
}

export default async function StudyPage({ params }: PageProps<"/studie/[id]">) {
  const p = find((await params).id);
  if (!p) notFound();
  const u = uniById(p.uni);
  const why = WHY[p.id] ?? p.desc;
  const related = PROGRAMS.filter((x) => x.field === p.field && x.id !== p.id).sort((a, b) => a.name.localeCompare(b.name, "nb"));

  const scenes = [
    { title: p.name, text: `${u.name}, ${u.city.split(",")[0]}` },
    { title: "Dette lærer du", text: p.desc },
    { title: "Hvorfor her", text: why },
    { title: "Du kan bli", text: p.careers.join(" · ") },
    { title: "Vil du vite mer?", text: "Les om studiet, yrkene og pengene under." },
  ];

  return (
    <article className="wrap page study">
      <ArtDefs />
      <nav className="crumbs small" aria-label="Brødsmulesti">
        <Link href="/utforsk">Utforsk</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/utforsk?fagomrade=${encodeURIComponent(p.field)}`}>{p.field}</Link>
      </nav>

      <header className="study-head">
        <h1 className="d1">{p.name}</h1>
        <p className="sub">{u.name}, {u.city} · {u.country}</p>
      </header>

      <StudyFilm scenes={scenes} art={vignettes[FIELD_ART[p.field]]} label={`Presentasjon av ${p.name}`} />

      <dl className="facts">
        <div><dt>Grad</dt><dd>{p.deg}, {p.yrs} år</dd></div>
        <div>
          <dt>{u.country === "Norge" ? "Semesteravgift" : "Skolepenger per år"}</dt>
          <dd>{u.country === "Norge" ? fmtNok(u.semesterFee ?? 0) : fmtUsd(u.tuition)}</dd>
        </div>
        <div><dt>Søknadsfrist</dt><dd>{u.deadline}</dd></div>
      </dl>

      <p className="study-lead">{why}</p>

      <div className="disc-list">
        <Disclosure title="Om studiet" hint={`${p.deg} i ${p.field.toLowerCase()}`}>
          <p>{p.desc}</p>
          <p className="muted">{u.name} har {u.students.toLocaleString("nb-NO")} studenter.</p>
        </Disclosure>
        <Disclosure title="Hva kan du bli?" hint={p.careers.slice(0, 2).join(", ") + " og mer"}>
          <ul className="pills">
            {p.careers.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </Disclosure>
        <Disclosure title="Hva dekker Lånekassen?" hint="Lån, stipend og skolepenger">
          <LoanCalc initialCountry={u.country} initialYears={Math.min(5, Math.max(3, p.yrs))} />
        </Disclosure>
        <Disclosure title="Rekker karakterene?" hint="Når du har lest deg opp: sjekk krav for krav">
          <GradeDemo ids={[p.id]} />
        </Disclosure>
        {related.length > 0 && (
          <Disclosure title={`Flere innen ${p.field.toLowerCase()}`} hint={`${related.length} ${related.length === 1 ? "studium" : "studier"}`}>
            <ul className="study-list">
              {related.map((r) => {
                const ru = uniById(r.uni);
                return (
                  <li key={r.id}>
                    <Link className="study-row" href={`/studie/${r.id}`}>
                      <span className="study-main"><b>{r.name}</b><span>{ru.name}, {ru.country}</span></span>
                      <svg className="ico chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Disclosure>
        )}
      </div>

      <p className="small muted study-src">Kilde: {u.src} (eksempeldata) · kontrollert {VERIFIED}</p>
    </article>
  );
}
