// Monthly pay by occupation group, from SSB (scripts/build-salary.py, run every year).
// The group's own name is always shown, because a group can be wider than the job.
import "server-only";
import data from "./salary.json";
import { CAREERS, leadsTo } from "./careers";
import type { Program, Source } from "./data";

export type Pay = { code: string; name: string; median: number; low: number; high: number; jobs: number | null };

const GROUPS = data.groups as Record<string, Omit<Pay, "code">>;
const JOBS = data.jobs as Record<string, string[]>;

export const PAY_YEAR = data.year;
export const PAY_ALL = data.all;
export const PAY_SOURCE: Source = { label: `SSB, lønn etter yrke ${data.year}, tabell 11418`, url: "https://www.ssb.no/statbank/table/11418" };

/** The occupation groups that cover these jobs, each once. */
export const payOf = (slugs: string[]): Pay[] => [...new Set(slugs.flatMap((s) => JOBS[s] ?? []))].map((code) => ({ code, ...GROUPS[code] }));

// Jobs whose SSB group is shared with other jobs or much wider than the job itself.
// Their pay is still shown with the group's name, but a head count would mislead.
const BROAD = new Set(["psykiater", "sosionom", "barnevernspedagog", "okonom", "sivilokonom", "kriminolog", "animator", "designer", "ingenior", "sivilingenior", "naturforvalter"]);

/** What the jobs list sorts by: typical pay, and how many work in the job, where that is honest. */
export function jobFacts(slug: string): { pay: number | null; low: number | null; jobs: number | null } {
  const rows = payOf([slug]);
  if (!rows.length) return { pay: null, low: null, jobs: null };
  const jobs = BROAD.has(slug) || rows.some((r) => r.jobs === null) ? null : rows.reduce((n, r) => n + (r.jobs ?? 0), 0);
  return { pay: Math.max(...rows.map((r) => r.median)), low: Math.min(...rows.map((r) => r.median)), jobs };
}

const TEACHERS = ["barnehagelaerer", "laerer", "lektor"];
// "Ingeniør" is many jobs, so a study shows only the group its name points at.
const BRANCH: [RegExp, string[]][] = [
  [/bygg|anlegg|konstruksjon/i, ["3112", "2142"]],
  [/elektro(?!ni)|elkraft/i, ["3113", "2151"]],
  [/maskin|marin|skip/i, ["3115", "2144"]],
];
const ENGINEER = BRANCH.flatMap(([, codes]) => codes);

/** Pay for the jobs a study leads to. Only full degrees: a short course seldom gives the job alone. */
export function payOfStudy(p: Program): Pay[] {
  if (p.deg === "Fagskole" || p.yrs < 3) return [];
  let slugs = CAREERS.filter((c) => leadsTo(c, p)).map((c) => c.slug);
  const teaching = slugs.filter((s) => TEACHERS.includes(s));
  if (teaching.length) slugs = teaching;
  if (/landskap/i.test(p.name)) slugs = slugs.filter((s) => s !== "arkitekt");
  if (/siviløkonom/i.test(p.name)) slugs = slugs.filter((s) => s !== "sivilingenior");
  const branch = BRANCH.filter(([re]) => re.test(p.name)).flatMap(([, codes]) => codes);
  return payOf(slugs).filter((r) => !ENGINEER.includes(r.code) || branch.includes(r.code));
}

const round = (n: number) => (Math.round(n / 100) * 100).toLocaleString("nb-NO");
export const fmtPay = (n: number) => `${round(n)} kr`;
export const fmtPayRange = (low: number, high: number) => (round(low) === round(high) ? fmtPay(low) : `${round(low)}–${round(high)} kr`);
