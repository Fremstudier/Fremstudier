"use client";

import Link from "next/link";
import posthog from "posthog-js";
import { useEffect, useState } from "react";
import { fitOf, parseGrade, requirements } from "@/lib/data";
import { setGrade, useGrade } from "@/lib/grade";
import { FRESH, setInspire, useInspire, type InspireState } from "@/lib/inspire";
import { indexRows, match, placeWish, readText, ruleWish, vocabOf, wishesOf, type Indexed, type Rule, type StudyRow, type Suggestion, type Wish } from "@/lib/match";
import { GradeFields } from "./GradeFields";
import { StateIcon } from "./StateIcon";

type Option = { label: string; like?: string[]; avoid?: string[]; rule?: [Rule, string]; place?: [string, string[]] };
type Question = { q: string; hint?: string; other: string; options: Option[]; one?: boolean };

// Every question takes several answers and the visitor's own words, because no list
// of options fits everyone. Answers only point at studies to look at.
const QUESTIONS: Question[] = [
  {
    q: "Hva gjør du helst en fridag?", hint: "Velg så mange du vil.", other: "Noe annet du gjør på fritiden?",
    options: [
      { label: "Bygger eller fikser noe", like: ["maskin", "hender"] },
      { label: "Koder eller spiller", like: ["kode", "spill"] },
      { label: "Er ute i naturen", like: ["natur"] },
      { label: "Trener eller driver med idrett", like: ["sport"] },
      { label: "Er med venner og snakker om alt", like: ["psyke", "omsorg"] },
      { label: "Lager musikk, tekst eller bilder", like: ["tegne", "musikk", "skrive"] },
      { label: "Leser eller ser dokumentarer", like: ["skrive", "historie"] },
      { label: "Er med dyr eller i hagen", like: ["dyr", "gard"] },
      { label: "Lager mat", like: ["mat"] },
    ],
  },
  {
    q: "Hvilke fag liker du?", hint: "Velg så mange du vil.", other: "Et annet fag, eller noe du er god på?",
    options: [
      { label: "Matematikk", like: ["matte"] }, { label: "Fysikk", like: ["fysikk"] }, { label: "Biologi eller kjemi", like: ["bio"] },
      { label: "IT eller programmering", like: ["kode"] }, { label: "Samfunnsfag", like: ["politikk"] }, { label: "Økonomi", like: ["penger"] },
      { label: "Norsk", like: ["skrive"] }, { label: "Engelsk eller andre språk", like: ["sprak"] }, { label: "Historie", like: ["historie"] },
      { label: "Religion eller filosofi", like: ["tro"] }, { label: "Kroppsøving", like: ["sport"] }, { label: "Kunst, design eller musikk", like: ["tegne", "design", "musikk"] },
    ],
  },
  {
    q: "Er det noe du vil unngå?", hint: "Det vi får vite her, holder vi unna.", other: "Noe annet du ikke vil?",
    options: [
      { label: "Mye matte", like: ["rule:nomath"] },
      { label: "Blod og sykehus", avoid: ["helse"] },
      { label: "Å undervise", avoid: ["barn"] },
      { label: "Å sitte ved en skjerm hele dagen", avoid: ["kode"] },
      { label: "Salg og penger", avoid: ["penger", "bedrift"] },
      { label: "Fysikk og kjemi", avoid: ["fysikk", "bio"] },
    ],
  },
  {
    q: "Hva vil du at jobben din skal gjøre?", hint: "Velg så mange du vil.", other: "Beskriv det med egne ord",
    options: [
      { label: "Hjelpe mennesker", like: ["omsorg"] }, { label: "Lære bort til barn og unge", like: ["barn"] },
      { label: "Løse vanskelige problemer", like: ["kode", "matte", "maskin"] }, { label: "Skape noe folk ser og hører", like: ["design", "film", "musikk"] },
      { label: "Lede eller bygge noe eget", like: ["bedrift"] }, { label: "Sørge for rettferdighet", like: ["lov"] },
      { label: "Beskytte folk", like: ["krim", "forsvar"] }, { label: "Redde klimaet og naturen", like: ["klima"] },
      { label: "Finne ut noe ingen vet ennå", like: ["bio", "fysikk"] },
    ],
  },
  {
    q: "Hvor ser du deg selv jobbe?", hint: "Velg så mange du vil.", other: "Et annet sted?",
    options: [
      { label: "Ute, i bevegelse", like: ["natur"] }, { label: "På sykehus eller i helsevesenet", like: ["helse"] },
      { label: "På skole eller i barnehage", like: ["barn"] }, { label: "Ved en skjerm, med et team", like: ["kode"] },
      { label: "I et studio eller på en scene", like: ["scene", "musikk", "film"] }, { label: "I et verksted eller en lab", like: ["maskin", "bio"] },
      { label: "Til sjøs", like: ["hav"] }, { label: "På reise, i andre land", like: ["reise"] }, { label: "På et kontor med mange folk", like: ["bedrift", "lov"] },
    ],
  },
  {
    q: "Hvor lenge vil du studere?", other: "Noe annet om tid eller form?", one: true,
    options: [
      { label: "Ett år, for å prøve", rule: ["short", "ett år"] }, { label: "Tre år", rule: ["bachelor", "bachelor"] },
      { label: "Fem år eller mer", rule: ["long", "fem år eller mer"] }, { label: "På nett, hjemmefra", rule: ["online", "på nett"] }, { label: "Vet ikke" },
    ],
  },
  {
    q: "Hvor vil du studere?", hint: "Velg så mange du vil.", other: "Skriv en by eller et fylke",
    options: [
      { label: "Hvor som helst" }, { label: "Oslo-området", place: ["Oslo-området", ["Oslo", "Akershus"]] },
      { label: "Østlandet ellers", place: ["Østlandet", ["Østfold", "Buskerud", "Innlandet", "Vestfold", "Telemark"]] },
      { label: "Sørlandet", place: ["Sørlandet", ["Agder"]] }, { label: "Vestlandet", place: ["Vestlandet", ["Rogaland", "Vestland", "Møre og Romsdal"]] },
      { label: "Trøndelag", place: ["Trøndelag", ["Trøndelag"]] }, { label: "Nord-Norge", place: ["Nord-Norge", ["Nordland", "Troms", "Finnmark"]] },
      { label: "USA", rule: ["abroad", "USA"] },
    ],
  },
];

