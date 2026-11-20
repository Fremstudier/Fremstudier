"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Stop } from "./world3d";
import type { WorldName } from "./worlds";
import { hush, speak, useVoice } from "@/lib/voice";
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
  const paused = useRef(false);
  const hold = useRef(false);
  const voice = useVoice();
  const control = useRef<ReturnType<typeof import("./world3d").startWorld> | null>(null);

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
        hold,
        still,
        small: window.matchMedia("(max-width: 760px)").matches,
        onStop: (s, done) => {
          setStop(s);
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

  // Each job is read aloud when the camera arrives; the flight waits until it is done.
  useEffect(() => {
    if (!stop || !voice.on) {
      hold.current = false;
      return;
    }
    hold.current = true;
    speak(`${stop.title}. ${stop.text}`, () => {
      hold.current = false;
    });
    return () => {
      hold.current = false;
      hush();
    };
  }, [stop, voice.on]);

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
      {stop && (
        <div className="tour-card" key={stop.slug}>
          <h2>{stop.title}</h2>
          <p>{stop.text}</p>
          <Link href={`/yrke/${stop.slug}`}>Se veien dit</Link>
        </div>
      )}
      <p className="sr-only" aria-live="polite">{stop ? `${stop.title}. ${stop.text}` : ""}</p>
      <div className="world-controls">
        {canFly && !flying && <button className="world-btn play" type="button" disabled={loading} onClick={fly}>{loading ? "Gjør klar turen …" : "En tur gjennom yrkene"}</button>}
        {voice.supported && (canFly || flying) && (
          <button className="world-btn sound" type="button" aria-pressed={voice.on} onClick={() => voice.setOn(!voice.on)}>
            {voice.on ? "Lyd på" : "Lyd av"}
          </button>
        )}
        {flying && <button className="world-btn" type="button" onClick={() => control.current?.leave()}>Avslutt turen</button>}
      </div>
    </>
  );
}
