import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StudyFilm } from "@/components/StudyFilm";
import { Disclosure } from "@/components/Disclosure";
import { LoanCalc } from "@/components/LoanCalc";
import { PROGRAMS, UNIVERSITIES, campusesOf, schoolNumbers, uniById } from "@/lib/catalog";
import { CITIES, PHOTOS, SCHOOL_FACTS, STUDENTS_SOURCE, fmtGrade, fmtUsd } from "@/lib/data";
import type { Scene } from "@/components/StudyFilm";
import type { CityKey } from "@/components/FilmArt";
import { CampusPhoto } from "@/components/CampusPhoto";
import { CityFacts } from "@/components/CityFacts";
import { RentInfo } from "@/components/RentInfo";
import { rentHint, rentOf } from "@/lib/rent";
import { PROFILES } from "@/lib/profiles";
import { sportSchoolOf } from "@/lib/sport";

export const instant = false;

export function generateStaticParams() {
  return UNIVERSITIES.map((u) => ({ id: u.id }));
}

const find = (id: string) => (UNIVERSITIES.some((u) => u.id === id) ? uniById(id) : undefined);

export async function generateMetadata({ params }: PageProps<"/universitet/[id]">): Promise<Metadata> {
  const u = find((await params).id);
  if (!u) return { title: "Siden finnes ikke | Frem" };
  return { title: `${u.name} | Frem`, description: `Studier, pris, frister og idrett ved ${u.name}.`, alternates: { canonical: `/universitet/${u.id}` } };
}

