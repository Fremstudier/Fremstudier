import Script from "next/script";

const DOMAIN = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

// Anonymous visit counts through Plausible: no cookies and no profiles of visitors.
// Off until the address is set when the site goes live.
export function Analytics() {
  if (!DOMAIN) return null;
  return <Script defer data-domain={DOMAIN} src="https://plausible.io/js/script.js" strategy="afterInteractive" />;
}

export const ANALYTICS_ON = !!DOMAIN;
