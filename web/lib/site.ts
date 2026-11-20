// The public address. Search engines and shared links use it. Set
// NEXT_PUBLIC_SITE_URL when the domain is bought; until then a Vercel deploy uses
// its own production address instead of pointing every link at localhost.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? (vercel ? `https://${vercel}` : "http://localhost:3000")).replace(/\/$/, "");
