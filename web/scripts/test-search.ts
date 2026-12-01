// Checks the explore search against real searches and the real catalogue.
// Run with: npm run test:search
// Each line says what someone types and what must (or must not) come out.
import assert from "node:assert/strict";
import { STUDY_ITEMS } from "@/lib/catalog";
import { search } from "@/lib/search";

const run = (q: string) => {
  const r = search(STUDY_ITEMS, q);
  const list = r.order(STUDY_ITEMS.filter(r.fits));
  return { ...r, list, names: [...new Set(list.map((s) => s.name.trim()))] };
};

type Check = { q: string; first?: string; has?: string[]; not?: string[]; none?: boolean; max?: number; filters?: string[] };

const CHECKS: Check[] = [
  // The study with exactly that name comes first.
  { q: "psykologi", first: "Psykologi" },
  { q: "medisin", first: "Medisin" },
  { q: "design", first: "Design" },
  { q: "økonomi", first: "Økonomi og administrasjon" },
  // Typos, and keyboards without æ, ø and å.
  { q: "pskologi", first: "Psykologi" },
  { q: "psykolgi", first: "Psykologi" },
  { q: "infomatikk", first: "Informatikk", not: ["BIM-tekniker konstruksjon"] },
  { q: "medesin", first: "Medisin" },
  { q: "laerer", has: ["Grunnskolelærer, 1.-7. trinn"] },
  { q: "okonomi", has: ["Økonomi og administrasjon"] },
  // Compounds no study name has.
  { q: "maskiningeniør", first: "Ingeniør, maskin", not: ["Maskinoffiser på ledelsenivå"] },
  // Short words are whole words, not letters inside other words.
  { q: "it", first: "IT", not: ["Italiensk", "Agronomi"] },
  { q: "jus", has: ["Jus", "Rettsvitenskap"], not: ["Idrettsvitenskap"] },
  { q: "juss", not: ["Idrettsvitenskap"] },
  { q: "ki", has: ["Kunstig intelligens"], not: ["Arkitektur"] },
  // Words that narrow the list.
  { q: "sykepleie deltid", first: "Sykepleie", filters: ["deltid"] },
  { q: "sykepleie nettbasert", first: "Sykepleie", filters: ["på nett"] },
  { q: "master i psykologi", first: "Psykologi", filters: ["master"], not: ["Anvendt psykologi"] },
  { q: "lærer nord-norge", filters: ["Nord-Norge"], max: 40 },
  // Schools and places.
  { q: "psykologi uib", first: "Psykologi", max: 5 },
  { q: "siviløkonom bergen", has: ["Økonomi og administrasjon - siviløkonom"] },
  { q: "nhh", max: 3 },
  // Meaning, and words that belong to another subject.
  { q: "maskinlæring", has: ["Anvendt maskinlæring"], not: ["Ingeniør, maskin"] },
  { q: "jobbe med dyr", has: ["Dyrepleie", "Veterinærmedisin"] },
  { q: "redde liv", has: ["Sykepleie", "Medisin"] },
  { q: "hvordan bli lege", first: "Medisin" },
  // A job with no study in Samordna gives an honest empty list, not machines.
  { q: "pilot", none: true },
];

let failed = 0;
for (const c of CHECKS) {
  const r = run(c.q);
  try {
    if (c.none) assert.equal(r.list.length, 0, "skulle gi ingen treff");
    if (c.first) assert.equal(r.names[0], c.first, `første treff: ${r.names.slice(0, 3).join(" | ")}`);
    for (const h of c.has ?? []) assert.ok(r.names.includes(h), `mangler «${h}»`);
    for (const n of c.not ?? []) assert.ok(!r.names.includes(n), `skulle ikke ha «${n}»`);
    if (c.max !== undefined) assert.ok(r.list.length <= c.max, `${r.list.length} treff, maks ${c.max}`);
    if (c.filters) assert.deepEqual(r.filters, c.filters);
    console.log(`ok   «${c.q}» (${r.list.length})`);
  } catch (e) {
    failed++;
    console.log(`FEIL «${c.q}»: ${(e as Error).message}`);
  }
}
console.log(failed ? `\n${failed} av ${CHECKS.length} feilet` : `\nAlle ${CHECKS.length} søk ga riktig svar`);
process.exit(failed ? 1 : 0);
