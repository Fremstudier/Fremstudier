"use client";

import { useEffect, useRef, useState } from "react";
import { FilmArt, sceneTone, type CityKey, type Tone, type Visual } from "./FilmArt";

// A scene is one beat of the film. Every scene is built from facts the page
// already shows, so the film never claims anything the page does not.
export type Scene = { visual: Visual; amount?: number; tone?: Tone } & (
  | { kind: "title"; title: string; text?: string }
  | { kind: "text"; title: string; text: string }
  | { kind: "stat"; title: string; value: number; unit: string; text?: string; decimals?: number }
  | { kind: "list"; title: string; items: string[] }
);

// Short beats: a film should be over before attention runs out, about 20 to 30 seconds.
const BEAT_MS = { title: 2800, text: 3600, stat: 3400, list: 3800 } as const;

// Long enough to read at a normal pace, but never so long that a scene drags.
const READ_MS_PER_CHAR = 42;
const SETTLE_MS = 1500;
const MAX_MS = 6500;

// A film shows the gist. Long texts keep their first sentences; the page has the rest.
const FILM_CHARS = 120;
export function gist(text: string) {
  if (text.length <= FILM_CHARS) return text;
  // No lookbehind here: older iPhones (Safari before 16.4) cannot parse it.
  const parts = text.replace(/([.!?])\s+(?=[A-ZÆØÅ0-9])/g, "$1\u0000").split("\u0000");
  let out = parts[0];
  for (const p of parts.slice(1)) {
    if ((out + " " + p).length > FILM_CHARS) break;
    out += " " + p;
  }
  return out;
}

function sceneMs(s: Scene) {
  const words = [s.title, "text" in s && s.text ? gist(s.text) : "", "items" in s ? s.items.join(" ") : ""].join(" ");
  return Math.min(MAX_MS, Math.max(BEAT_MS[s.kind], SETTLE_MS + words.length * READ_MS_PER_CHAR));
}

const reduceMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

export function StudyFilm({ scenes, city, field, years, subject, label, caption = "Animasjonsfilm laget av Frem ut fra fakta på siden. Film fra skolen kommer senere." }: { scenes: Scene[]; city: CityKey; field?: string; years?: number; subject?: string; label: string; caption?: string }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [ended, setEnded] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const left = useRef({ index: -1, ms: 0 });
  const scene = scenes[index];

  useEffect(() => {
    if (!playing) return;
    // A pause keeps the time left in this scene, so nobody loses their place.
    const ms = left.current.index === index ? left.current.ms : sceneMs(scene);
    const start = performance.now();
    timer.current = window.setTimeout(() => {
      if (index < scenes.length - 1) setIndex(index + 1);
      else {
        setPlaying(false);
        setEnded(true);
      }
    }, ms);
    return () => {
      window.clearTimeout(timer.current);
      left.current = { index, ms: ms - (performance.now() - start) };
    };
  }, [playing, index, scenes.length, scene]);

  const toggle = () => {
    setStarted(true);
    if (ended) {
      left.current = { index: -1, ms: 0 };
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
    setIndex(i);
    setEnded(false);
    setPlaying(true);
  };

  const state = ended ? "Spill av igjen" : playing ? "Pause" : "Spill av";
  const tone = scene.tone ?? sceneTone(scene.visual, city, subject);

  return (
    <figure className="film" data-playing={playing} data-started={started} aria-label={label}>
      <div className={`film-stage kinetic drawn tone-${tone}`}>
        <div className="film-art-layer" key={`art-${index}`} style={{ ["--scene" as string]: `${sceneMs(scene)}ms` }}>
          <FilmArt visual={scene.visual} tone={tone} city={city} field={field} years={years} subject={subject} amount={scene.amount} />
        </div>

        <div className={`film-copy scene-${scene.kind}`} key={`copy-${index}`} aria-live="polite">
          <p className="film-step">{String(index + 1).padStart(2, "0")} / {String(scenes.length).padStart(2, "0")}</p>
          <span className="film-bar" aria-hidden="true" />
          {scene.kind === "stat" ? (
            <>
              <p className="film-stat"><CountUp value={scene.value} playing={playing} decimals={scene.decimals} /> <span className="film-unit">{scene.unit}</span></p>
              <Words text={scene.title} className="film-title small-title" />
              {scene.text && <p className="film-text">{gist(scene.text)}</p>}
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
              {scene.text && <p className="film-text">{gist(scene.text)}</p>}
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
      <figcaption className="small muted">{caption}</figcaption>
    </figure>
  );
}
