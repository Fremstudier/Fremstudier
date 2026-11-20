"use client";

import { useEffect, useRef, useState } from "react";
import { FilmArt, sceneTone, type CityKey, type Visual } from "./FilmArt";
import { hush, speak, useVoice } from "@/lib/voice";

// A scene is one beat of the film. Every scene is built from facts the page
// already shows, so the film never claims anything the page does not.
export type Scene = { visual: Visual; amount?: number } & (
  | { kind: "title"; title: string; text?: string }
  | { kind: "text"; title: string; text: string }
  | { kind: "stat"; title: string; value: number; unit: string; text?: string; decimals?: number }
  | { kind: "list"; title: string; items: string[] }
);

const BEAT_MS = { title: 4200, text: 5200, stat: 4600, list: 5000 } as const;

// Each scene stays long enough to read at an unhurried pace, however long its words.
const READ_MS_PER_CHAR = 75;
const SETTLE_MS = 2200;

function sceneMs(s: Scene) {
  const words = [s.title, "text" in s ? s.text : "", "items" in s ? s.items.join(" ") : ""].join(" ");
  return Math.max(BEAT_MS[s.kind], SETTLE_MS + words.length * READ_MS_PER_CHAR);
}

const reduceMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// What the voice reads: the same words the scene shows, in reading order.
function narration(s: Scene) {
  if (s.kind === "stat") {
    const n = s.value.toLocaleString("nb-NO", { minimumFractionDigits: s.decimals ?? 0, maximumFractionDigits: s.decimals ?? 0 });
    return `${n} ${s.unit}. ${s.title}. ${s.text ?? ""}`;
  }
  if (s.kind === "list") return `${s.title}. ${s.items.join(", ")}.`;
  return `${s.title}. ${s.text ?? ""}`;
}

function Words({ text, className }: { text: string; className: string }) {
  return (
    <p className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i}>
          {i > 0 && " "}
          <span className="w" aria-hidden="true" style={{ ["--i" as string]: i }}>{w}</span>
        </span>
      ))}
    </p>
  );
}

