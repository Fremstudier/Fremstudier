// The answers to the inspiration questions. Held in memory so that opening a study
// and coming back keeps the list. Never stored, never sent, gone on reload.
import { useSyncExternalStore } from "react";
import type { Msg } from "./advisor";
import type { Wish } from "./match";

export type InspireState = {
  step: number;
  text: string;
  picks: Record<number, number[]>;
  others: Record<number, string>;
  more: string[];
  dropped: string[];
  banned: { key: string; label: string }[];
  boosts: Wish[];
  /** The conversation, which follow-ups have been asked, and which studies it has shown. */
  chat: Msg[];
  asked: string[];
  shown: string[];
  /** What was talked about last, so "kommer jeg inn?" has something to point at. */
  topic: string;
  /** Came from the quick test on the start page, so "try again" leads back there. */
  quick?: boolean;
  /** Whether this visitor has said yes to answers from the AI. Asked again on every visit. */
  ai?: "yes" | "no";
};

export const FRESH: InspireState = { step: -1, text: "", picks: {}, others: {}, more: [], dropped: [], banned: [], boosts: [], chat: [], asked: [], shown: [], topic: "", quick: false };

let state = FRESH;
const listeners = new Set<() => void>();

export function setInspire(patch: Partial<InspireState>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => { listeners.delete(l); };
};

export const getInspire = () => state;

export const useInspire = () => useSyncExternalStore(subscribe, () => state, () => FRESH);
