import posthog from "posthog-js";

const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;

if (token && host) {
  posthog.init(token, {
    api_host: host,
    defaults: "2026-08-30",
    // Privacy first: no cookies or local storage, so every visit is anonymous and nobody is followed
    // between visits. No recordings of the screen, and no automatic click tracking: only the few
    // named events in the code, which never contain grades, names or typed text.
    persistence: "memory",
    disable_session_recording: true,
    autocapture: false,
    disable_surveys: true,
    capture_exceptions: true,
    debug: process.env.NODE_ENV === "development",
  });
} else if (process.env.NODE_ENV === "development") {
  // Without the keys (on a laptop, say) analytics is simply off; the site must still run.
  console.warn("PostHog er av: NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN eller NEXT_PUBLIC_POSTHOG_HOST mangler.");
}
