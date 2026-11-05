import type { LimitRow } from "@/components/GradeHome";
import { STUDY_ITEMS } from "@/lib/catalog";

// Cut-offs for every Norwegian study, in the smallest shape the front page can use.
export function GET() {
  const rows: LimitRow[] = STUDY_ITEMS.filter((s) => s.country === "Norge" && s.deg !== "Fagskole")
    .map((s) => [s.id, s.name, s.uniName, s.points ?? null, s.math, s.loc, s.uniShort]);
  return Response.json(rows);
}
