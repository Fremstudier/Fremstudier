import type { LimitRow } from "@/components/GradeHome";
import { STUDY_ITEMS } from "@/lib/catalog";
import { loggerProvider, posthogLogger } from "@/instrumentation";
import { SeverityNumber } from "@opentelemetry/api-logs";
import { after } from "next/server";

// Cut-offs for every Norwegian study, in the smallest shape the front page can use.
export function GET() {
  const rows: LimitRow[] = STUDY_ITEMS.filter((s) => s.country === "Norge" && s.deg !== "Fagskole")
    .map((s) => [s.id, s.name, s.uniName, s.points ?? null, s.math, s.loc, s.uniShort]);

  posthogLogger.emit({
    body: "Study cutoff catalogue served",
    severityNumber: SeverityNumber.INFO,
    attributes: { endpoint: "/api/grenser", study_count: rows.length },
  });
  after(() => loggerProvider.forceFlush().catch(() => undefined));

  return Response.json(rows);
}
