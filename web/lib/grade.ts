// The grades a visitor has typed. Held in memory only, so they follow the visitor
// between pages but are gone on reload: never stored, never in a URL, never sent.
import { useSyncExternalStore } from "react";

export type GradeState = { raw: string; extra: number; hasR1: boolean; onlyFits: boolean };

const EMPTY: GradeState = { raw: "", extra: 0, hasR1: false, onlyFits: false };
let state = EMPTY;
const listeners = new Set<() => void>();

export function setGrade(patch: Partial<GradeState>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => { listeners.delete(l); };
}

export const useGrade = () => useSyncExternalStore(subscribe, () => state, () => EMPTY);
