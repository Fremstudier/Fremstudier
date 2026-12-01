// The explore page's search, kept apart from the page so it can be tested with
// real searches (scripts/test-search.ts). It runs in the visitor's browser:
// nothing they type is sent anywhere. Order is how well the name fits the words
// the visitor typed, then A–Å; paid visibility never changes it.
import type { StudyItem } from "./catalog";
import { findCareers, leadsTo, searchWords } from "./careers";
import { SCHOOL_ALIASES } from "./data";
import { conceptRank, readSearch, startsWord, wordsOf, type Reading } from "./meaning";

export type SearchResult = {
  /** Does a study fit the search? */
  fits: (s: StudyItem) => boolean;
  /** Puts fitting studies in order, best fit first. */
  order: (list: StudyItem[]) => StudyItem[];
  reading: Reading;
  /** Words read as a filter, like "deltid" or "Nord-Norge", in plain words. */
  filters: string[];
};

// Words split at hyphens too, so "it" finds "IT-drift" but not "Italiensk".
const bare = (s: string) => s.toLowerCase().split(/[^a-zæøå0-9]+/).filter(Boolean);
const startsAWord = (name: string, w: string) => (w.length <= 2 ? bare(name).includes(w) : startsWord(name, w));

const EMPTY: Reading = { parts: [], ignored: [], concepts: [] };

// Words that narrow the list instead of naming a subject: "sykepleie deltid", "master i psykologi".
type Filter = { label: string; test: (s: StudyItem) => boolean };
const REGIONS: Record<string, string[]> = {
  "nord-norge": ["Nordland", "Troms", "Finnmark"], "midt-norge": ["Trøndelag", "Møre og Romsdal"],
  vestlandet: ["Rogaland", "Vestland", "Møre og Romsdal"], sørlandet: ["Agder"],
  østlandet: ["Oslo", "Akershus", "Østfold", "Buskerud", "Innlandet", "Vestfold", "Telemark"],
};
const region = (label: string) => (s: StudyItem) => !!s.county && REGIONS[label.toLowerCase()].includes(s.county);
const FILTERS: Record<string, Filter> = {
  bachelor: { label: "bachelor", test: (s) => s.deg === "Bachelor" },
  bachelorgrad: { label: "bachelor", test: (s) => s.deg === "Bachelor" },
  master: { label: "master", test: (s) => s.deg === "Master" || s.yrs >= 5 },
  mastergrad: { label: "master", test: (s) => s.deg === "Master" || s.yrs >= 5 },
  årsstudium: { label: "årsstudium", test: (s) => s.deg === "Årsstudium" },
  årsstudie: { label: "årsstudium", test: (s) => s.deg === "Årsstudium" },
  aarsstudium: { label: "årsstudium", test: (s) => s.deg === "Årsstudium" },
  profesjonsstudium: { label: "profesjonsstudium", test: (s) => s.deg === "Profesjonsstudium" },
  fagskole: { label: "fagskole", test: (s) => s.deg === "Fagskole" },
  fagskoleutdanning: { label: "fagskole", test: (s) => s.deg === "Fagskole" },
  deltid: { label: "deltid", test: (s) => !!s.partTime },
  nett: { label: "på nett", test: (s) => !!s.online },
  nettbasert: { label: "på nett", test: (s) => !!s.online },
  nettstudium: { label: "på nett", test: (s) => !!s.online },
  nettstudie: { label: "på nett", test: (s) => !!s.online },
  online: { label: "på nett", test: (s) => !!s.online },
  samlingsbasert: { label: "med samlinger", test: (s) => !!s.blended },
  "nord-norge": { label: "Nord-Norge", test: region("Nord-Norge") },
  nordnorge: { label: "Nord-Norge", test: region("Nord-Norge") },
  "midt-norge": { label: "Midt-Norge", test: region("Midt-Norge") },
  midtnorge: { label: "Midt-Norge", test: region("Midt-Norge") },
  vestlandet: { label: "Vestlandet", test: region("Vestlandet") },
  sørlandet: { label: "Sørlandet", test: region("Sørlandet") },
  østlandet: { label: "Østlandet", test: region("Østlandet") },
};

