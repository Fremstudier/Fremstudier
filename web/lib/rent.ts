// Rent by school town, from SSB's rental market survey (scripts/build-rent.py, run every
// December). Server-only like the catalogue. Places without a certain figure are left out.
import "server-only";
import data from "./rent.json";
import type { Source } from "./data";

export type Rent = { place: string; low: number; high: number; like?: string };

const PLACES = data.places as Record<string, { low: number; high: number; like?: string }>;

export const RENT_YEAR = data.year;
export const RENT_SOURCE: Source = { label: `SSB, leiemarkedsundersøkelsen ${data.year}, tabell 09897`, url: "https://www.ssb.no/statbank/table/09897" };

/** Rent in each of a school's towns, its main town first, and the towns without a figure. */
export function rentOf(city: string, campuses: string[]) {
  // "Oslo (Diakonhjemmet)" and "Oslo, Diakonhjemmet" are in Oslo.
  const town = (c: string) => c.trim().split(/ \(|, /)[0];
  const own = campuses.map(town);
  const towns = [...new Set([town(city), ...own])].filter((t) => !own.length || own.includes(t));
  const rents: Rent[] = towns.flatMap((t) => (PLACES[t] ? [{ place: t, ...PLACES[t] }] : []));
  return { rents, missing: towns.filter((t) => !PLACES[t]) };
}

const kr = (n: number) => n.toLocaleString("nb-NO");
export const fmtRent = (r: Rent) => (r.low === r.high ? `${kr(r.low)} kr` : `${kr(r.low)}–${kr(r.high)} kr`);

/** One line for a closed list: the main town's price, honest about borrowed figures. */
export const rentHint = (r: Rent) => (r.like ? `Ca. ${fmtRent(r)} i måneden på steder like store som ${r.place}` : `${r.place}: ca. ${fmtRent(r)} i måneden`);

// Student housing pages, only for schools whose welfare organisation is certain.
const SIO = { label: "SiO", url: "https://www.sio.no/bolig" };
const SAMMEN = { label: "Sammen", url: "https://sammen.no/no/bolig" };
export const STUDENT_HOUSING: Record<string, Source> = {
  uio: SIO, oslomet: SIO, nih: SIO, aho: SIO,
  uib: SAMMEN, hvl: SAMMEN, nhh: SAMMEN,
  ntnu: { label: "Sit", url: "https://www.sit.no/bolig" },
  uit: { label: "Samskipnaden", url: "https://samskipnaden.no/bolig" },
  uia: { label: "SiA", url: "https://www.sia.no/bolig-og-studentservice/" },
  nord: { label: "Studentinord", url: "https://www.studentinord.no/bolig" },
  usn: { label: "SSN", url: "https://www.ssn.no/bolig" },
  nmbu: { label: "SiÅs", url: "https://www.sias.no/bolig/" },
  him: { label: "SiMolde", url: "https://simolde.no/bolig/" },
};
