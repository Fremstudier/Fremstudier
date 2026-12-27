import type { MetadataRoute } from "next";
import { CAREERS } from "@/lib/careers";
import { PROGRAMS, UNIVERSITIES } from "@/lib/catalog";
import { SITE_URL } from "@/lib/site";

const PAGES = ["", "/utforsk", "/usikker", "/idrett", "/usa", "/yrke", "/forklart", "/foresatte", "/radgiver", "/universitet", "/topp", "/andre-veier", "/for-skoler", "/om", "/kontakt", "/hjelp", "/personvern", "/vilkar"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...PAGES,
    ...UNIVERSITIES.map((u) => `/universitet/${u.id}`),
    ...PROGRAMS.map((p) => `/studie/${p.id}`),
    ...CAREERS.map((c) => `/yrke/${c.slug}`),
  ];
  return paths.map((p) => ({ url: `${SITE_URL}${p}` }));
}
