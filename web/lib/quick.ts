// The quick test on the start page: five questions, one tap each. The questions ask about
// situations and not about school subjects, because someone who does not know what to study
// often knows what they enjoy. Each answer points at one to three interests from lib/match.
import type { MiniName } from "@/components/Spots";
import { ruleWish, wishesOf, type Rule, type Wish } from "./match";

export type QuickOption = { label: string; art?: MiniName; like?: string[]; avoid?: string[]; rule?: [Rule, string] };
export type QuickQuestion = { q: string; weight?: number; options: QuickOption[] };

export const QUICK: QuickQuestion[] = [
  {
    // Weighs most: what someone would choose to do says more than what they are good at.
    q: "Du har en hel dag fri. Hva vil du helst bruke den på?", weight: 2,
    options: [
      { label: "Bygge eller reparere noe", art: "wrench", like: ["maskin", "hender", "bygg"] },
      { label: "Hjelpe noen som trenger det", art: "heart", like: ["omsorg", "helse"] },
      { label: "Lage et spill eller en app", art: "game", like: ["spill", "kode"] },
      { label: "Være ute eller med dyr", art: "tent", like: ["natur", "dyr"] },
      { label: "Lage film, musikk eller design", art: "film", like: ["film", "musikk", "design"] },
      { label: "Starte noe eget", art: "chart", like: ["bedrift", "penger"] },
    ],
  },
  {
    q: "Hva spør venner deg om hjelp til?",
    options: [
      { label: "Matte og tall", art: "gear", like: ["matte"] },
      { label: "Å snakke ut om noe", art: "talk", like: ["psyke", "omsorg"] },
      { label: "PC-en eller mobilen", art: "laptop", like: ["kode"] },
      { label: "Tekster og språk", art: "book", like: ["skrive", "sprak"] },
      { label: "Trening og mat", art: "ball", like: ["sport", "mat"] },
      { label: "Å forklare noe vanskelig", art: "apple", like: ["larebort", "barn"] },
    ],
  },
  {
    q: "Hvilken video stopper du på?",
    options: [
      { label: "Slik virker kroppen", art: "ambulance", like: ["bio", "helse"] },
      { label: "En ekte krimsak", art: "scales", like: ["krim", "lov"] },
      { label: "Løsninger for klimaet", art: "leaf", like: ["klima"] },
      { label: "Hva som skjer i verden", art: "column", like: ["politikk", "historie"] },
      { label: "Verdensrommet", art: "flask", like: ["vaer", "fysikk"] },
      { label: "Hvordan noen ble rike", art: "chart", like: ["penger", "bedrift"] },
    ],
  },
  {
    q: "Hva vil du helst slippe?",
    options: [
      { label: "Mye matte", like: ["rule:nomath"] },
      { label: "Blod og sykehus", avoid: ["helse"] },
      { label: "Å stå foran en klasse", avoid: ["barn", "larebort"] },
      { label: "Skjerm hele dagen", avoid: ["kode"] },
      { label: "Salg og penger", avoid: ["penger", "bedrift"] },
      { label: "Ingenting, alt er greit" },
    ],
  },
  {
    q: "Hvor lenge har du lyst til å studere?",
    options: [
      { label: "Ett år, for å prøve", rule: ["short", "ett år"] },
      { label: "Rundt tre år", rule: ["bachelor", "bachelor"] },
      { label: "Fem år eller mer", rule: ["long", "fem år eller mer"] },
      { label: "Vet ikke ennå" },
    ],
  },
];

/** Turns the answers into wishes. An interest that comes up twice counts for more. */
export function quickWishes(answers: (number | null)[]): Wish[] {
  const likes = new Map<string, number>();
  const out: Wish[] = [];
  answers.forEach((n, i) => {
    if (n === null || n === undefined) return;
    const { weight = 1, options } = QUICK[i];
    const o = options[n];
    o.like?.forEach((id) => likes.set(id, (likes.get(id) ?? 0) + weight));
    if (o.avoid) out.push(...wishesOf(o.avoid, "avoid"));
    if (o.rule) out.push(ruleWish(o.rule[0], o.rule[1]));
  });
  // What someone wants to avoid wins over what they liked earlier.
  const avoided = new Set(out.filter((w) => w.kind === "avoid").map((w) => w.key.split(":")[1]));
  likes.forEach((weight, id) => { if (!avoided.has(id)) out.push(...wishesOf([id], "like", weight)); });
  return out;
}
