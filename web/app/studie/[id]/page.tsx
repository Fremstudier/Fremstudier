import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CityFacts } from "@/components/CityFacts";
import { PayInfo } from "@/components/PayInfo";
import { StudyWeek } from "@/components/StudyWeek";
import { RentInfo } from "@/components/RentInfo";
import { rentHint, rentOf } from "@/lib/rent";
import { payOfStudy } from "@/lib/salary";
import { weekOf } from "@/lib/barometer";
import { ContactSchool } from "@/components/ContactSchool";
import { Disclosure } from "@/components/Disclosure";
import type { CityKey } from "@/components/FilmArt";
import { GradeCheck } from "@/components/GradeCheck";
import { LoanCalc } from "@/components/LoanCalc";
import { SaveButtons } from "@/components/SaveButtons";
import { StudyFilm, type Scene } from "@/components/StudyFilm";
import { PROGRAMS, programById, uniById } from "@/lib/catalog";
import { Term } from "@/components/Term";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";
import { APPLICANTS_SOURCE, CITIES, CUTOFF_SOURCE, DBH_SOURCE, OPPTAK, STUDY_TEXT, US_DEGREE_NOTE, cutoffTrend, firstPerPlace, fmtGrade, priceOf, tuitionOf } from "@/lib/data";
import { careerByTitle } from "@/lib/careers";
import { deadlineDate } from "@/lib/deadlines";
import { REQ_SOURCE, REQS, reqText } from "@/lib/requirements";
import { subjectOf } from "@/lib/subjects";
import { sportSchoolOf } from "@/lib/sport";

export const instant = false;

export function generateStaticParams() {
  return PROGRAMS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/studie/[id]">): Promise<Metadata> {
  const p = programById((await params).id);
  if (!p) return { title: "Siden finnes ikke | Frem" };
  const u = uniById(p.uni);
  // Several studies share a name at one school; the title says which one this is.
  const twins = PROGRAMS.filter((x) => x.id !== p.id && x.uni === p.uni && x.name === p.name);
  const variant = [
    twins.some((x) => x.deg !== p.deg) && p.deg.toLowerCase(),
    p.loc && p.loc !== u.city.split(",")[0] && p.loc,
    p.online && "nettbasert",
    p.blended && !p.online && "samlinger",
    p.partTime && "deltid",
    p.start === 1 && "start i januar",
  ].filter(Boolean);
  const title = `${p.name} ved ${u.name}${variant.length ? ` (${variant.join(", ")})` : ""} | Frem`;
  return { title, description: p.desc ?? `${p.deg} i ${p.field.toLowerCase()} ved ${u.name}.`, alternates: { canonical: `/studie/${p.id}` } };
}

