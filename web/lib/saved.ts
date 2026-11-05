// Saved studies live in this browser's localStorage only: no account, nothing
// sent to Frem. Every read and write tolerates storage being unavailable.
export type SavedStudy = { id: string; name: string; uniName: string };

const KEY = "frem:lagret";
const listeners = new Set<() => void>();

export function readSaved(): SavedStudy[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

let cache = "";
let cached: SavedStudy[] = [];
/** Stable snapshot for useSyncExternalStore. */
export function savedSnapshot(): SavedStudy[] {
  let raw = "[]";
  try { raw = localStorage.getItem(KEY) ?? "[]"; } catch {}
  if (raw !== cache) { cache = raw; cached = readSaved(); }
  return cached;
}

function write(list: SavedStudy[]) {
  try { localStorage.setItem(KEY, JSON.stringify(list)); } catch {}
  listeners.forEach((l) => l());
}

export const isSaved = (id: string) => savedSnapshot().some((s) => s.id === id);

export function toggleSaved(s: SavedStudy) {
  const list = readSaved();
  write(list.some((x) => x.id === s.id) ? list.filter((x) => x.id !== s.id) : [...list, s]);
}

export function removeSaved(id: string) {
  write(readSaved().filter((x) => x.id !== id));
}

export function subscribeSaved(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => { if (e.key === KEY) cb(); };
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(cb); window.removeEventListener("storage", onStorage); };
}
