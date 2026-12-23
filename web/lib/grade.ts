// The grades a visitor has typed. Held in memory, so they follow the visitor
// between pages. Only if the visitor ticks "Husk på denne enheten" are they also
// kept in this browser's localStorage. Never in a URL, never sent to Frem.
import { useSyncExternalStore } from "react";

export type GradeState = { raw: string; extra: number; hasR1: boolean; onlyFits: boolean; remember: boolean };

const KEY = "frem:karakterer";
const EMPTY: GradeState = { raw: "", extra: 0, hasR1: false, onlyFits: false, remember: false };
let state = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

// Picks up grades the visitor chose to remember, once, on the first read in the browser.
function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (v && typeof v.raw === "string") {
      state = { ...state, raw: v.raw, extra: Number(v.extra) || 0, hasR1: !!v.hasR1, remember: true };
    }
  } catch {}
}

function persist() {
  try {
    if (state.remember) localStorage.setItem(KEY, JSON.stringify({ raw: state.raw, extra: state.extra, hasR1: state.hasR1 }));
    else localStorage.removeItem(KEY);
  } catch {}
}

export function setGrade(patch: Partial<GradeState>) {
  load();
  state = { ...state, ...patch };
  persist();
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => { listeners.delete(l); };
}

function snapshot() {
  if (!loaded) { load(); queueMicrotask(() => listeners.forEach((l) => l())); }
  return state;
}

export const getGrade = () => { load(); return state; };

export const useGrade = () => useSyncExternalStore(subscribe, snapshot, () => EMPTY);