const EXAMPLES = ["Jeg elsker hester og vil være ute", "Gaming og tegning, men ikke matte", "Vil hjelpe folk, men ikke på sykehus", "Krimserier og hvorfor folk gjør som de gjør"];

function wishesFrom(s: InspireState, vocab: string[]) {
  const all: Wish[] = [];
  const unknown: string[] = [];
  const read = (text: string, weight: number) => {
    if (!text.trim()) return;
    const r = readText(text, vocab, weight);
    all.push(...r.wishes);
    unknown.push(...r.unknown);
  };
  read(s.text, 2);
  QUESTIONS.forEach((q, i) => {
    (s.picks[i] ?? []).forEach((n) => {
      const o = q.options[n];
      all.push(...wishesOf(o.like ?? []), ...wishesOf(o.avoid ?? [], "avoid"));
      if (o.rule) all.push(ruleWish(o.rule[0], o.rule[1]));
      if (o.place) all.push(placeWish(o.place[0], o.place[1]));
    });
    read(s.others[i] ?? "", 2);
  });
  s.more.forEach((m) => read(m, 3));
  all.push(...s.boosts);
  const best = new Map<string, Wish>();
  for (const w of all) {
    const had = best.get(w.key);
    if (!had || (w.weight ?? 1) > (had.weight ?? 1)) best.set(w.key, { ...w, exact: [...(had?.exact ?? []), ...(w.exact ?? [])] });
  }
  return { wishes: [...best.values()].filter((w) => !s.dropped.includes(w.key)), unknown: [...new Set(unknown)] };
}

