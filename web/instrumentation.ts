import { SeverityNumber } from "@opentelemetry/api-logs";
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";
import { BatchLogRecordProcessor, LoggerProvider } from "@opentelemetry/sdk-logs";

const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;

const processors = token && host
  ? [
      new BatchLogRecordProcessor({
        exporter: new OTLPLogExporter({
          url: `${host.replace(/\/$/, "")}/i/v1/logs`,
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          timeoutMillis: 2000,
        }),
      }),
    ]
  : [];

export const loggerProvider = new LoggerProvider({
  resource: resourceFromAttributes({ "service.name": "frem-web" }),
  processors,
});

export const posthogLogger = loggerProvider.getLogger("frem.posthog");

export function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    if (!token || !host) {
      if (process.env.NODE_ENV !== "production") {
        const missingVariable = token
          ? "NEXT_PUBLIC_POSTHOG_HOST"
          : "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN";
        console.warn(
          `${missingVariable} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missingVariable} is configured`,
        );
      }
      return;
    }

    posthogLogger.emit({
      body: "PostHog log export configured",
      severityNumber: SeverityNumber.INFO,
    });
  }
}
