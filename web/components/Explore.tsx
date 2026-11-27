"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import type { EduCat, StudyItem } from "@/lib/catalog";
import { findCareers, leadsTo, searchWords, totalYears } from "@/lib/careers";
import { Hero3D } from "@/components/Hero3D";
import { SECTION_WORLD } from "@/components/sectionWorld";
import { Mini, SECTION_MINI } from "@/components/Spots";
import { SECTIONS } from "@/lib/educations";
import { setInspire } from "@/lib/inspire";
import { conceptRank, readSearch, startsWord, wordsOf } from "@/lib/meaning";
import { OUTSIDE_SO, PHOTOS, SCHOOL_ALIASES, THEMES, fitOf, fmtGrade, inTheme, parseGrade, requirements, type Country, type Field } from "@/lib/data";
import { setGrade, useGrade } from "@/lib/grade";
import { REQS } from "@/lib/requirements";
import { CampusThumb } from "./CampusPhoto";
import { GradeFields } from "./GradeFields";
import { StateIcon } from "./StateIcon";

const DEGREES = ["Bachelor", "Årsstudium", "Master", "Profesjonsstudium", "Fagskole"];
const PAGE = 30;

// What tells apart studies with the same name at the same place.
const formOf = (s: StudyItem) => [s.online && "nettbasert", s.blended && !s.online && "samlinger", s.partTime && "deltid", s.start === 1 && "start i januar"].filter(Boolean).map((t) => ` · ${t}`).join("");

