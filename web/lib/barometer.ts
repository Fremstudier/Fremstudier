// A week on the study as its own students describe it, from Studiebarometeret
// (scripts/build-barometer.py). Server-only; studies without a match have nothing.
import "server-only";
import data from "./barometer.json";
import type { Source } from "./data";

export type Week = {
  class: number; self: number; job: number | null; placement: number | null;
  overall: number | null; social: number | null; teaching: number | null; feedback: number | null; work: number | null;
  n: number; merged: boolean;
};

const STUDIES = data.studies as Record<string, Week>;
export const WEEK_YEAR = data.year;
export const WEEK_MIDDLE = data.middle as Record<keyof Week, number | null>;
export const WEEK_SOURCE: Source = {
  label: `HK-dir, Studiebarometeret ${data.year}, programdata`,
  url: "https://hkdir.no/studiebarometeret/studiebarometeret-for-universiteter-og-hoyskoler",
};
export const weekOf = (id: string): Week | undefined => STUDIES[id];