export default async function StudyPage({ params }: PageProps<"/studie/[id]">) {
  const p = programById((await params).id);
  if (!p) notFound();
  const u = uniById(p.uni);
  const norway = u.country === "Norge";
  const fagskole = p.deg === "Fagskole";
  const tuition = tuitionOf(p, u);
  const deadline = p.deadline ?? u.deadline;
  const place = p.loc && p.loc !== u.city ? p.loc : u.city;
  const sport = sportSchoolOf(u.id);
  const cutoff = p.points === undefined ? "Ikke oppgitt" : p.points === 0 ? "Alle kom inn" : fmtGrade(p.points);

  // Related: the same study elsewhere first, then the same field at this school.
  const sameName = PROGRAMS.filter((x) => x.id !== p.id && x.name === p.name);
  const sameSchool = PROGRAMS.filter((x) => x.id !== p.id && x.uni === p.uni && x.field === p.field && x.name !== p.name);
  const related = [...sameName, ...sameSchool].slice(0, 8);

  const text = p.soCode ? STUDY_TEXT[p.soCode] : undefined;
  const subject = subjectOf(p.name);
  const learn = text?.learn ?? p.desc ?? subject?.hook;
  const general = !text?.learn && !p.desc && !!subject;
  const careers = p.careers ?? subject?.jobs;
  const week = weekOf(p.id);
  // Norwegian pay says little about a degree from the USA, so it is shown for Norway only.
  // Only jobs this very study leads to, not every job in the field.
  const pay = norway ? payOfStudy(p) : [];
  const trend = cutoffTrend(p.hist);
  const req = reqText(p.reqCode);
  const test = p.reqCode && REQS[p.reqCode]?.group === "prove";
  const form = p.online ? "Nettbasert" : p.blended ? "Samlinger og nett" : p.partTime ? "Deltid" : "Heltid på campus";
  const apps = p.apps?.[p.apps.length - 1];
  const count = (n: number | null) => (n === null ? "–" : n.toLocaleString("nb-NO"));
  const perPlace = firstPerPlace(p.apps);
  const cell = (n: number | null) => (n === null ? "Ikke oppgitt" : n === 0 ? "Alle kom inn" : fmtGrade(n));
  const lead = learn ?? `${p.deg} i ${p.field.toLowerCase()} ved ${u.name}, ${place}.`;
  const city = CITIES[u.id];
  // Only where you have to live near the school: not for online studies or short gatherings.
  const { rents, missing } = norway && p.loc && !p.online && !p.blended ? rentOf("", p.loc.split("/")) : { rents: [], missing: [] };
  const yrs = Math.round(p.yrs);

  const scenes: Scene[] = [
    { visual: "city", kind: "title", title: p.name, text: `${p.deg}, ${p.yrs} år · ${u.name}` },
    { visual: "motif", kind: "text", title: learn ? "Dette lærer du" : "Fagområde", text: learn ?? `${p.field}. ${p.deg} på ${p.yrs} år i ${place}.` },
    ...(text?.structure ? [{ visual: "timeline" as const, kind: "text" as const, title: "Slik er studiet bygd opp", text: text.structure }] : yrs >= 2 ? [{ visual: "timeline" as const, kind: "text" as const, title: `${p.yrs} år`, text: `${p.deg} som tar ${p.yrs} år på fulltid.` }] : []),
    ...(careers?.length ? [{ visual: "careers" as const, kind: "list" as const, title: p.careers ? "Du kan bli" : "Typiske yrker", items: careers }] : []),
    ...(p.points
      ? [{ visual: "limit" as const, kind: "stat" as const, title: "poeng var grensen i 2026", value: p.points, unit: "poeng", decimals: 1, amount: Math.min(100, (p.points / 70) * 100), text: p.places ? `${p.places} studieplasser i 2026.` : undefined }]
      : p.points === 0
        ? [{ visual: "people" as const, kind: "text" as const, title: "Alle kom inn i 2026", text: `Alle kvalifiserte søkere fikk tilbud.${p.places ? ` ${p.places} studieplasser i 2026.` : ""}` }]
        : p.places
          ? [{ visual: "people" as const, kind: "stat" as const, title: "studieplasser i 2026", value: p.places, unit: "plasser" }]
          : []),
    ...(p.done !== undefined ? [{ visual: "finish" as const, kind: "stat" as const, title: "fullførte på normert tid", value: p.done, unit: "%", amount: p.done, text: `${p.dropped} % sluttet underveis. Resten studerer fortsatt.` }] : []),
    ...(city ? [{ visual: "weather" as const, kind: "stat" as const, title: `bor i ${city.name}`, value: city.population, unit: "innbyggere", text: city.facts[0] }] : []),
    { visual: "plane", kind: "text", title: "Slik søker du", text: norway ? `Gjennom Samordna opptak innen ${deadline}.` : `Direkte hos skolen innen ${deadline}.` },
  ];

  // The school's own page, named for what it really is: some schools have one page
  // for several studies, and some only a front page.
  const site = p.url ? new URL(p.url) : null;
  const siteLabel = !site ? "" : !norway || (site.pathname === "/" && !site.search) ? "Skolens nettside"
    : PROGRAMS.some((x) => x.url === p.url && x.name !== p.name) ? "Skolens studiesider" : "Skolens side om studiet";

  return (
    <article className="wrap page study">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Course",
        name: p.name,
        description: p.desc ?? `${p.deg} i ${p.field.toLowerCase()} ved ${u.name}.`,
        url: `${SITE_URL}/studie/${p.id}`,
        educationalCredentialAwarded: p.deg,
        timeRequired: `P${p.yrs}Y`,
        inLanguage: norway ? "nb" : "en",
        provider: { "@type": "CollegeOrUniversity", name: u.name, ...(p.url ? { sameAs: p.url } : {}) },
      }} />
      <nav className="crumbs small" aria-label="Brødsmulesti">
        <Link href="/utforsk">Utforsk</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/utforsk?fagomrade=${encodeURIComponent(p.field)}`}>{p.field}</Link>
      </nav>

      <header className="study-head">
        <h1 className="d1">{p.name}</h1>
        {site && (
          <a className="study-site" href={p.url} target="_blank" rel="noopener">
            {siteLabel} <span className="study-host">{site.hostname.replace(/^www\d*\./, "")}</span>
            <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 16L16.5 7.5M9 7h8v8" /></svg>
            <span className="sr-only">(åpnes i ny fane)</span>
          </a>
        )}
        <p className="sub"><Link href={`/universitet/${u.id}`}>{u.name}</Link>, {place} · {u.country}</p>
        <SaveButtons
          study={{ id: p.id, name: p.name, uniName: u.name }}
          deadline={deadlineDate(u.id, deadline)}
          deadlineLabel={`Søknadsfrist: ${p.name}, ${u.name}`}
        />
      </header>

      <StudyFilm scenes={scenes} city={u.id as CityKey} field={p.field} years={yrs} subject={subject?.key} label={`Presentasjon av ${p.name}`} />

      <dl className="facts">
        <div><dt>Grad</dt><dd>{p.deg}, {p.yrs} år</dd></div>
        {fagskole ? <div><dt>Studieplasser</dt><dd>{p.places ?? "Ikke oppgitt"}</dd></div> : norway ? <div><dt><Term to="poenggrense">Poenggrense 2026</Term></dt><dd>{cutoff}</dd></div> : <div><dt>Skolepenger per år</dt><dd>{priceOf(p, u)}</dd></div>}
        <div><dt>Søknadsfrist</dt><dd>{deadline}</dd></div>
      </dl>

      <p className="study-lead">{lead}</p>

      <div className="disc-list">
        <Disclosure title="Om studiet" hint={text ? "Hva du lærer, oppbygging og veien videre" : `${p.deg} i ${p.field.toLowerCase()}`}>
          {learn && (<><h3 className="sec-h">Hva lærer du?</h3><p>{learn}</p></>)}
          {text?.structure && (<><h3 className="sec-h">Slik er studiet bygd opp</h3><p>{text.structure}</p></>)}
          {text?.after && (<><h3 className="sec-h">Etter studiet</h3><p>{text.after}</p></>)}
          {general && <p className="small muted">Generelt om faget, skrevet av Frem. Skolens egen beskrivelse kan vektlegge andre ting.</p>}
          {!learn && <p>{p.deg} på {p.yrs} år i {p.field.toLowerCase()}, undervist i {place}{p.online ? ", nettbasert" : ""}{p.partTime ? ", på deltid" : ""}. Hva du lærer og hvordan studiet er bygd opp, står på skolens egen side.</p>}
          {!norway && <p className="muted">{US_DEGREE_NOTE}</p>}
          {norway && (
            <dl className="mini-facts">
              {p.credits ? <div><dt>{fagskole ? "Fagskolepoeng" : <Term to="studiepoeng">Studiepoeng</Term>}</dt><dd>{p.credits}</dd></div> : null}
              <div><dt>Form</dt><dd>{form}</dd></div>
              <div><dt>Oppstart</dt><dd>{p.start === 1 ? "Januar" : "August"}</dd></div>
              {p.county ? <div><dt>Fylke</dt><dd>{p.county}</dd></div> : null}
              {p.isNew ? <div><dt>Nytt</dt><dd>Nytt studium i 2026</dd></div> : null}
            </dl>
          )}
          {p.note && <p className="muted">Fra Samordna opptak: {p.note}</p>}
          {p.places !== undefined && <p className="muted">{p.places} studieplasser i 2026.</p>}
          {u.note && <p className="muted">{u.note}</p>}
          <p className="small muted">
            {text ? "Frems sammendrag av skolens studieside. " : ""}
            {p.url && <a href={p.url} target="_blank" rel="noopener">Les mer hos {u.name}</a>}
          </p>
        </Disclosure>
        {week && (
          <Disclosure title="Slik er studiehverdagen" hint={`Rundt ${Math.round(week.class + week.self)} timer i uka, ifølge studentene`}>
            <StudyWeek week={week} />
          </Disclosure>
        )}
        {careers?.length ? (
          <Disclosure title="Hva kan du bli?" hint={careers.slice(0, 2).join(", ") + " og mer"}>
            <ul className="pills">{careers.map((c) => {
              const job = careerByTitle(c);
              return <li key={c}>{job ? <Link href={`/yrke/${job.slug}`}>{c}</Link> : c}</li>;
            })}</ul>
            {pay.length > 0 && (<><h3 className="sec-h">Hva tjener man?</h3><PayInfo rows={pay} /></>)}
            {!p.careers && <p className="small muted">Typiske yrker innen faget, skrevet av Frem. Noen krever mer utdanning enn dette studiet gir.</p>}
          </Disclosure>
        ) : null}
        {norway && p.hist?.length ? (
          <Disclosure title="Poenggrensen år for år" hint={trend ? (trend.change === 0 ? `Lik som i ${trend.from}` : `${trend.change > 0 ? "Steget" : "Sunket"} ${fmtGrade(Math.abs(trend.change))} poeng siden ${trend.from}`) : "Siste opptak"}>
            <table className="plain-table">
              <thead>
                <tr><th scope="col">År</th><th scope="col"><Term to="forstegangsvitnemal">Førstegangsvitnemål</Term></th><th scope="col"><Term to="ordinaer-kvote">Ordinær kvote</Term></th></tr>
              </thead>
              <tbody>
                {[...p.hist].reverse().map(([y, a, b]) => <tr key={y}><th scope="row">{y}</th><td>{cell(a)}</td><td>{cell(b)}</td></tr>)}
              </tbody>
            </table>
            <p className="muted">Grensen er poengene til den siste som fikk tilbud. Den viser hvor vanskelig det var å komme inn, ikke hvor bra studiet er. Er du 21 år eller yngre og har et førstegangsvitnemål, konkurrerer du i begge kvotene.</p>
            {p.points && p.pointsSupp !== undefined && p.pointsSupp !== p.points ? <p className="muted">Grensene over er fra hovedopptaket. Etter suppleringsopptaket i 2026 var grensen {cell(p.pointsSupp)} for førstegangsvitnemål.</p> : null}
            <p className="small muted">Kilde: <a href={CUTOFF_SOURCE.url} target="_blank" rel="noopener">{CUTOFF_SOURCE.label}</a> og poenggrenserapporten. Noen studier tar inn flere etter disse tallene, så endelig grense kan være lavere.</p>
          </Disclosure>
        ) : null}
        {apps && (
          <Disclosure title="Hvor mange søker?" hint={apps[2] ? `${count(apps[2])} hadde det som førstevalg i ${apps[0]}` : `${count(apps[1])} søkere i ${apps[0]}`}>
            <table className="plain-table">
              <thead>
                <tr><th scope="col">År</th><th scope="col">Søkere</th><th scope="col"><Term to="forstevalg">Førstevalg</Term></th><th scope="col">Plasser</th><th scope="col">Tilbud</th></tr>
              </thead>
              <tbody>
                {[...p.apps!].reverse().map(([y, all, first, places, , offers]) => <tr key={y}><th scope="row">{y}</th><td>{count(all)}</td><td>{count(first)}</td><td>{count(places)}</td><td>{count(offers)}</td></tr>)}
              </tbody>
            </table>
            {perPlace !== undefined && <p className="muted">I {apps[0]} var det {fmtGrade(perPlace)} førstevalg per studieplass.{apps[4] && apps[5] ? ` ${count(apps[5])} av ${count(apps[4])} kvalifiserte søkere fikk tilbud.` : ""}{p.women !== undefined ? ` ${p.women} % av dem med studiet som førstevalg var kvinner.` : ""}</p>}
            <p className="muted">Skolene gir flere tilbud enn de har plasser, fordi mange takker nei. Mange søkere viser hvor populært et studium er, ikke hvor bra det er.</p>
            <p className="small muted">Kilde: <a href={APPLICANTS_SOURCE.url} target="_blank" rel="noopener">{APPLICANTS_SOURCE.label}</a>.</p>
          </Disclosure>
        )}
        {p.done !== undefined && (
          <Disclosure title="Hvor mange fullfører?" hint={`${p.done} % på normert tid`}>
            <p className="muted">Av dem som begynte, så mange var ferdige på <Term to="normert-tid">normert tid</Term>.</p>
            <dl className="completion">
              <div><dt>Fullførte på normert tid</dt><dd>{p.done} %</dd><dd className="bar"><span style={{ width: `${p.done}%` }} /></dd></div>
              <div><dt>Sluttet underveis</dt><dd>{p.dropped} %</dd><dd className="bar alt"><span style={{ width: `${p.dropped}%` }} /></dd></div>
            </dl>
            <p className="muted">Resten studerer fortsatt, for eksempel fordi de bruker lengre tid. Tallene gjelder {p.cohort?.toLocaleString("nb-NO")} studenter som skulle vært ferdige i 2024 og 2025.</p>
            <p className="small muted">Kilde: <a href={DBH_SOURCE.url} target="_blank" rel="noopener">{DBH_SOURCE.label}</a>. Koblet til studiet etter navn, skole og studiepoeng. Har skolen flere studiesteder, kan tallene gjelde alle samlet.</p>
          </Disclosure>
        )}
        <Disclosure title="Pris og Lånekassen" hint={norway ? (p.fee ? "Skolepenger, lån og stipend" : "Ingen skolepenger, lån og stipend") : "Skolepenger, lån og stipend"}>
          {norway ? (
            <p>{p.fee
              ? "Denne skolen tar skolepenger for studiet. Beløpet står på skolens side, og Lånekassen kan gi tilleggslån til skolepenger."
              : fagskole
                ? "Vi har ingen opplysning om skolepenger for dette studiet. Sjekk skolens side for pris og semesteravgift."
                : "Offentlige universiteter og høyskoler i Norge tar ikke skolepenger for norske studenter. Du betaler en semesteravgift til studentsamskipnaden."}</p>
          ) : (
            <p>{tuition.amount === null ? tuition.note : `${priceOf(p, u)}. ${tuition.note ?? ""}`}</p>
          )}
          <LoanCalc initialCountry={u.country} initialYears={Math.min(5, Math.max(3, yrs))} />
        </Disclosure>
        {rents.length > 0 && (
          <Disclosure title="Hva koster det å bo?" hint={rentHint(rents[0])}>
            <RentInfo school={u.id} rents={rents} missing={missing} />
          </Disclosure>
        )}
        {!fagskole && <Disclosure title="Rekker karakterene?" hint={norway ? "Sjekk deg mot kravene, krav for krav" : "Se hva skolen ser etter"}>
          <GradeCheck study={{ points: p.points, math: p.math, subjects: p.subjects, reqText: p.reqCode === "MATRS" ? undefined : req }} school={{ country: u.country, english: u.english }} />
        </Disclosure>}
        <Disclosure title="Slik søker du" hint={norway ? `Samordna opptak, frist ${deadline}` : `Direkte hos skolen, frist ${deadline}`}>
          {norway ? (
            <>
              <p>Du søker gjennom Samordna opptak innen {deadline}. Studiekoden er {p.soCode}.</p>
              {fagskole ? <p className="muted">{req}</p> : <>
              <p className="muted">
                Poenggrense 2026: {cutoff} i kvoten for førstegangsvitnemål
                {p.pointsOrd ? `, ${fmtGrade(p.pointsOrd)} i ordinær kvote` : ""}. Grensene endrer seg hvert år.
              </p>
              <p className="muted">
                Opptakskrav: <Term to="gsk">generell studiekompetanse</Term>{req ? `. I tillegg: ${req}` : "."}{" "}
                <a href={req ? REQ_SOURCE : OPPTAK.sources.codes} target="_blank" rel="noopener">Se kravkode {p.reqCode}</a>
              </p>
              {test && <p className="muted">Dette studiet bruker <Term to="opptaksprove">opptaksprøve eller arbeidsprøver</Term>. Sjekk fristen hos skolen tidlig.</p>}
              {p.gender && <p className="muted">Her får {p.gender.gender === "K" ? "kvinner" : "menn"} {p.gender.points} <Term to="kjonnspoeng">kjønnspoeng</Term>.</p>}
              {p.quotas?.length ? <p className="muted">Egne kvoter: {p.quotas.join(", ")}. <Term to="andre-kvoter">Hva er det?</Term></p> : null}
              </>}
              {u.email && <ContactSchool email={u.email} school={u.name} study={p.name} />}
            </>
          ) : (
            <>
              <p>Du søker direkte hos {u.name} innen {deadline}{u.deadlineNote ? ` (${u.deadlineNote})` : ""}.</p>
              {u.english && <p className="muted">Engelsktest: {u.english}</p>}
              <p className="muted">Amerikanske skoler har ingen fast snittgrense. De vurderer karakterer, essay og aktiviteter samlet.</p>
            </>
          )}
        </Disclosure>
        {sport && (
          <Disclosure title="Idrett ved skolen" hint={`${sport.division} · ${sport.conference} · ${sport.teams.length} idretter`}>
            <ul className="pills">{sport.teams.map((t) => <li key={t.sport}>{t.sport}</li>)}</ul>
            <p className="muted">
              Vil du konkurrere for skolen? <Link href="/idrett">Les hvordan college-idrett fungerer</Link>, eller se{" "}
              <a href={sport.site} target="_blank" rel="noopener">idrettssiden til skolen</a>.
            </p>
          </Disclosure>
        )}
        {city && (
          <Disclosure title={`Livet i ${city.name}`} hint={city.where}>
            <CityFacts city={city} />
          </Disclosure>
        )}
        {related.length > 0 && (
          <Disclosure title="Lignende studier" hint={sameName.length ? `${p.name} ved ${sameName.length === 1 ? "ett annet sted" : `${sameName.length} andre steder`}` : `Mer innen ${p.field.toLowerCase()} ved ${u.name}`}>
            <ul className="study-list">
              {related.map((r) => {
                const ru = uniById(r.uni);
                return (
                  <li key={r.id}>
                    <Link className="study-row" href={`/studie/${r.id}`}>
                      <span className="study-main"><b>{r.name}</b><span>{ru.name}{r.loc ? `, ${r.loc}` : ""}</span></span>
                      <svg className="ico chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <p className="small"><Link href={`/utforsk?q=${encodeURIComponent(p.name)}`}>Se alle treff på «{p.name}»</Link></p>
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
