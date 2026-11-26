// The full catalogue: every Norwegian study in Samordna opptak's overview
// (lib/so-2026.json, built by scripts/build-samordna.py) plus the hand-checked
// US schools. Server-only: client components get small props, never this file.
import "server-only";
import so from "./so-2026.json";
import { CAREERS, leadsTo } from "./careers";
import { ALL_EDUCATIONS, educationOf } from "./educations";
import { subjectOf } from "./subjects";
import {
  FIELDS, NO_CHECKED, NO_PILOT_SCHOOLS, SO_SEARCH, THEMES, firstPerPlace, inTheme,
  type Country, type Field, type Program, type University,
} from "./data";

type SoSchool = { id: string; short: string; name: string; url: string; city: string; campuses: string[]; email?: string; phone?: string; students?: number; kind?: "fagskole" };
type SoStudy = {
  id: string; name: string; deg: string; yrs: number; field: string; uni: string; loc: string; url: string;
  soCode: string; reqCode: string; math: boolean; points: number | null; pointsOrd: number | null; pointsSupp?: number | null;
  places: number | null; fee: boolean; early: boolean; online: boolean; partTime: boolean;
  done?: number; dropped?: number; cohort?: number;
  hist?: [number, number | null, number | null][]; tags?: string[]; credits?: number; apps?: Program["apps"]; women?: number; county?: string; start?: number; note?: string;
  blended?: boolean; isNew?: boolean; gender?: { points: number; gender: string }; quotas?: string[];
};

const pilot = new Map(NO_PILOT_SCHOOLS.map((u) => [u.id, u]));

const noSchools: (University & { campuses: string[]; short: string })[] = (so.schools as SoSchool[]).map((s) => {
  const base: University = pilot.get(s.id) ?? {
    id: s.id, name: s.name, country: "Norge", city: s.city, deadline: "15. april", deadlineNote: "Samordna opptak",
    tuition: 0, semesterFee: null, checked: NO_CHECKED,
    sources: [{ label: "Samordna opptak, studieoversikten 2026", url: SO_SEARCH }],
  };
  const site = s.url ? (s.url.startsWith("http") ? s.url : `https://${s.url}`) : "";
  return {
    ...base,
    name: pilot.get(s.id)?.name ?? s.name,
    short: s.short,
    kind: s.kind,
    campuses: s.campuses,
    email: s.email || undefined,
    phone: s.phone || undefined,
    students: s.students,
    sources: site && !base.sources.some((x) => x.url === site) ? [...base.sources, { label: `${s.short}, skolens nettside`, url: site }] : base.sources,
  };
});

// The report marks a cut-off it does not have with -1. Unknown stays unknown.
const known = (n?: number | null) => (n === null || n === undefined || n < 0 ? undefined : n);

const noStudies: Program[] = (so.studies as SoStudy[]).map((s) => ({
  id: s.id, name: s.name, deg: s.deg, yrs: s.yrs, field: (FIELDS as readonly string[]).includes(s.field) ? (s.field as Field) : "Annet",
  uni: s.uni, url: s.url.trim(), loc: s.loc, soCode: s.soCode, reqCode: s.reqCode, math: s.math,
  points: known(s.points), pointsOrd: known(s.pointsOrd), pointsSupp: known(s.pointsSupp), places: s.places ?? undefined,
  fee: s.fee, deadline: s.early ? "1. mars" : undefined, online: s.online, partTime: s.partTime,
  done: s.done, dropped: s.dropped, cohort: s.cohort,
  hist: s.hist?.map(([y, a, b]) => [y, known(a) ?? null, known(b) ?? null]), tags: s.tags, apps: s.apps, women: s.women, credits: s.credits, county: s.county, start: s.start, note: s.note,
  blended: s.blended, isNew: s.isNew, gender: s.gender, quotas: s.quotas,
}));

// Norway only. Studying in the USA has its own guide (/usa), with no school pages.
export const UNIVERSITIES: University[] = noSchools;
export const PROGRAMS: Program[] = noStudies;

const uniMap = new Map(UNIVERSITIES.map((u) => [u.id, u]));
const progMap = new Map(PROGRAMS.map((p) => [p.id, p]));
export const uniById = (id: string) => uniMap.get(id)!;
export const programById = (id: string) => progMap.get(id);
/** Each teaching place once: "Trondheim/Gjøvik" counts as both, "Caen, Frankrike" reads "Caen (Frankrike)". */
export const campusesOf = (id: string) => [
  ...new Set(
    (noSchools.find((s) => s.id === id)?.campuses ?? [])
      .flatMap((c) => c.split("/"))
      .map((c) => c.trim().replace(/^([^,]+),\s*(.+)$/, "$1 ($2)")),
  ),
];

/** Fields with at least one study, in list order. */
export const ACTIVE_FIELDS = FIELDS.filter((f) => PROGRAMS.some((p) => p.field === f));
export const fieldCount = (f: Field) => PROGRAMS.filter((p) => p.field === f).length;

/** Themes with enough studies to be worth opening. */
export const ACTIVE_THEMES = THEMES
  .map((t) => ({ slug: t.slug, title: t.title, count: PROGRAMS.filter((p) => inTheme(p.name, t)).length }))
  .filter((t) => t.count >= 3);

