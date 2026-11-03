import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArtDefs } from "@/components/ArtDefs";
import { Disclosure } from "@/components/Disclosure";
import { GradeDemo } from "@/components/GradeDemo";
import { LoanCalc } from "@/components/LoanCalc";
import { StudyFilm } from "@/components/StudyFilm";
import { vignettes } from "@/lib/art";
import { CampusPhoto } from "@/components/CampusPhoto";
import { FIELD_ART, OPPTAK, PHOTOS, PROGRAMS, fmtGrade, priceOf, tuitionOf, uniById } from "@/lib/data";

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
  const norway = u.country === "Norge";
  const tuition = tuitionOf(p);
  const related = PROGRAMS.filter((x) => x.field === p.field && x.id !== p.id).sort((a, b) => a.name.localeCompare(b.name, "nb"));
  const cutoff = p.points === undefined ? "Ikke kontrollert" : p.points === 0 ? "Alle kom inn" : fmtGrade(p.points);

  const scenes = [
    { title: p.name, text: `${u.name}, ${u.city.split(",")[0]}` },
    { title: "Dette lærer du", text: p.desc },
    { title: "Du kan bli", text: p.careers.join(" · ") },
    { title: "Slik søker du", text: norway ? `Gjennom Samordna opptak innen ${u.deadline}.` : `Direkte hos skolen innen ${u.deadline}.` },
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

      {PHOTOS[u.id] && <CampusPhoto photo={PHOTOS[u.id]} preload />}

      <StudyFilm scenes={scenes} art={vignettes[FIELD_ART[p.field]]} label={`Presentasjon av ${p.name}`} />

      <dl className="facts">
        <div><dt>Grad</dt><dd>{p.deg}, {p.yrs} år</dd></div>
        {norway ? (
          <div><dt>Poenggrense 2025</dt><dd>{cutoff}</dd></div>
        ) : (
          <div><dt>Skolepenger per år</dt><dd>{priceOf(p)}</dd></div>
        )}
        <div><dt>Søknadsfrist</dt><dd>{u.deadline}</dd></div>
      </dl>

      <p className="study-lead">{p.desc}</p>

      <div className="disc-list">
        <Disclosure title="Om studiet" hint={`${p.deg} i ${p.field.toLowerCase()}`}>
          <p>{p.desc}</p>
          {p.places !== undefined && <p className="muted">{p.places} studieplasser i 2026.</p>}
          {u.note && <p className="muted">{u.note}</p>}
          <p><a href={p.url} target="_blank" rel="noopener">Les mer hos {u.name}</a></p>
        </Disclosure>
        <Disclosure title="Hva kan du bli?" hint={p.careers.slice(0, 2).join(", ") + " og mer"}>
          <ul className="pills">
            {p.careers.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </Disclosure>
        <Disclosure title="Pris og Lånekassen" hint={norway ? "Ingen skolepenger, lån og stipend" : "Skolepenger, lån og stipend"}>
          {norway ? (
            <p>Offentlige universiteter i Norge tar ikke skolepenger for norske studenter. Du betaler en semesteravgift til studentsamskipnaden. Beløpet står på skolens side.</p>
          ) : (
            <p>{tuition.amount === null ? tuition.note : `${priceOf(p)}. ${tuition.note ?? ""}`}</p>
          )}
          <LoanCalc initialCountry={u.country} initialYears={Math.min(5, Math.max(3, p.yrs))} />
        </Disclosure>
        <Disclosure title="Slik søker du" hint={norway ? `Samordna opptak, frist ${u.deadline}` : `Direkte hos skolen, frist ${u.deadline}`}>
          {norway ? (
            <>
              <p>Du søker gjennom Samordna opptak innen {u.deadline}. Studiekoden er {p.soCode}.</p>
              <p className="muted">
                Poenggrense 2025: {cutoff} i kvoten for førstegangsvitnemål
                {p.pointsOrd ? `, ${fmtGrade(p.pointsOrd)} i ordinær kvote` : ""}. Grensene endrer seg hvert år.
              </p>
              <p className="muted">
                Opptakskrav: {p.reqCode === "GENS" ? "generell studiekompetanse" : `kravkode ${p.reqCode}`}.{" "}
                <a href={OPPTAK.sources.codes} target="_blank" rel="noopener">Hva kravkodene betyr</a>
              </p>
            </>
          ) : (
            <>
              <p>Du søker direkte hos {u.name} innen {u.deadline}{u.deadlineNote ? ` (${u.deadlineNote})` : ""}.</p>
              {u.english && <p className="muted">Engelsktest: {u.english}</p>}
              <p className="muted">Amerikanske skoler har ingen fast snittgrense. De vurderer karakterer, essay og aktiviteter samlet.</p>
            </>
          )}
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

      <p className="small muted study-src">
        Kilder:{" "}
        {u.sources.map((s, i) => (
          <span key={s.url}>{i > 0 && " · "}<a href={s.url} target="_blank" rel="noopener">{s.label}</a></span>
        ))}
        . Kontrollert {u.checked}.
      </p>
    </article>
  );
}
