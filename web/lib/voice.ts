"use client";

import { useEffect, useSyncExternalStore } from "react";

// Narration with the browser's own voice. It reads only text already on the page,
// so nothing about the visitor leaves the device. Sound is always opt-in, and the
// choice lives in memory only, shared by every film and the tour on the page.

let on = false;
let voice: SpeechSynthesisVoice | null = null;
let ready = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

// A Norwegian voice if the device has one: on-device voices first, Bokmål before Nynorsk.
function pick() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const all = window.speechSynthesis.getVoices();
  const norwegian = all.filter((v) => /^(nb|no|nn)\b/i.test(v.lang));
  const score = (v: SpeechSynthesisVoice) =>
    (v.localService ? 4 : 0) + (/^(nb|no)/i.test(v.lang) ? 2 : 0) + (/nora|pernille|iselin|finn|henrik|jon/i.test(v.name) ? 1 : 0);
  voice = norwegian.sort((a, b) => score(b) - score(a))[0] ?? null;
  ready = true;
  if (!voice && on) on = false;
  emit();
}

let started = false;
function start() {
  if (started || typeof window === "undefined" || !("speechSynthesis" in window)) return;
  started = true;
  pick();
  window.speechSynthesis.addEventListener("voiceschanged", pick);
}

/** Whether this device can narrate in Norwegian, and whether the visitor turned it on. */
export function useVoice() {
  useEffect(start, []);
  const supported = useSyncExternalStore(subscribe, () => ready && !!voice, () => false);
  const enabled = useSyncExternalStore(subscribe, () => on, () => false);
  return { supported, on: enabled, setOn: setVoiceOn };
}

export function setVoiceOn(next: boolean) {
  on = next && !!voice;
  if (!on) hush();
  emit();
}

// Kept in module scope: some browsers drop the end event if the utterance is collected.
let current: SpeechSynthesisUtterance | null = null;

/** Reads the text aloud and calls onEnd when it is finished, or at once if sound is off. */
export function speak(text: string, onEnd: () => void) {
  if (!on || !voice) return onEnd();
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/\s·\s/g, ", ").replace(/\s+/g, " ").trim());
  u.voice = voice;
  u.lang = voice.lang;
  u.rate = 0.97;
  let done = false;
  const finish = () => {
    if (done || current !== u) return;
    done = true;
    current = null;
    onEnd();
  };
  u.onend = finish;
  u.onerror = finish;
  current = u;
  window.speechSynthesis.speak(u);
}

export function hush() {
  current = null;
  if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
}