/** The small row the explore list needs, sent to the browser. */
export type StudyItem = {
  id: string; name: string; uni: string; uniName: string; uniShort: string; country: Country; loc: string; field: Field;
  deg: string; yrs: number; math: boolean; points?: number; done?: number; reqCode?: string; edu: string; county?: string; start?: number; blended?: boolean; firstPer?: number; english?: string; online?: boolean; partTime?: boolean;
};

export const STUDY_ITEMS: StudyItem[] = PROGRAMS.map((p) => {
  const u = uniById(p.uni);
  return {
    id: p.id, name: p.name, uni: u.id, uniName: u.name, uniShort: noSchools.find((s) => s.id === u.id)?.short.toLowerCase() ?? u.id, country: u.country, loc: p.loc ?? u.city.split(",")[0],
    field: p.field, deg: p.deg, yrs: p.yrs, math: p.math, points: p.points, done: p.done, reqCode: p.reqCode, edu: educationOf(p.name, p.field, p.deg).slug, county: p.county, start: p.start, blended: p.blended, firstPer: firstPerPlace(p.apps), english: u.english,
    online: p.online || undefined, partTime: p.partTime || undefined,
  };
}).sort((a, b) => a.name.localeCompare(b.name, "nb") || a.uniName.localeCompare(b.uniName, "nb"));

export const SO_META = { admission: so.admission, cutoffYear: so.cutoffYear };

/** Most sought-after studies in a field, by 2026 cut-off in the first-time quota. */
export function topStudies(field: Field, n = 8) {
  return PROGRAMS.filter((p) => p.field === field && (p.points ?? 0) > 0)
    .sort((a, b) => (b.points ?? 0) - (a.points ?? 0) || a.name.localeCompare(b.name, "nb"))
    .slice(0, n);
}

/** Schools by median cut-off across studies with a real cut-off (at least 5 of them). */
export function topSchools(n = 10) {
  return UNIVERSITIES.filter((u) => u.country === "Norge").flatMap((u) => {
    const pts = PROGRAMS.filter((p) => p.uni === u.id && (p.points ?? 0) > 0).map((p) => p.points!).sort((a, b) => a - b);
    if (pts.length < 5) return [];
    return [{ id: u.id, name: u.name, median: pts[Math.floor(pts.length / 2)], count: pts.length }];
  }).sort((a, b) => b.median - a.median).slice(0, n);
}

/** Studies in a field where most finish on normal time (cohorts of at least 15, bachelor and longer). */
export function topCompletion(field: Field, n = 8) {
  return PROGRAMS.filter((p) => p.field === field && p.done !== undefined && p.yrs >= 3)
    .sort((a, b) => (b.done ?? 0) - (a.done ?? 0) || a.name.localeCompare(b.name, "nb"))
    .slice(0, n);
}

/** What a school's studies look like taken together, in numbers from the catalogue. */
export function schoolNumbers(id: string) {
  const list = PROGRAMS.filter((p) => p.uni === id);
  const cuts = list.flatMap((p) => (p.points ? [p.points] : [])).sort((a, b) => a - b);
  const done = list.flatMap((p) => (p.done !== undefined ? [p.done] : [])).sort((a, b) => a - b);
  const mid = (a: number[]) => a[Math.floor(a.length / 2)];
  return {
    open: list.filter((p) => p.points === 0).length,
    limited: cuts.length,
    lowest: cuts[0],
    highest: cuts[cuts.length - 1],
    medianCut: cuts.length ? mid(cuts) : undefined,
    medianDone: done.length >= 5 ? mid(done) : undefined,
    places: list.reduce((n, p) => n + (p.places ?? 0), 0),
  };
}

/** One kind of education, summed up for the explore page. */
export type EduCat = {
  slug: string; title: string; section: string; count: number; schools: number; minYrs: number; maxYrs: number;
  low?: number; high?: number; open: number; text?: string; jobs: { slug: string; title: string }[];
};

export const EDU_CATS: EduCat[] = ALL_EDUCATIONS.flatMap((e) => {
  const list = PROGRAMS.filter((p) => educationOf(p.name, p.field, p.deg).slug === e.slug);
  if (!list.length) return [];
  const cuts = list.flatMap((p) => (p.points ? [p.points] : [])).sort((a, b) => a - b);
  const yrs = list.map((p) => p.yrs);
  const names = new Map<string, number>();
  list.forEach((p) => names.set(p.name, (names.get(p.name) ?? 0) + 1));
  const common = [...names.entries()].sort((a, b) => b[1] - a[1])[0][0];
  // A job belongs here when most of the studies leading to it are in this kind.
  const jobs = CAREERS.filter((c) => {
    const to = PROGRAMS.filter((p) => leadsTo(c, p));
    return to.length > 0 && to.filter((p) => list.includes(p)).length / to.length > 0.5;
  }).map((c) => ({ slug: c.slug, title: c.title }));
  return [{
    slug: e.slug, title: e.title, section: e.section, count: list.length, schools: new Set(list.map((p) => p.uni)).size,
    minYrs: Math.min(...yrs), maxYrs: Math.max(...yrs), low: cuts[0], high: cuts[cuts.length - 1],
    open: list.filter((p) => p.points === 0).length, text: subjectOf(common)?.hook, jobs,
  }];
});