function CountUp({ value, playing, decimals = 0 }: { value: number; playing: boolean; decimals?: number }) {
  const [n, setN] = useState(playing && !reduceMotion() ? 0 : value);
  useEffect(() => {
    if (!playing || reduceMotion()) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1400;
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(value * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value, playing]);
  return <>{n.toLocaleString("nb-NO", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}</>;
}

export function StudyFilm({ scenes, city, field, years, subject, label }: { scenes: Scene[]; city: CityKey; field?: string; years?: number; subject?: string; label: string }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [ended, setEnded] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const left = useRef({ index: -1, ms: 0 });
  const scene = scenes[index];

  const voice = useVoice();
  // A scene moves on when its time is up and, with sound on, its narration is done.
  const gate = useRef({ index: -1, up: false, spoke: false });
  const voiceOn = useRef(voice.on);
  const at = (i: number) => {
    if (gate.current.index !== i) gate.current = { index: i, up: false, spoke: false };
    return gate.current;
  };
  const moveOn = (i: number) => {
    const g = at(i);
    if (!g.up || (voiceOn.current && !g.spoke)) return;
    if (i < scenes.length - 1) setIndex(i + 1);
    else {
      setPlaying(false);
      setEnded(true);
    }
  };

  useEffect(() => {
    if (!playing) return;
    // A pause keeps the time left in this scene, so nobody loses their place.
    const ms = left.current.index === index ? left.current.ms : sceneMs(scene);
    const start = performance.now();
    timer.current = window.setTimeout(() => {
      at(index).up = true;
      moveOn(index);
    }, Math.max(0, ms));
    return () => {
      window.clearTimeout(timer.current);
      left.current = { index, ms: ms - (performance.now() - start) };
    };
  }, [playing, index, scene]); // eslint-disable-line react-hooks/exhaustive-deps

  // Narration starts over if the scene is paused and resumed; it never runs while paused.
  useEffect(() => {
    voiceOn.current = voice.on;
    if (!playing || !voice.on) return;
    speak(narration(scene), () => {
      at(index).spoke = true;
      moveOn(index);
    });
    return hush;
  }, [playing, voice.on, index, scene]); // eslint-disable-line react-hooks/exhaustive-deps

  // Turning sound off mid-sentence lets a scene that was only waiting for the voice move on.
  const toggleVoice = () => {
    const next = !voice.on;
    voice.setOn(next);
    voiceOn.current = next;
    if (!next && playing) moveOn(index);
  };

  const toggle = () => {
    setStarted(true);
    if (ended) {
      left.current = { index: -1, ms: 0 };
      gate.current = { index: -1, up: false, spoke: false };
      setIndex(0);
      setEnded(false);
      setPlaying(true);
      return;
    }
    setPlaying(!playing);
  };
  const jump = (i: number) => {
    setStarted(true);
    left.current = { index: -1, ms: 0 };
    gate.current = { index: -1, up: false, spoke: false };
    setIndex(i);
    setEnded(false);
    setPlaying(true);
  };

  const state = ended ? "Spill av igjen" : playing ? "Pause" : "Spill av";
  const tone = sceneTone(scene.visual, city, subject);

  return (
    <figure className="film" data-playing={playing} data-started={started} aria-label={label}>
      <div className={`film-stage kinetic drawn tone-${tone}`}>
        <div className="film-art-layer" key={`art-${index}`} style={{ ["--scene" as string]: `${sceneMs(scene)}ms` }}>
          <FilmArt visual={scene.visual} city={city} field={field} years={years} subject={subject} amount={scene.amount} />
        </div>

        <div className={`film-copy scene-${scene.kind}`} key={`copy-${index}`} aria-live="polite">
          <p className="film-step">{String(index + 1).padStart(2, "0")} / {String(scenes.length).padStart(2, "0")}</p>
          <span className="film-bar" aria-hidden="true" />
          {scene.kind === "stat" ? (
            <>
              <p className="film-stat"><CountUp value={scene.value} playing={playing} decimals={scene.decimals} /> <span className="film-unit">{scene.unit}</span></p>
              <Words text={scene.title} className="film-title small-title" />
              {scene.text && <p className="film-text">{scene.text}</p>}
            </>
          ) : scene.kind === "list" ? (
            <>
              <Words text={scene.title} className="film-title" />
              <ul className="film-list">
                {scene.items.map((it, i) => <li key={it} style={{ ["--i" as string]: i }}>{it}</li>)}
              </ul>
            </>
          ) : (
            <>
              <Words text={scene.title} className={scene.kind === "title" ? "film-title big-title" : "film-title"} />
              {scene.text && <p className="film-text">{scene.text}</p>}
            </>
          )}
        </div>

        {!started && (
          <button className="film-poster-play" type="button" onClick={toggle}>
            <span className="film-poster-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" /></svg>
            </span>
            Se filmen
          </button>
        )}
        {started && (
          <button className="film-play" type="button" onClick={toggle} aria-label={state}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {playing ? <path d="M8 5h3v14H8zM13 5h3v14h-3z" /> : <path d="M8 5l11 7-11 7z" />}
            </svg>
          </button>
        )}
        {voice.supported && (
          <button className="film-sound" type="button" aria-pressed={voice.on} onClick={toggleVoice}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 9h4l5-4v14l-5-4H4z" />
              {voice.on ? <path className="wave" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" /> : <path className="wave" d="M16.5 9.5l5 5M21.5 9.5l-5 5" />}
            </svg>
            {voice.on ? "Lyd på" : "Lyd av"}
          </button>
        )}
        <ol className="film-progress" aria-label="Scener">
          {scenes.map((s, i) => (
            <li key={`${s.title}-${i}`}>
              <button type="button" aria-label={`Scene ${i + 1}: ${s.title}`} aria-current={i === index ? "step" : undefined} onClick={() => jump(i)}>
                <span className={i < index ? "done" : i === index ? (started && !ended ? "run" : "now") : ""} style={{ ["--scene" as string]: `${sceneMs(s)}ms` }} />
              </button>
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="small muted">
        Animasjonsfilm laget av Frem ut fra fakta på siden. Film fra skolen kommer senere.
      </figcaption>
    </figure>
  );
}
