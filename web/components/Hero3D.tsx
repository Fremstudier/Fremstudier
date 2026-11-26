"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Stop } from "./world3d";
import type { WorldName } from "./worlds";
import "@/app/home.css";

// Loads the 3D world after the page, so the words and the search are there at once.
// Without WebGL the sky simply stays empty; nothing depends on it.
export function Hero3D({ world = "norge" }: { world?: WorldName }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [canFly, setCanFly] = useState(false);
  const [flying, setFlying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [stop, setStop] = useState<Stop | null>(null);
  const [place, setPlace] = useState({ i: 0, n: 0 });
  const [muted, setMuted] = useState(false);
  const paused = useRef(false);
  const control = useRef<ReturnType<typeof import("./world3d").startWorld> | null>(null);
  const voice = useRef<HTMLAudioElement | null>(null);
  // Tells the tour how long the voice at this stop is, and whether it is still speaking.
  const speech = useRef({ playing: false, length: 0 });

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    const probe = document.createElement("canvas").getContext("webgl2");
    if (!probe) return;
    let gone = false;
    void import("./world3d").then(({ startWorld }) => {
      if (gone) return;
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      control.current = startWorld({
        canvas,
        host,
        world,
        paused,
        speech,
        still,
        small: window.matchMedia("(max-width: 760px)").matches,
        onStop: (s, done, i = 0, n = 0) => {
          setStop(s);
          if (n) setPlace({ i, n });
          if (done) setFlying(false);
        },
        onReady: () => {
          setReady(true);
        },
      });
      if (!still) setCanFly(control.current.canFly);
    });
    return () => {
      gone = true;
      control.current?.stop();
      control.current = null;
    };
  }, [world]);

  // During the flight the words step aside, and Escape or scrolling ends it.
  useEffect(() => {
    const host = ref.current?.parentElement;
    const words = host?.querySelector<HTMLElement>(".hero-copy");
    if (!host || !words) return;
    host.toggleAttribute("data-flying", flying);
    words.inert = flying;
    if (!flying) return;
    const end = () => control.current?.leave();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") end();
      if (e.key === "ArrowRight") control.current?.next();
    };
    const onScroll = () => {
      if (window.scrollY > 60) end();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, [flying]);

  // A voice reads each profession aloud (clips in public/lyd/yrker/<slug>.mp3).
  // The tour only starts on a click, so the browser lets the sound play.
  // A missing clip just stays silent.
  useEffect(() => {
    const audio = (voice.current ??= new Audio());
    audio.pause();
    speech.current = { playing: false, length: 0 };
    if (!stop || muted) return;
    audio.src = `/lyd/yrker/${stop.slug}.mp3`;
    audio.currentTime = 0;
    audio.onloadedmetadata = () => { speech.current.length = Number.isFinite(audio.duration) ? audio.duration : 0; };
    audio.onended = audio.onerror = () => { speech.current.playing = false; };
    speech.current.playing = true;
    audio.play().catch(() => { speech.current.playing = false; });
  }, [stop, muted]);

  useEffect(() => () => voice.current?.pause(), []);

  const fly = async () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    paused.current = false;
    setLoading(true);
    await control.current?.play();
    setLoading(false);
    setFlying(true);
  };

  return (
    <>
      <canvas ref={ref} className="world" data-world={world} data-ready={ready} aria-hidden="true" />
      {flying && <div className="tour-shade" aria-hidden="true" />}
      {flying && place.n > 0 && (
        <ol className="tour-steps" aria-label="Yrkene på turen">
          {Array.from({ length: place.n }, (_, k) => (
            <li key={k} data-state={k < place.i ? "done" : k === place.i ? "now" : undefined}>
              <button type="button" aria-label={`Gå til yrke ${k + 1}`} aria-current={k === place.i ? "step" : undefined} onClick={() => control.current?.goTo(k)} />
            </li>
          ))}
        </ol>
      )}
      {stop && (
        <div className="tour-card" key={stop.slug}>
          <p className="tour-count">{place.i + 1} av {place.n}</p>
          <h2>{stop.title}</h2>
          <p>{stop.text}</p>
          <Link href={`/yrke/${stop.slug}`}>Se veien dit</Link>
        </div>
      )}
      <p className="sr-only" aria-live="polite">{stop ? `${stop.title}. ${stop.text}` : ""}</p>
      <div className="world-controls">
        {canFly && !flying && <button className="world-btn play" type="button" disabled={loading} onClick={fly}>{loading ? "Gjør klar …" : "Se ni av yrkene i arbeid"}</button>}
        {flying && place.i < place.n - 1 && <button className="world-btn" type="button" onClick={() => control.current?.next()}>Neste yrke</button>}
        {flying && <button className="world-btn" type="button" aria-pressed={!muted} onClick={() => setMuted((m) => !m)}>{muted ? "Slå på lyd" : "Slå av lyd"}</button>}
        {flying && <button className="world-btn" type="button" onClick={() => control.current?.leave()}>Avslutt turen</button>}
      </div>
    </>
  );
}