export function search(items: StudyItem[], raw: string): SearchResult {
  const filters = wordsOf(raw).flatMap((w) => (FILTERS[w] ? [FILTERS[w]] : []));
  const labels = [...new Set(filters.map((f) => f.label))];
  // What is left is read as subjects, schools and places.
  const q = wordsOf(raw).filter((w) => !FILTERS[w]).join(" ");
  const typed = searchWords(q);
  const shorts = new Set(items.map((s) => s.uniShort));
  const aliases = new Set(Object.values(SCHOOL_ALIASES).flat());
  const names = items.map((s) => s.name.toLowerCase());
  const nameWords = names.map(wordsOf);
  // A word found in study names means those studies, not a whole subject area.
  const memo = new Map<string, { exact: boolean; inside: boolean }>();
  const inNames = (w: string) => {
    let m = memo.get(w);
    if (!m) memo.set(w, (m = { exact: nameWords.some((n) => n.includes(w)), inside: names.some((n) => n.includes(w)) }));
    return m;
  };
  const matches = (s: StudyItem, w: string) => {
    // A job's name means the studies that lead there, not everything with those letters.
    const jobs = findCareers(w);
    if (jobs.length && !inNames(w).exact) return jobs.some((c) => leadsTo(c, s));
    if (s.uniShort === w || SCHOOL_ALIASES[s.uni]?.includes(w)) return true;
    // A short name means that school: "inn" should not find every "innovasjon".
    if ((shorts.has(w) || aliases.has(w)) && w.length <= 4) return wordsOf(s.name).includes(w);
    const field = inNames(w).inside ? "" : ` ${s.field}`;
    const hay = `${s.name} ${s.uniName} ${s.loc} ${s.county ?? ""}${field}`.toLowerCase();
    // Two letters, like "it" or "ki", only as a whole word; three may start one ("jus", "juss").
    return w.length <= 3 ? bare(hay).some((x) => x === w || (w.length === 3 && x.startsWith(w))) : hay.includes(w);
  };
  // Words that are not in any study name, like "aksje megler", are read for their meaning.
  const vocab = [...new Set(nameWords.flat())].filter((w) => w.length >= 4);
  const reading = typed.length && items.length
    ? readSearch(q, (w) => items.filter((s) => matches(s, w)).length, (w) => findCareers(w).length > 0, vocab,
      (ws) => items.filter((s) => ws.every((w) => matches(s, w))).length)
    : EMPTY;
  type Part = (typeof reading.parts)[number];
  // A word read for its meaning only counts as written when it starts a word in the name.
  const asWritten = (s: StudyItem, p: Part) => p.direct && (p.concepts.length ? startsAWord(s.name, p.word) : matches(s, p.word));
  const fitsPart = (s: StudyItem, p: Part) => asWritten(s, p) || p.concepts.some((c) => conceptRank(c, s.name) !== null);
  // Every word must fit. When the meanings never meet ("ta vare på miljøet"), any one will do.
  const meaningOnly = reading.parts.filter((p) => p.concepts.length && !p.direct);
  const strict = (s: StudyItem) => reading.parts.every((p) => fitsPart(s, p));
  const loose = (s: StudyItem) => reading.parts.every((p) => meaningOnly.includes(p) || fitsPart(s, p)) && meaningOnly.some((p) => fitsPart(s, p));
  const wordsFit = meaningOnly.length > 1 && items.filter(strict).length < 3 ? loose : strict;

  // How well the name fits one word, lower first: the whole name, its start, the start
  // of a later word, inside a word. A school or a place says nothing about the name.
  const nameRank = (s: StudyItem, p: Part) => {
    const n = s.name.toLowerCase().trim();
    const w = p.word;
    if (p.concepts.length && !asWritten(s, p)) return 3 + Math.min(...p.concepts.map((c) => conceptRank(c, s.name) ?? 99));
    if (n === w) return 0;
    if (n.startsWith(w)) return 1;
    if (startsAWord(n, w)) return 2;
    if (n.includes(w)) return 3;
    if (s.uniShort === w || SCHOOL_ALIASES[s.uni]?.includes(w)) return 0;
    // "bergen" is a place; "helse" or "design" found only in the school's name is a weak fit.
    if (`${s.uniName} ${s.loc} ${s.county ?? ""}`.toLowerCase().includes(w)) return inNames(w).inside ? 4 : 0;
    if (findCareers(w).length) return 1;
    return 4;
  };
  const rankOf = (s: StudyItem) => reading.parts.reduce((n, p) => n + nameRank(s, p), 0)
    // In a loose search, studies that fit more of the words come first.
    + (wordsFit === loose ? reading.parts.filter((p) => !fitsPart(s, p)).length * 100 : 0);

  const fits = (s: StudyItem) => filters.every((f) => f.test(s))
    && (!reading.parts.length || s.field.toLowerCase() === q.trim() || wordsFit(s));
  const order = (list: StudyItem[]) => {
    if (!reading.parts.length) return list;
    const rank = new Map(list.map((s) => [s.id, rankOf(s)]));
    // The list comes in A–Å, and a stable sort keeps that order between equal fits.
    return [...list].sort((a, b) => rank.get(a.id)! - rank.get(b.id)!);
  };
  return { fits, order, reading, filters: labels };
}
