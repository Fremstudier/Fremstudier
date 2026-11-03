"use client";

import { useEffect, useRef, useState } from "react";

export type Scene = { title: string; text: string };

const SCENE_MS = 4200;

// A short animated presentation of a study, built from its own facts. It never
// plays by itself: the visitor presses play, and can pause or jump at any time.
export function StudyFilm({ scenes, art, label }: { scenes: Scene[]; art: string; label: string }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!playing) return;
    timer.current = window.setTimeout(() => {
      if (index < scenes.length - 1) setIndex(index + 1);
      else {
        setPlaying(false);
        setEnded(true);
      }
    }, SCENE_MS);
    return () => window.clearTimeout(timer.current);
  }, [playing, index, scenes.length]);

  const toggle = () => {
    if (ended) {
      setIndex(0);
      setEnded(false);
      setPlaying(true);
      return;
    }
    setPlaying(!playing);
  };
  const jump = (i: number) => {
    setIndex(i);
    setEnded(false);
  };

  const scene = scenes[index];
  const state = ended ? "Spill av igjen" : playing ? "Pause" : "Spill av";

  return (
    <figure className="film" data-playing={playing} aria-label={label}>
      <div className={`film-stage tone-${index % 3}`}>
        <div className="film-art" key={`art-${index}`} aria-hidden="true" dangerouslySetInnerHTML={{ __html: art }} />
        <div className="film-copy" key={`copy-${index}`} aria-live="polite">
          <p className="film-title">{scene.title}</p>
          <p className="film-text">{scene.text}</p>
        </div>
        <button className="film-play" type="button" onClick={toggle} aria-label={state}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {playing ? <path d="M8 5h3v14H8zM13 5h3v14h-3z" /> : <path d="M8 5l11 7-11 7z" />}
          </svg>
        </button>
        <ol className="film-progress" aria-label="Scener">
          {scenes.map((s, i) => (
            <li key={s.title}>
              <button
                type="button"
                aria-label={`Scene ${i + 1}: ${s.title}`}
                aria-current={i === index ? "step" : undefined}
                onClick={() => jump(i)}
              >
                <span className={i < index ? "done" : i === index ? (playing ? "run" : "now") : ""} style={{ animationDuration: `${SCENE_MS}ms` }} />
              </button>
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="small muted">Animert presentasjon laget av Frem. Film fra skolen kommer senere.</figcaption>
    </figure>
  );
}
