// The fixed questions on "Usikker?", and how every answer becomes a wish. The chat and
// the questions share this, so both lead to the same list of studies.
import { CAREERS, findCareers } from "./careers";
import type { InspireState } from "./inspire";
import { placeWish, readText, ruleWish, onlyNot, stripNot, wishesOf, type Rule, type Wish } from "./match";

export type Option = { label: string; like?: string[]; avoid?: string[]; rule?: [Rule, string]; place?: [string, string[]] };
type Question = { q: string; hint?: string; other: string; options: Option[]; one?: boolean };

// Every question takes several answers and the visitor's own words, because no list
// of options fits everyone. Answers only point at studies to look at.
export const QUESTIONS: Question[] = [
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
    ],
  },
];

const JOB = /(^|\s)(bli|jobbe som|yrke|utdanne meg|drømmer|drømmejobb)(?![a-zæøå])/;

/** Reads free text: named jobs first, then interests, places and rules. */
export function readAll(text: string, vocab: string[], weight: number) {
  // "Hva lærer man på jus?" is about learning, not about being a teacher.
  const plain = stripNot(text).replace(/(hva|hvor mye) lærer|lærer (man|jeg|du|vi|dere|deg|meg)(?![a-zæøå])/g, " ");
  const nope = findCareers(onlyNot(text)).filter((c) => c.study).map((c): Wish => ({ key: `avoid:yrke-${c.slug}`, label: c.title, kind: "avoid", terms: c.study!.words }));
  const wants = JOB.test(plain);
  const words = plain.toLowerCase().split(/[^a-zæøå-]+/);
  const jobs = findCareers(plain).filter((c) => wants || c.say.some((s) => words.some((w) => w === s || w === `${s}e` || w === `${s}en`)));
  const named = jobs.filter((c) => c.study).map((c): Wish => ({ key: `like:yrke-${c.slug}`, label: c.title, kind: "like", weight, leads: c.study }));
  const r = readText(text.replace(/(hva|hvor mye) lærer/gi, " "), vocab, weight);
  const jobWords = jobs.flatMap((c) => c.say);
  return {
    wishes: [...named, ...nope, ...r.wishes],
    unknown: r.unknown.filter((u) => !jobWords.some((s) => s.startsWith(u) || u.startsWith(s))),
    jobs,
  };
}

export const careerTitle = (slug: string) => CAREERS.find((c) => c.slug === slug)?.title;

export function wishesFrom(s: InspireState, vocab: string[]) {
  const all: Wish[] = [];
  const unknown: string[] = [];
  const read = (text: string, weight: number) => {
    if (!text.trim()) return;
    const r = readAll(text, vocab, weight);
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
    // The last thing someone says counts: "ikke lærer" takes away an earlier "lærer", and the other way round.
    const [kind, id] = w.key.split(":");
    if (kind === "avoid") best.delete(`like:${id}`);
    if (kind === "like") best.delete(`avoid:${id}`);
    const had = best.get(w.key);
    if (!had || (w.weight ?? 1) > (had.weight ?? 1)) best.set(w.key, { ...w, exact: [...(had?.exact ?? []), ...(w.exact ?? [])] });
  }
  return { wishes: [...best.values()].filter((w) => !s.dropped.includes(w.key)), unknown: [...new Set(unknown)] };
}

