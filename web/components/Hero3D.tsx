"use client";

import { useEffect, useRef, useState } from "react";
import type { WorldName } from "./worlds";
import "@/app/home.css";

// The short film that explains what Frem is and why it helps (public/video).
// Phones get the tall cut; wide screens get the wide one, so full screen fills the screen.
const FILMS = {
  tall: { src: "/video/frem-film.mp4", poster: "/video/frem-film.jpg", length: "32 sek" },
  wide: { src: "/video/frem-film-bred.mp4", poster: "/video/frem-film-bred.jpg", length: "44 sek" },
};
const WIDE = "(min-aspect-ratio: 4/3) and (min-width: 900px)";

// Loads the 3D world after the page, so the words and the search are there at once.
// Without WebGL the sky simply stays empty; nothing depends on it.
// With `film`, a button over the world opens the explainer film.
export function Hero3D({ world = "norge", film = false }: { world?: WorldName; film?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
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
      control.current = startWorld({
        canvas,
        host,
        world,
        still: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        small: window.matchMedia("(max-width: 760px)").matches,
        onReady: () => setReady(true),
      });
    });
    return () => {
      gone = true;
      control.current?.stop();
      control.current = null;
    };
  }, [world]);

  return (
    <>
      <canvas ref={ref} className="world" data-world={world} data-ready={ready} aria-hidden="true" />
      {film && <FilmButton />}
    </>
  );
}

function FilmButton() {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState(false);
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(WIDE);
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  const film = wide ? FILMS.wide : FILMS.tall;

  const show = () => {
    setOpen(true);
    dialog.current?.showModal();
    // The click lets the browser play with sound.
    requestAnimationFrame(() => {
      const v = video.current;
      if (!v) return;
      v.currentTime = 0;
      v.play().catch(() => undefined);
    });
  };
  // Stop the film the moment it is closed, so no sound plays on behind the page.
  // The close event can come late, so the cross, a click outside and Escape stop it themselves.
  const stop = () => { video.current?.pause(); setOpen(false); };
  const close = () => { stop(); dialog.current?.close(); };
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const onClose = () => { video.current?.pause(); setOpen(false); };
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  return (
    <>
      <div className="world-controls">
        <button className="world-btn play" type="button" onClick={show}>
          <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none" /></svg>
          <span className="wide-only">Se hva Frem kan hjelpe deg med</span>
          <span className="phone-only">Se filmen</span>
          <span className="film-len">{film.length}</span>
        </button>
      </div>
      <dialog
        ref={dialog}
        className="film-dialog"
        aria-label="Film: Hva er Frem?"
        onCancel={stop}
        onClick={(e) => { if (e.target === dialog.current) close(); }}
      >
        <div className={wide ? "film-frame wide" : "film-frame"}>
          {open && (
            <video ref={video} src={film.src} poster={film.poster} controls autoPlay playsInline preload="auto">
              Nettleseren din kan ikke spille av filmen.
            </video>
          )}
          <button className="film-close" type="button" onClick={close} aria-label="Lukk filmen">
            <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
      </dialog>
    </>
  );
}
