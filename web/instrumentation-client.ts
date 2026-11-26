import posthog from "posthog-js";

const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;

if (token && host) {
  posthog.init(token, {
    api_host: host,
    defaults: "2026-08-30",
    capture_exceptions: true,
    debug: process.env.NODE_ENV === "development",
  });
} else if (process.env.NODE_ENV === "development") {
  // Without the keys (on a laptop, say) analytics is simply off; the site must still run.
  console.warn("PostHog er av: NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN eller NEXT_PUBLIC_POSTHOG_HOST mangler.");
}
