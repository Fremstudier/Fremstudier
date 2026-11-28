import { CAREERS } from "./careers";
import { EDU_CATS, UNIVERSITIES } from "./catalog";
import { ALL_EDUCATIONS } from "./educations";

/** One thing the search box can suggest: a job, a kind of education or a school. */
export type Suggestion = { title: string; kind: "Yrke" | "Utdanning" | "Skole"; href: string; words: string[] };

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

// Built on the server and handed to the search box, so the browser needs no extra request.
export const SUGGESTIONS: Suggestion[] = [
  ...CAREERS.map((c): Suggestion => ({ title: cap(c.title), kind: "Yrke", href: `/yrke/${c.slug}`, words: c.say })),
  ...EDU_CATS.map((e): Suggestion => ({
    title: e.title, kind: "Utdanning", href: `/utforsk?utdanning=${e.slug}`,
    words: ALL_EDUCATIONS.find((x) => x.slug === e.slug)?.words ?? [],
  })),
  ...UNIVERSITIES.filter((u) => u.country === "Norge").map((u): Suggestion => ({ title: u.name, kind: "Skole", href: `/universitet/${u.id}`, words: [u.id] })),
];
