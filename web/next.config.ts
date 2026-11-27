import type { NextConfig } from "next";

// Headers that cost nothing and close common holes: no framing by other sites,
// no MIME sniffing, no full URLs leaking to other sites, no camera or microphone.
const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // The US school and study pages are gone; their links lead to the guide.
  async redirects() {
    return [
      { source: "/inspirasjon", destination: "/usikker", permanent: true },
      { source: "/universitet/:id(ucla|utexas|uw)", destination: "/usa", permanent: true },
      { source: "/studie/:id((?:ucla|utexas|uw)-.*)", destination: "/usa", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
};

export default nextConfig;
