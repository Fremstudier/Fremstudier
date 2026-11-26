import { STUDY_ITEMS } from "@/lib/catalog";
import { loggerProvider, posthogLogger } from "@/instrumentation";
import { SeverityNumber } from "@opentelemetry/api-logs";
import { after } from "next/server";

// The whole list for the explore page, cached with the build.
export function GET() {
  posthogLogger.emit({
    body: "Explore catalogue served",
    severityNumber: SeverityNumber.INFO,
    attributes: { endpoint: "/api/studieliste", study_count: STUDY_ITEMS.length },
  });
  after(() => loggerProvider.forceFlush().catch(() => undefined));

  return Response.json(STUDY_ITEMS);
}
