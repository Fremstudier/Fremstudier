import { CONCEPTS, STOP, near, said, type Concept } from "@/lib/match";

// Reads what a search means when the words are not in any study name, like
// "aksje megler" or "jobbe med dyr". It uses the same word list as the quiz, so the
// two agree, and it runs in the visitor's browser: nothing they write is sent anywhere.

export const wordsOf = (s: string) => s.toLowerCase().split(/[^a-zæøå0-9-]+/).filter(Boolean);
const singles = CONCEPTS.flatMap((c) => c.say.filter((s) => !s.includes(" ")).map((s) => [s, c] as const));
const FILLER = new Set("bli blir jobbe jobb yrke studere drømmer ønsker innen innenfor gjerne noe".split(" "));

/** The subjects one word points to: "aksjemegler" and "aksjer" both mean money. */
export function conceptsOf(word: string, typos = false): Concept[] {
  const hits = singles.filter(([s, c]) => !c.skip?.some((x) => word.startsWith(x)) && (said(s, [word]) || (typos && !s.endsWith("$") && s.length >= 5 && near(word, s))));
  return [...new Set(hits.map(([, c]) => c))];
}

/** Does a study's name belong to the subject? Returns how good the fit is, lower is better. */
export function conceptRank(c: Concept, name: string): number | null {
  const n = name.toLowerCase();
  if (c.skip?.some((x) => n.includes(x))) return null;
  const list = wordsOf(n);
  const i = c.find.findIndex((f) => (f.endsWith("$") ? list.includes(f.slice(0, -1)) : n.includes(f)));
  if (i < 0) return null;
  // The whole word fits best, then the start of a word ("medisinsk"), then inside one ("akvamedisin").
  const f = c.find[i];
  if (f.endsWith("$") || list.includes(f)) return i;
  return startsWord(n, f) ? i + 0.25 : i + 0.5;
}

// "laerer" and "okonomi" from a keyboard without æ, ø and å.
const ASCII: [RegExp, string][] = [[/ae/g, "æ"], [/oe/g, "ø"], [/aa/g, "å"]];
const nordic = (w: string) => ASCII.reduce((x, [from, to]) => x.replace(from, to), w);

/** A word that starts a word in the name: "programmering" yes, "hjelpe" in "medhjelpere" no. */
export const startsWord = (name: string, w: string) => wordsOf(name).some((x) => x.startsWith(w));

/** "maskiningeniør" is "maskin" and "ingeniør"; "idrettspsykologi" may drop the joining s. */
function splitCompound(w: string, foundAsIs: (w: string) => number, together: (ws: string[]) => number, vocab: string[]) {
  // Each half must start a real word in some name: "maskin" and "ingeniør", not "maski" and "ningeniør".
  const real = (x: string) => vocab.some((v) => v.startsWith(x));
  for (let i = 4; i <= w.length - 4; i++) {
    const right = w.slice(i);
    if (!real(right)) continue;
    for (const left of [w.slice(0, i), w.slice(0, i).replace(/[se]$/, "")]) {
      if (left.length < 4 || STOP.has(left) || !real(left) || !foundAsIs(left) || !foundAsIs(right)) continue;
      if (together([left, right]) > 0) return [left, right];
    }
  }
  return null;
}

export type Part = { word: string; concepts: Concept[]; direct: boolean };
export type Reading = { parts: Part[]; ignored: string[]; concepts: Concept[] };

/**
 * Splits a search into the words it can use. A word found in the catalogue is used
 * as it is. A word that is not, but means a subject, stands for that subject. A small
 * typo of a word in the catalogue is read as that word. A word that means nothing is
 * left out, as long as something else in the search was understood.
 */
export function readSearch(q: string, foundAsIs: (w: string) => number, isJob: (w: string) => boolean, vocab: string[], together: (ws: string[]) => number = () => 0): Reading {
  const all = wordsOf(q);
  const joined = all.join(" ");
  const parts: Part[] = [];
  const used = new Set<string>();
  // Phrases first, like "lage mat" or "redde liv", before their words get split up.
  for (const c of CONCEPTS) {
    for (const s of c.say.filter((x) => x.includes(" ") && joined.includes(x))) {
      if (!parts.some((p) => p.word === s)) parts.push({ word: s, concepts: [c], direct: false });
      wordsOf(s).forEach((w) => used.add(w));
    }
  }
  const ignored: string[] = [];
  for (const w of all) {
    if (used.has(w) || STOP.has(w) || FILLER.has(w)) continue;
    used.add(w);
    const n = foundAsIs(w);
    const job = isJob(w);
    // A job with no study here, like pilot: keep the word, so the page can say where the road goes.
    if (job && !n) { parts.push({ word: w, concepts: [], direct: true }); continue; }
    if (!n) {
      const fixedNordic = nordic(w);
      if (fixedNordic !== w && foundAsIs(fixedNordic) > 0) { parts.push({ word: fixedNordic, concepts: [], direct: true }); continue; }
      // A small typo of a word in the catalogue, before the word is read for its meaning.
      const typo = w.length >= 5 ? vocab.find((v) => v.length >= 5 && near(w, v) && foundAsIs(v) > 0) : undefined;
      if (typo) { parts.push({ word: typo, concepts: [], direct: true }); continue; }
      // A compound no name has, like "maskiningeniør": both halves, when some study has both.
      const split = splitCompound(w, foundAsIs, together, vocab);
      if (split) { split.forEach((x) => parts.push({ word: x, concepts: [], direct: true })); continue; }
    }
    const concepts = job ? [] : conceptsOf(w);
    // Few hits as written ("programmering" finds four) gets the whole subject too.
    // Two or three letters, like "jus" or "it", are found only as whole words, so the subject comes too.
    if (n > 0 && concepts.length && w.length <= 3) { parts.push({ word: w, concepts, direct: true }); continue; }
    if (n >= 5 || (n > 0 && !concepts.length)) { parts.push({ word: w, concepts: [], direct: true }); continue; }
    if (concepts.length) { parts.push({ word: w, concepts, direct: n > 0 }); continue; }
    const fixed = w.length >= 5 ? vocab.find((v) => near(w, v)) : undefined;
    if (fixed && foundAsIs(fixed) > 0) { parts.push({ word: fixed, concepts: [], direct: true }); continue; }
    const fuzzy = conceptsOf(w, true);
    if (fuzzy.length) parts.push({ word: w, concepts: fuzzy, direct: false });
    else ignored.push(w);
  }
  // Nothing understood at all: keep the words, so the visitor sees an honest empty result.
  if (!parts.length) return { parts: ignored.map((w) => ({ word: w, concepts: [], direct: true })), ignored: [], concepts: [] };
  // "megler" means money or property; next to "aksje" it means money.
  const meant = parts.filter((p) => p.concepts.length);
  const shared = meant.length > 1 ? meant[0].concepts.filter((c) => meant.every((p) => p.concepts.includes(c))) : [];
  if (shared.length) meant.forEach((p) => { p.concepts = shared; });
  return { parts, ignored, concepts: [...new Set(parts.flatMap((p) => p.concepts))] };
}
