import { PROGRAMS, uniById } from "@/lib/catalog";
import type { StudyRow } from "@/lib/match";

// The whole catalogue in the small shape the matching needs. It runs in the visitor's
// browser, so what they write never comes back here.
export function GET() {
  const rows: StudyRow[] = PROGRAMS.map((p) => {
    const u = uniById(p.uni);
    return {
      id: p.id, name: p.name.trim(), uni: u.name, country: u.country, field: p.field, deg: p.deg, yrs: p.yrs,
      loc: p.loc ?? u.city.split(",")[0], county: p.county, math: p.math, points: p.points, done: p.done,
      tags: p.tags, online: p.online || undefined, partTime: p.partTime || undefined,
    };
  });
  return Response.json(rows);
}