export default async function UniversityPage({ params }: PageProps<"/universitet/[id]">) {
  const u = find((await params).id);
  if (!u) notFound();
  const norway = u.country === "Norge";
  const studies = PROGRAMS.filter((p) => p.uni === u.id).sort((a, b) => a.name.localeCompare(b.name, "nb"));
  const sport = sportSchoolOf(u.id);
  const about = SCHOOL_FACTS[u.id];
  const city = CITIES[u.id];
  const campuses = campusesOf(u.id);
  const { rents, missing } = norway ? rentOf(u.city, campuses) : { rents: [], missing: [] };
  const fields = [...new Set(studies.map((s) => s.field))];
  const nums = norway ? schoolNumbers(u.id) : null;
  const profile = PROFILES[u.id];
  const hasFee = studies.some((s) => s.fee);
  const scenes: Scene[] = [
    { visual: "city", kind: "title", title: u.name, text: `${u.city} · ${u.country}` },
    ...(studies.length > 6 ? [{ visual: "people" as const, kind: "stat" as const, title: "studier du kan søke på", value: studies.length, unit: "studier" }] : []),
    ...(about ? [{ visual: "careers" as const, kind: "text" as const, title: "Om skolen", text: about.facts[0] }] : []),
    ...(city ? [{ visual: "people" as const, kind: "stat" as const, title: `bor i ${city.name}`, value: city.population, unit: "innbyggere", text: city.where }] : []),
    ...(city?.facts[1] ? [{ visual: "weather" as const, kind: "text" as const, title: `Livet i ${city.name}`, text: city.facts[1] }] : []),
    { visual: "timeline", kind: "list", title: studies.length > 8 ? "Fagområder" : "Studier her", items: studies.length > 8 ? fields.slice(0, 8) : studies.map((s) => s.name) },
    ...(campuses.length > 1 ? [{ visual: "plane" as const, kind: "list" as const, title: "Studiesteder", items: campuses.slice(0, 8) }] : []),
    ...(sport ? [{ visual: "sport" as const, kind: "list" as const, title: `Idrett i ${sport.conference}`, items: sport.teams.slice(0, 8).map((t) => t.sport) }] : []),
    { visual: "plane", kind: "text", title: "Slik søker du", text: norway ? `Gjennom Samordna opptak innen ${u.deadline}.` : `Direkte hos skolen innen ${u.deadline}.` },
  ];
  const price = u.kind ? "Se skolens side" : norway ? (hasFee ? "Noen studier har skolepenger" : "Ingen skolepenger") : u.tuition === null ? "Varierer etter fakultet" : `${fmtUsd(u.tuition)} i året`;

  return (
    <article className="wrap page study">
      <nav className="crumbs small" aria-label="Brødsmulesti">
        <Link href="/universitet">Skoler</Link>
        <span aria-hidden="true">/</span>
        <span>{u.country}</span>
      </nav>

      <header className="study-head">
        <h1 className="d1">{u.name}</h1>
        <p className="sub">{campuses.length > 1 ? `Studiesteder: ${campuses.slice(0, 6).join(", ")}${campuses.length > 6 ? " m.fl." : ""}` : u.city} · {u.country}</p>
      </header>

      <StudyFilm scenes={scenes} city={u.id as CityKey} years={3} label={`Presentasjon av ${u.name}`} />

      <dl className="facts">
        <div><dt>Studier</dt><dd>{studies.length}</dd></div>
        <div><dt>{norway ? "Skolepenger" : "Skolepenger per år"}</dt><dd>{price}</dd></div>
        <div><dt>Søknadsfrist</dt><dd>{u.deadline}</dd></div>
        {u.students ? <div><dt>Studenter</dt><dd>{u.students.toLocaleString("nb-NO")}</dd></div> : null}
      </dl>

      {u.note && <p className="study-lead">{u.note}</p>}

      {profile && (
        <aside className="school-profile" aria-label="Presentasjon fra skolen">
          <p className="small muted">{profile.label ?? "Betalt presentasjon fra skolen"}</p>
          <p>{profile.text}</p>
          {profile.url && <a href={profile.url} target="_blank" rel="noopener sponsored">Les mer hos skolen</a>}
        </aside>
      )}

      <div className="disc-list">
        {about && (
          <Disclosure title="Om skolen" hint={about.facts[0]} open>
            <ul className="plain-list">
              {about.facts.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <p className="small muted">Kilde: <a href={about.source.url} target="_blank" rel="noopener">{about.source.label}</a>, kontrollert {u.checked}.</p>
            {PHOTOS[u.id] && <CampusPhoto photo={PHOTOS[u.id]} />}
          </Disclosure>
        )}
        {nums && (
          <Disclosure title="Skolen i tall" hint={nums.medianCut ? `Typisk poenggrense ${fmtGrade(nums.medianCut)}` : `${nums.open} studier uten poenggrense`}>
            <dl className="mini-facts">
              {u.students ? <div><dt>Studenter høsten 2025</dt><dd>{u.students.toLocaleString("nb-NO")}</dd></div> : null}
              {nums.places ? <div><dt>Studieplasser 2026</dt><dd>{nums.places.toLocaleString("nb-NO")}</dd></div> : null}
              <div><dt>Studier uten poenggrense i 2026</dt><dd>{nums.open}</dd></div>
              {nums.medianCut ? <div><dt>Poenggrense, midterste studium</dt><dd>{fmtGrade(nums.medianCut)}</dd></div> : null}
              {nums.highest ? <div><dt>Laveste og høyeste grense</dt><dd>{fmtGrade(nums.lowest!)} og {fmtGrade(nums.highest)}</dd></div> : null}
              {nums.medianDone !== undefined ? <div><dt>Fullfører på normert tid, midterste studium</dt><dd>{nums.medianDone} %</dd></div> : null}
            </dl>
            <p className="small muted">Regnet ut av Frem fra Samordna opptak og DBH. Tallene sier noe om hvor mange som søker, ikke hvor god skolen er. Studenttall: <a href={STUDENTS_SOURCE.url} target="_blank" rel="noopener">{STUDENTS_SOURCE.label}</a>.</p>
            {(u.email || u.phone) && <p className="muted">Spørsmål om opptak: {u.email && <a href={`mailto:${u.email}`}>{u.email}</a>}{u.email && u.phone ? ", " : ""}{u.phone && `telefon ${u.phone}`}.</p>}
          </Disclosure>
        )}
        {city && (
          <Disclosure title={`Byen: ${city.name}`} hint={city.where}>
            <CityFacts city={city} />
          </Disclosure>
        )}
        {rents.length > 0 && (
          <Disclosure title="Hva koster det å bo?" hint={rentHint(rents[0])}>
            <RentInfo school={u.id} rents={rents} missing={missing} />
          </Disclosure>
        )}
        {fields.map((f) => {
          const inField = studies.filter((p) => p.field === f);
          return (
            <Disclosure key={f} title={f} hint={`${inField.length} ${inField.length === 1 ? "studium" : "studier"}`}>
              <ul className="study-list">
                {inField.map((p) => (
                  <li key={p.id}>
                    <Link className="study-row" href={`/studie/${p.id}`}>
                      <span className="study-main">
                        <b>{p.name}</b>
                        <span>
                          {p.deg}, {p.yrs} år{p.loc && campuses.length > 1 ? ` · ${p.loc}` : ""}
                          {norway && p.points !== undefined && ` · poenggrense 2026: ${p.points === 0 ? "alle kom inn" : fmtGrade(p.points)}`}
                        </span>
                      </span>
                      <svg className="ico chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
                    </Link>
                  </li>
                ))}
              </ul>
            </Disclosure>
          );
        })}
        <p className="small"><Link href={`/utforsk?skole=${u.id}`}>Søk og filtrer i alle {studies.length} studiene ved {u.name}</Link></p>

        <Disclosure title="Slik søker du" hint={norway ? `Samordna opptak, frist ${u.deadline}` : `Direkte hos skolen, frist ${u.deadline}`}>
          {norway ? (
            <p>Du søker gjennom Samordna opptak innen {u.deadline}. Hvert studium har egne krav og poenggrenser, som står på studiesiden.</p>
          ) : (
            <>
              <p>Du søker direkte hos {u.name} innen {u.deadline}{u.deadlineNote ? ` (${u.deadlineNote})` : ""}.</p>
              {u.english && <p className="muted">Engelsktest: {u.english}</p>}
              <p className="muted">Amerikanske skoler har ingen fast snittgrense. De vurderer karakterer, essay og aktiviteter samlet.</p>
            </>
          )}
        </Disclosure>

        <Disclosure title="Pris og Lånekassen" hint={norway && !u.kind ? "Ingen skolepenger, lån og stipend" : "Skolepenger, lån og stipend"}>
          {norway ? (
            <p>{u.kind ? "Sjekk skolens side for pris og semesteravgift." : "Offentlige universiteter i Norge tar ikke skolepenger for norske studenter. Du betaler en semesteravgift til studentsamskipnaden. Beløpet står på skolens side."}</p>
          ) : (
            <p>{u.tuition === null ? u.tuitionNote : `${price}. ${u.tuitionNote ?? ""}`}</p>
          )}
          <LoanCalc initialCountry={u.country} />
        </Disclosure>

        {sport && (
          <Disclosure title="Idrett" hint={`${sport.division} · ${sport.conference} · ${sport.teams.length} idretter`}>
            <ul className="pills">
              {sport.teams.map((t) => <li key={t.sport}>{t.sport}</li>)}
            </ul>
            <p className="muted">
              <Link href="/idrett">Slik fungerer college-idrett</Link> ·{" "}
              <a href={sport.site} target="_blank" rel="noopener">Idrettssiden til skolen</a>
            </p>
          </Disclosure>
        )}
      </div>

      <p className="small muted study-src">
        Kilder:{" "}
        {u.sources.map((s, i) => (
          <span key={s.url}>{i > 0 && " · "}<a href={s.url} target="_blank" rel="noopener">{s.label}</a></span>
        ))}
        {sport && sport.sources.map((s) => (
          <span key={s.url}> · <a href={s.url} target="_blank" rel="noopener">{s.label}</a></span>
        ))}
        . Kontrollert {u.checked}.
      </p>
    </article>
  );
}