// Starts with kinds of education; opening one shows where and what, with filters.
// Filters live in the URL so a search can be shared and the back button works;
// grades never do. Order is A–Å, or best fit first when a search is read for its
// meaning; paid visibility never changes it.
export function Explore({ fields, themes, cats }: {
  fields: Field[];
  themes: { slug: string; title: string; count: number }[];
  cats: EduCat[];
}) {
  const params = useSearchParams();
  // The full list is fetched, not sent with the page: most visits start with the kinds.
  const [items, setItems] = useState<StudyItem[]>([]);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let live = true;
    fetch("/api/studieliste").then((r) => r.json()).then((d: StudyItem[]) => { if (live) setItems(d); }).catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, []);
  const router = useRouter();
  const pathname = usePathname();
  const q = params.get("q") ?? "";
  const field = params.get("fagomrade") ?? "";
  const country = (params.get("land") ?? "") as Country | "";
  const degree = params.get("grad") ?? "";
  const school = params.get("skole") ?? "";
  const sort = params.get("sorter") ?? "";
  const theme = THEMES.find((t) => t.slug === params.get("tema"));
  const krav = params.get("krav") ?? "";
  const edu = cats.find((c) => c.slug === params.get("utdanning"));
  const place = params.get("sted") ?? "";
  const named = params.get("navn") ?? "";
  const [showFilters, setShowFilters] = useState(params.get("vis") === "karakterer");
  const [shown, setShown] = useState(PAGE);
  // Grades live in memory only: never in the URL, never stored.
  const { raw: gradeRaw, extra, hasR1, onlyFits } = useGrade();
  const grade = parseGrade(gradeRaw);
  const active = [country, field, degree, school, grade, theme, krav, place, named].filter(Boolean).length;

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    setShown(PAGE);
    router.replace(`${pathname}${next.size ? `?${next}` : ""}`, { scroll: false });
  };

  const fit = (s: StudyItem) => (grade ? fitOf(requirements(s, s, grade, hasR1, extra), s.country, s.points) : null);

  const typed = searchWords(q);
  const careers = findCareers(q);
  const outside = typed.map((w) => OUTSIDE_SO[w]).find(Boolean);
  const shorts = [...new Set(items.map((s) => s.uniShort))];
  // A word found in study names means those studies, not a whole subject area.
  const names = items.map((s) => s.name.toLowerCase());
  const namedExactly = new Set(typed.filter((w) => names.some((n) => n.split(/[^a-zæøå0-9]+/).includes(w))));
  const inNames = new Set(typed.filter((w) => names.some((n) => n.includes(w))));
  // A short name means that school: "inn" should not find every "innovasjon".
  const matches = (s: StudyItem, w: string) => {
    // A job's name means the studies that lead there, not everything with those letters.
    const jobs = findCareers(w);
    if (jobs.length && !namedExactly.has(w)) return jobs.some((c) => leadsTo(c, s));
    const known = shorts.includes(w) || Object.values(SCHOOL_ALIASES).flat().includes(w);
    if (s.uniShort === w || SCHOOL_ALIASES[s.uni]?.includes(w)) return true;
    if (known && w.length <= 4) return s.name.toLowerCase().split(/\W+/).includes(w);
    return `${s.name} ${s.uniName} ${s.loc}${inNames.has(w) ? "" : ` ${s.field}`}`.toLowerCase().includes(w);
  };
  // Words that are not in any study name, like "aksje megler", are read for their meaning.
  const vocab = [...new Set(names.flatMap(wordsOf))].filter((w) => w.length >= 5);
  const reading = q.trim() && items.length
    ? readSearch(q, (w) => items.filter((s) => matches(s, w)).length, (w) => findCareers(w).length > 0, vocab)
    : { parts: [], ignored: [], concepts: [] };
  type Part = (typeof reading.parts)[number];
  // A word read for its meaning only counts as written when it starts a word in the name.
  const asWritten = (s: StudyItem, p: Part) => p.direct && (p.concepts.length ? startsWord(s.name, p.word) : matches(s, p.word));
  const fitsPart = (s: StudyItem, p: Part) => asWritten(s, p) || p.concepts.some((c) => conceptRank(c, s.name) !== null);
  // How well a study fits what the words mean, lower first.
  const rankOf = (s: StudyItem) => reading.parts.reduce((n, p) =>
    !p.concepts.length || asWritten(s, p) ? n : n + Math.min(...p.concepts.map((c) => conceptRank(c, s.name) ?? 99)), 0);
  // Every word must fit. When the meanings never meet ("ta vare på miljøet"), any one will do.
  const meaningOnly = reading.parts.filter((p) => p.concepts.length && !p.direct);
  const strict = (s: StudyItem) => reading.parts.every((p) => fitsPart(s, p));
  const loose = (s: StudyItem) => reading.parts.every((p) => meaningOnly.includes(p) || fitsPart(s, p)) && meaningOnly.some((p) => fitsPart(s, p));
  const wordsFit = meaningOnly.length > 1 && items.filter(strict).length < 3 ? loose : strict;
  const placeOf = (s: StudyItem) => s.county ?? s.country;
  const base = items.filter((s) => {
    if (edu && s.edu !== edu.slug) return false;
    if (field && s.field !== field) return false;
    if (country && s.country !== country) return false;
    if (degree && s.deg !== degree) return false;
    if (school && s.uni !== school) return false;
    if (theme && !inTheme(s.name, theme)) return false;
    if (krav && s.reqCode !== krav) return false;
    if (reading.parts.length) {
      if (s.field.toLowerCase() !== q.trim().toLowerCase() && !wordsFit(s)) return false;
    }
    return true;
  });

  const list = base.filter((s) => (!place || placeOf(s) === place) && (!named || s.name === named));
  const tally = (of: (s: StudyItem) => string, from: StudyItem[]) => {
    const m = new Map<string, number>();
    from.forEach((s) => m.set(of(s), (m.get(of(s)) ?? 0) + 1));
    return [...m.entries()].sort((a, b) => a[0].localeCompare(b[0], "nb"));
  };
  const places = tally(placeOf, base.filter((s) => !named || s.name === named));
  const nameList = tally((s) => s.name, base.filter((s) => !place || placeOf(s) === place));

  // The starting point is kinds of education; the whole list is one choice away.
  const browsing = !q && !sort && !edu && !field && !country && !degree && !school && !theme && !krav && !place && !named && params.get("vis") !== "alle";
  const reach = new Map<string, number>();
  if (browsing && grade) items.forEach((s) => { if (fit(s)?.state === "met") reach.set(s.edu, (reach.get(s.edu) ?? 0) + 1); });
  const span = (c: EduCat) => (c.low ? (c.high === c.low ? `${fmtGrade(c.low)} poeng` : `${fmtGrade(c.low)}–${fmtGrade(c.high!)} poeng`) : c.open ? "Alle kom inn" : "");

  const filtered = grade && onlyFits ? list.filter((s) => fit(s)?.state !== "unmet") : list;
  // The visitor's own choice of order. Studies with no real cut-off go last.
  const visible = sort
    ? [...filtered].sort((a, b) => {
        const metric = (s: StudyItem) => (sort === "fullfort" ? s.done : sort === "sokt" ? s.firstPer : s.points) || 0;
        const pa = metric(a), pb = metric(b);
        if (!pa !== !pb) return pa ? -1 : 1;
        return sort === "lavest" ? pa - pb : pb - pa;
      })
    : reading.concepts.length
      ? [...filtered].sort((a, b) => rankOf(a) - rankOf(b))
      : filtered;

  const world = edu ? SECTION_WORLD[edu.section] : undefined;

  return (
    <div className="explore">
      {edu && world && (
        <section className="hero subject-hero">
          <Hero3D world={world} />
          <div className="wrap hero-copy">
            <Link className="edu-back small" href={pathname}>Alle utdanninger</Link>
            <h1 className="d1">{edu.title}</h1>
            {edu.text && <p className="sub">{edu.text}</p>}
          </div>
        </section>
      )}
      {edu && (
        <header className="edu-head">
          {!world && <Link className="edu-back small" href={pathname}>Alle utdanninger</Link>}
          {!world && <h2 className="d2">{edu.title}</h2>}
          {!world && edu.text && <p className="sub">{edu.text}</p>}
          <dl className="mini-facts">
            <div><dt>Studier</dt><dd>{edu.count}</dd></div>
            <div><dt>Skoler</dt><dd>{edu.schools}</dd></div>
            <div><dt>Varighet</dt><dd>{edu.minYrs === edu.maxYrs ? `${edu.minYrs} år` : `${edu.minYrs}–${edu.maxYrs} år`}</dd></div>
            {span(edu) && <div><dt>Poenggrense 2026</dt><dd>{span(edu)}</dd></div>}
          </dl>
          {edu.jobs.length > 0 && <p className="edu-jobs">Veien til: {edu.jobs.map((j, i) => <span key={j.slug}>{i > 0 && ", "}<Link href={`/yrke/${j.slug}`}>{j.title}</Link></span>)}</p>}
          <div className="filter-group">
            <p className="filter-label">Hvor kan du ta den?</p>
            <ul className="field-filter" aria-label="Sted">
              <li><button type="button" aria-pressed={!place} onClick={() => set("sted", "")}>Alle</button></li>
              {places.map(([p, n]) => <li key={p}><button type="button" aria-pressed={place === p} onClick={() => set("sted", place === p ? "" : p)}>{p} ({n})</button></li>)}
            </ul>
          </div>
          {nameList.length > 1 && (
            <div className="filter-group">
              <label className="filter-label" htmlFor="named">Hva kan du studere?</label>
              <select className="input select" id="named" value={named} onChange={(e) => set("navn", e.target.value)}>
                <option value="">Alle varianter ({nameList.length})</option>
                {nameList.map(([n, c]) => <option key={n} value={n}>{n} ({c})</option>)}
              </select>
            </div>
          )}
          <details className="edu-grade" open={!!grade}>
            <summary>Filtrer på karakterer</summary>
            <GradeFields idPrefix="edu" />
            <label className="check"><input type="checkbox" checked={onlyFits} disabled={!grade} onChange={(e) => setGrade({ onlyFits: e.target.checked })} />Vis bare studier der karakterene holder</label>
          </details>
        </header>
      )}

      <div className="filters">
        <div className="field filter-q">
          <label htmlFor="q" className="sr-only">Søk</label>
          <input className="input" id="q" type="search" value={q} placeholder="Studium, yrke, skole eller by" autoComplete="off" onChange={(e) => set("q", e.target.value)} />
        </div>
        <button className="btn alt filter-btn" type="button" aria-expanded={showFilters} aria-controls="filter-panel" onClick={() => setShowFilters(!showFilters)}>
          Filtrer{active ? ` (${active})` : ""}
        </button>
      </div>

      {showFilters && (
        <div className="filter-panel" id="filter-panel">
          <div className="filter-group">
            <label className="filter-label" htmlFor="place">Sted</label>
            <select className="input select" id="place" value={place} onChange={(e) => set("sted", e.target.value)}>
              <option value="">Hele landet</option>
              {places.map(([p, n]) => <option key={p} value={p}>{p} ({n})</option>)}
            </select>
          </div>
          <div className="filter-group">
            <label className="filter-label" htmlFor="school">Skole</label>
            <select className="input select" id="school" value={school} onChange={(e) => set("skole", e.target.value)}>
              <option value="">Alle skoler</option>
              {[...new Map(items.map((s) => [s.uni, s.uniName])).entries()].sort((a, b) => a[1].localeCompare(b[1], "nb")).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
            </select>
          </div>
          <div className="filter-group">
            <p className="filter-label">Type studium</p>
            <ul className="field-filter" aria-label="Type studium">
              <li><button type="button" aria-pressed={!degree} onClick={() => set("grad", "")}>Alle</button></li>
              {DEGREES.map((d) => (
                <li key={d}><button type="button" aria-pressed={degree === d} onClick={() => set("grad", d)}>{d === "Årsstudium" ? "Årsstudium (1 år)" : d}</button></li>
              ))}
            </ul>
          </div>
          <div className="filter-group">
            <p className="filter-label">Fagområde</p>
            <ul className="field-filter" aria-label="Fagområde">
              <li><button type="button" aria-pressed={!field} onClick={() => set("fagomrade", "")}>Alle</button></li>
              {fields.map((f) => (
                <li key={f}><button type="button" aria-pressed={field === f} onClick={() => set("fagomrade", f)}>{f}</button></li>
              ))}
            </ul>
          </div>
          <div className="filter-group">
            <p className="filter-label">Hvor kommer jeg inn?</p>
            {!edu && <GradeFields idPrefix="explore" />}
            <label className="check"><input type="checkbox" checked={onlyFits} disabled={!grade} onChange={(e) => setGrade({ onlyFits: e.target.checked })} />Vis bare studier der karakterene holder</label>
            <p className="small muted">Veiledning, ikke opptak. Norske studier sammenlignes med poenggrensen for førstegangsvitnemål i 2026. Skolen avgjør selv hvem som får plass.</p>
          </div>
        </div>
      )}

      {theme && <p className="theme-text">{theme.text}</p>}
      {krav && REQS[krav] && <p className="theme-text">{REQS[krav].text}</p>}

      {!showFilters && active > 0 && (
        <ul className="active-filters" aria-label="Aktive filtre">
          {place && <li><button type="button" onClick={() => set("sted", "")}>{place} <span aria-hidden="true">×</span><span className="sr-only">, fjern</span></button></li>}
          {named && <li><button type="button" onClick={() => set("navn", "")}>{named} <span aria-hidden="true">×</span><span className="sr-only">, fjern</span></button></li>}
          {krav && <li><button type="button" onClick={() => set("krav", "")}>Krav {krav} <span aria-hidden="true">×</span><span className="sr-only">, fjern</span></button></li>}
          {theme && <li><button type="button" onClick={() => set("tema", "")}>{theme.title} <span aria-hidden="true">×</span><span className="sr-only">, fjern</span></button></li>}
          {school && <li><button type="button" onClick={() => set("skole", "")}>{items.find((s) => s.uni === school)?.uniName ?? school} <span aria-hidden="true">×</span><span className="sr-only">, fjern</span></button></li>}
          {degree && <li><button type="button" onClick={() => set("grad", "")}>{degree} <span aria-hidden="true">×</span><span className="sr-only">, fjern</span></button></li>}
          {field && <li><button type="button" onClick={() => set("fagomrade", "")}>{field} <span aria-hidden="true">×</span><span className="sr-only">, fjern</span></button></li>}
          {grade && <li><button type="button" onClick={() => setGrade({ raw: "", onlyFits: false })}>Karakterer: {fmtGrade(grade.value)} <span aria-hidden="true">×</span><span className="sr-only">, fjern</span></button></li>}
        </ul>
      )}

      {careers.length > 0 && (
        <ul className="career-hits">
          {careers.map((c) => (
            <li key={c.slug}>
              <Link href={`/yrke/${c.slug}`}>
                <span><b>Vil du bli {c.title}?</b><span className="muted">{c.what}</span></span>
                <span className="career-go">Se veien dit{totalYears(c) ? `, ${String(totalYears(c)).replace(".", ",")} år` : ""}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {reading.concepts.length > 0 && (
        <p className="theme-text">
          Viser studier om {reading.concepts.map((c) => c.label).join(" og ")}
          {reading.ignored.length > 0 && <> (vi så bort fra «{reading.ignored.join(" ")}»)</>}.
        </p>
      )}

      {outside && <p className="theme-text">{outside === "Folkehøgskoler" ? "Folkehøgskoler er ikke med i Samordna opptak." : `${outside} er ikke med i Samordna opptak, så du søker direkte hos skolen.`} <Link href="/andre-veier">Se folkehøgskoler og skoler utenfor Samordna</Link>.</p>}

      {browsing ? (
        <div className="edu-browse">
          {SECTIONS.map((sec) => {
            const inSec = cats.filter((c) => c.section === sec);
            if (!inSec.length) return null;
            return (
              <section key={sec} aria-labelledby={`sec-${sec}`}>
                <div className="edu-sec-head">
                  <Mini name={SECTION_MINI[sec]} />
                  <h2 className="d3" id={`sec-${sec}`}>{sec}</h2>
                </div>
                <ul className="edu-list">
                  {inSec.map((c) => (
                    <li key={c.slug}>
                      <Link href={`${pathname}?utdanning=${c.slug}`}>
                        <b>{c.title}</b>
                        <span className="muted small">{c.count} {c.count === 1 ? "studium" : "studier"}, {c.schools} {c.schools === 1 ? "skole" : "skoler"}{span(c) ? ` · ${span(c)}` : ""}</span>
                        {grade && <span className="small edu-reach">Du når {reach.get(c.slug) ?? 0} av {c.count}</span>}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
          <section aria-labelledby="sec-tema">
            <h2 className="d3" id="sec-tema">Eller velg et tema</h2>
            <ul className="field-filter theme-row">
              {themes.map((t) => (
                <li key={t.slug}><button type="button" onClick={() => set("tema", t.slug)}>{t.title}</button></li>
              ))}
            </ul>
          </section>
          <p>Vil du noe annet? <Link href="/andre-veier">Se folkehøgskoler og skoler utenfor Samordna</Link>.</p>
          <p><Link className="btn alt" href={`${pathname}?vis=alle`}>Se alle {cats.reduce((n, c) => n + c.count, 0).toLocaleString("nb-NO")} studiene</Link></p>
        </div>
      ) : (
      <>
      {!edu && !q && <p className="small"><Link href={pathname}>Tilbake til utdanningene</Link></p>}
      <p className="small muted" aria-live="polite">
        {items.length ? (visible.length === 1 ? "1 studium" : `${visible.length.toLocaleString("nb-NO")} studier`) : ""}
      </p>
      <div className="sort-row">
        <label htmlFor="sort">Sorter</label>
        <select className="input select" id="sort" value={sort} onChange={(e) => set("sorter", e.target.value)}>
          <option value="">A–Å</option>
          <option value="hoyest">Høyest poenggrense</option>
          <option value="lavest">Lavest poenggrense</option>
          <option value="sokt">Flest førstevalg per plass</option>
          <option value="fullfort">Flest fullfører på normert tid</option>
        </select>
        {sort && sort !== "fullfort" && <span className="small muted">Viser hvor ettertraktet studiet er, ikke hvor godt det er.{sort === "sokt" ? " Tall fra 2026." : ""}</span>}
        {sort === "fullfort" && <span className="small muted">Tall fra DBH. Finnes for {items.filter((s) => s.done !== undefined).length} av studiene. Viser hvor mange som blir ferdige i tide, ikke hvor godt studiet er.</span>}
      </div>

      {!items.length ? (
        <p className="muted">{failed ? "Vi fikk ikke hentet studiene. Last siden på nytt." : "Henter studiene …"}</p>
      ) : visible.length ? (
        <>
          <ul className="study-list">
            {visible.slice(0, shown).map((s) => {
              const f = fit(s);
              return (
                <li key={s.id}>
                  <Link className={`study-row${PHOTOS[s.uni] ? " has-thumb" : ""}`} href={`/studie/${s.id}`}>
                    {PHOTOS[s.uni] && <CampusThumb photo={PHOTOS[s.uni]} />}
                    <span className="study-main">
                      <b>{s.name}</b>
                      <span>{s.uniName}, {s.loc}{formOf(s)}</span>
                    </span>
                    <span className="study-meta">
                      {sort === "fullfort" && s.done !== undefined ? <span className="pts">{s.done} % fullfører</span> : null}
                      {sort === "sokt" && s.firstPer ? <span className="pts">{fmtGrade(s.firstPer)} per plass</span> : null}
                      {sort && sort !== "fullfort" && sort !== "sokt" && s.points ? <span className="pts">{fmtGrade(s.points)} poeng</span> : null}
                      <span>{s.deg === "Årsstudium" ? "1 år" : `${s.deg}, ${s.yrs} år`}</span>
                      {f && <span className={`state ${f.state}`}><StateIcon state={f.state} />{f.text}</span>}
                    </span>
                    <svg className="ico chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
                  </Link>
                </li>
              );
            })}
          </ul>
          {shown < visible.length && (
            <button className="btn alt more-btn" type="button" onClick={() => setShown(shown + PAGE)}>
              Vis flere ({(visible.length - shown).toLocaleString("nb-NO")} igjen)
            </button>
          )}
        </>
      ) : (
        <div className="empty">
          {careers.length && !careers.some((c) => c.study) && !active ? (
            <>
              {/* A job reached outside Samordna, like pilot or kokk: say so instead of "remove a filter". */}
              <h2 className="d3">Veien dit går ikke gjennom et studium her.</h2>
              <p className="muted">{careers[0].other ?? "Den finnes ikke i Samordna opptak."} <Link href={`/yrke/${careers[0].slug}`}>Les om veien til å bli {careers[0].title}</Link>.</p>
            </>
          ) : (
            <>
              <h2 className="d3">Ingen studier passer akkurat nå.</h2>
              <p className="muted">Fjern et filter, eller søk bredere.</p>
            </>
          )}
          {q.trim() && <Link className="btn" href="/inspirasjon" onClick={() => setInspire({ text: q, step: 99 })}>Finn studier ut fra det du skrev</Link>}
          <button className="btn alt" type="button" onClick={() => { setGrade({ raw: "", onlyFits: false }); router.replace(pathname, { scroll: false }); }}>Fjern alle filtre</button>
        </div>
      )}
      </>
      )}
    </div>
  );
}