const list = (items: string[]) => (items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} og ${items[items.length - 1]}`);
const chipLabel = (w: Wish) => (w.kind === "avoid" ? `Ikke ${w.label}` : w.label[0].toUpperCase() + w.label.slice(1));

function Row({ g, state, fit }: { g: Suggestion; state: InspireState; fit: ((s: Indexed) => ReturnType<typeof fitOf> | null) }) {
  const many = g.all.length > 1;
  const f = fit(g.first);
  const jobs = g.subject?.jobs.slice(0, 3);
  return (
    <li className="sug">
      <Link className="sug-main" href={many ? `/utforsk?q=${encodeURIComponent(g.name)}` : `/studie/${g.first.id}`}>
        <b>{g.name}</b>
        <span className="muted">{g.first.deg === "Årsstudium" ? "1 år" : `${g.first.deg}, ${g.first.yrs} år`} · {many ? `${g.all.length} steder` : `${g.first.uni}, ${g.first.loc}`}</span>
      </Link>
      {g.subject && <p>{g.subject.hook}</p>}
      {jobs && <p className="small muted">Typiske yrker: {list(jobs.map((j, i) => (i ? j.toLowerCase() : j)))}.</p>}
      {g.why.length > 0 && <p className="small sug-why">Passer med: {list(g.why)}.</p>}
      {f && <span className={`state ${f.state}`}><StateIcon state={f.state} />{f.text}</span>}
      <div className="sug-actions">
        {g.subject && !state.boosts.some((b) => b.key === `more:${g.subject!.key}`) && (
          <button type="button" className="link-btn" onClick={() => setInspire({ boosts: [...state.boosts, { key: `more:${g.subject!.key}`, label: g.name.toLowerCase(), kind: "like", terms: g.subject!.words, weight: 3 }] })}>Mer som dette</button>
        )}
        <button type="button" className="link-btn" onClick={() => {
          const key = g.subject ? `subject:${g.subject.key}` : g.name;
          setInspire({ banned: [...state.banned, { key, label: g.name }] });
        }}>Ikke for meg</button>
      </div>
    </li>
  );
}

export function Quiz() {
  const state = useInspire();
  const grades = useGrade();
  const [rows, setRows] = useState<Indexed[] | null>(null);
  const [vocab, setVocab] = useState<string[]>([]);
  const [failed, setFailed] = useState(false);
  const [draft, setDraft] = useState("");
  const { step } = state;

  useEffect(() => {
    let live = true;
    fetch("/api/inspirasjon").then((r) => r.json()).then((d: StudyRow[]) => {
      if (!live) return;
      const idx = indexRows(d);
      setRows(idx);
      setVocab(vocabOf(idx));
    }).catch(() => setFailed(true));
    return () => { live = false; };
  }, []);

  const go = (n: number) => {
    if (n === QUESTIONS.length + 1) {
      posthog.capture("inspiration_quiz_completed", {
        answered_question_count: Object.values(state.picks).filter((answers) => answers.length > 0).length,
        has_free_text: Boolean(state.text.trim() || Object.values(state.others).some((answer) => answer.trim()) || state.more.length),
      });
    }
    setInspire({ step: n });
    window.scrollTo({ top: 0 });
  };
  const total = QUESTIONS.length + 1;

  if (step === -1) {
    return (
      <div className="quiz">
        <div className="field">
          <label htmlFor="own" className="d3 quiz-own-label">Fortell med egne ord</label>
          <textarea className="input quiz-own" id="own" rows={4} value={state.text} placeholder="Hva liker du? Hva er du god på? Er det noe du ikke vil?" onChange={(e) => setInspire({ text: e.target.value })} />
          <span className="hint">Det du skriver blir i nettleseren din og sendes ingen steder.</span>
        </div>
        <ul className="field-filter" aria-label="Eksempler">
          {EXAMPLES.map((e) => <li key={e}><button type="button" onClick={() => setInspire({ text: e })}>{e}</button></li>)}
        </ul>
        <div className="quiz-actions">
          <button className="btn" type="button" onClick={() => go(0)}>{state.text.trim() ? "Fortsett med noen spørsmål" : "Start med spørsmål"}</button>
          {state.text.trim() && <button className="btn alt" type="button" onClick={() => go(QUESTIONS.length + 1)}>Vis forslag nå</button>}
        </div>
      </div>
    );
  }

  if (step < QUESTIONS.length) {
    const q = QUESTIONS[step];
    const picked = state.picks[step] ?? [];
    const toggle = (i: number) => setInspire({
      picks: { ...state.picks, [step]: q.one ? (picked[0] === i ? [] : [i]) : picked.includes(i) ? picked.filter((x) => x !== i) : [...picked, i] },
    });
    return (
      <div className="quiz">
        <p className="quiz-step small muted">Spørsmål {step + 1} av {total}</p>
        <div className="quiz-bar" aria-hidden="true"><span style={{ width: `${(step / total) * 100}%` }} /></div>
        <h2 className="d2 quiz-q">{q.q}</h2>
        {q.hint && <p className="muted">{q.hint}</p>}
        <ul className="quiz-options">
          {q.options.map((o, i) => (
            <li key={o.label}><button type="button" aria-pressed={picked.includes(i)} onClick={() => toggle(i)}>{o.label}</button></li>
          ))}
        </ul>
        <div className="field">
          <label htmlFor={`other-${step}`}>{q.other}</label>
          <input className="input" id={`other-${step}`} autoComplete="off" value={state.others[step] ?? ""} onChange={(e) => setInspire({ others: { ...state.others, [step]: e.target.value } })} />
        </div>
        <div className="quiz-actions">
          <button className="btn" type="button" onClick={() => go(step + 1)}>{picked.length || state.others[step]?.trim() ? "Neste" : "Hopp over"}</button>
          <button className="quiz-back" type="button" onClick={() => go(step - 1)}>Tilbake</button>
        </div>
      </div>
    );
  }

  if (step === QUESTIONS.length) {
    return (
      <div className="quiz">
        <p className="quiz-step small muted">Spørsmål {step + 1} av {total}</p>
        <div className="quiz-bar" aria-hidden="true"><span style={{ width: `${(step / total) * 100}%` }} /></div>
        <h2 className="d2 quiz-q">Vil du se hva karakterene rekker til?</h2>
        <p className="muted">Helt frivillig. Du kan la det stå tomt.</p>
        <GradeFields idPrefix="quiz" />
        <div className="quiz-actions">
          <button className="btn" type="button" onClick={() => go(step + 1)}>Vis forslag</button>
          <button className="quiz-back" type="button" onClick={() => go(step - 1)}>Tilbake</button>
        </div>
      </div>
    );
  }

  if (failed) return <p className="muted">Vi fikk ikke hentet studiene. Last siden på nytt, eller <Link href="/utforsk">søk selv</Link>.</p>;
  if (!rows) return <p className="muted" aria-live="polite">Går gjennom alle studiene …</p>;

  const { wishes, unknown } = wishesFrom(state, vocab);
  const grade = parseGrade(grades.raw);
  const fit = (s: Indexed) => (grade ? fitOf(requirements(s, s, grade, grades.hasR1, grades.extra), s.country, s.points) : null);
  const res = match(rows, wishes, state.banned.map((b) => b.key), (s) => !grades.onlyFits || fit(s)?.state !== "unmet");
  const addMore = () => {
    if (!draft.trim()) return;
    setInspire({ more: [...state.more, draft.trim()] });
    setDraft("");
  };

  return (
    <div className="quiz quiz-result" aria-live="polite">
      <h2 className="d2">{res.list.length ? "Dette kan være noe for deg." : "Vi fant ingenting ennå."}</h2>
      <p className="sub">Bare et sted å begynne. Du kjenner deg selv bedre enn noen test gjør.</p>

      {wishes.length > 0 && (
        <>
          <h3 className="sec-h">Dette gikk vi etter</h3>
          <ul className="active-filters" aria-label="Det vi gikk etter">
            {wishes.map((w) => (
              <li key={w.key}><button type="button" onClick={() => setInspire({ dropped: [...state.dropped, w.key] })}>{chipLabel(w)} <span aria-hidden="true">×</span><span className="sr-only">, fjern</span></button></li>
            ))}
          </ul>
        </>
      )}
      {unknown.length > 0 && <p className="small muted">Vi fant ingen studier på {list(unknown.map((u) => `«${u}»`))}. Prøv å si det på en annen måte under.</p>}
      {res.relaxed.length > 0 && <p className="small muted">For få treff med {list(res.relaxed)}, så vi tok med flere.</p>}

      <div className="field">
        <label htmlFor="more">Bommet vi? Si mer, eller skriv hva du ikke vil</label>
        <div className="quiz-more">
          <input className="input" id="more" autoComplete="off" value={draft} placeholder="For eksempel: ikke lærer, mer med dyr" onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") addMore(); }} />
          <button className="btn alt" type="button" onClick={addMore}>Legg til</button>
        </div>
      </div>

      {grade && <label className="check"><input type="checkbox" checked={grades.onlyFits} onChange={(e) => setGrade({ onlyFits: e.target.checked })} />Vis bare studier der karakterene holder</label>}

      {res.list.length > 0 ? (
        <ol className="sug-list">{res.list.map((g) => <Row key={g.name} g={g} state={state} fit={fit} />)}</ol>
      ) : (
        <div className="empty">
          <p className="muted">Skriv noe du liker i feltet over, for eksempel en hobby eller et fag. Du kan også <Link href="/utforsk">se alle temaene</Link> eller ta det med <Link href="/radgiver">rådgiveren din</Link>.</p>
        </div>
      )}

      {res.surprise.length > 0 && (
        <>
          <h3 className="d3 sug-head">Kanskje du ikke har tenkt på disse</h3>
          <ol className="sug-list">{res.surprise.map((g) => <Row key={g.name} g={g} state={state} fit={fit} />)}</ol>
        </>
      )}

      {state.banned.length > 0 && (
        <p className="small muted">Skjult: {list(state.banned.map((b) => b.label))}. <button type="button" className="link-btn" onClick={() => setInspire({ banned: [] })}>Vis igjen</button></p>
      )}

      <div className="quiz-actions">
        <button className="btn alt" type="button" onClick={() => go(0)}>Endre svarene</button>
        <button className="btn alt" type="button" onClick={() => { setInspire(FRESH); window.scrollTo({ top: 0 }); }}>Begynn på nytt</button>
      </div>
    </div>
  );
}
