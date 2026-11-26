"use client";

import Link from "next/link";
import posthog from "posthog-js";
import { useSyncExternalStore } from "react";
import { isSaved, savedSnapshot, subscribeSaved, toggleSaved, type SavedStudy } from "@/lib/saved";

// Save a study to your list (kept in this browser only) and put its deadline
// in your own calendar as an .ics file. Analytics records only the public study id.
export function SaveButtons({ study, deadline, deadlineLabel }: { study: SavedStudy; deadline: string | null; deadlineLabel: string }) {
  const saved = useSyncExternalStore(subscribeSaved, () => isSaved(study.id), () => false);
  const count = useSyncExternalStore(subscribeSaved, () => savedSnapshot().length, () => 0);

  const addToCalendar = () => {
    if (!deadline) return;
    posthog.capture("application_deadline_added", { study_id: study.id });
    const d = deadline.replace(/-/g, "");
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Frem//NO", "BEGIN:VEVENT",
      `UID:${study.id}-${d}@frem`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
      `DTSTART;VALUE=DATE:${d}`, `SUMMARY:${deadlineLabel}`,
      "DESCRIPTION:Sjekk datoen hos skolen eller Samordna opptak før du søker.",
      "BEGIN:VALARM", "TRIGGER:-P7D", "ACTION:DISPLAY", `DESCRIPTION:${deadlineLabel} om en uke`, "END:VALARM",
      "END:VEVENT", "END:VCALENDAR",
    ].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = "frem-frist.ics";
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="save-row">
      <button type="button" className={saved ? "btn" : "btn alt"} aria-pressed={saved} onClick={() => {
        posthog.capture(saved ? "study_unsaved" : "study_saved", { study_id: study.id });
        toggleSaved(study);
      }}>
        <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill={saved ? "currentColor" : "none"} /></svg>
        {saved ? "Lagret" : "Lagre"}
      </button>
      {deadline && (
        <button type="button" className="btn alt" onClick={addToCalendar}>
          <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 6h14v14H5zM5 10h14M9 3v4M15 3v4" /></svg>
          Frist i kalenderen
        </button>
      )}
      {/* Saving is the way into comparing, so say so right where it happens. */}
      <p className="save-next" aria-live="polite">
        {saved && (count > 1
          ? <Link href="/lagret">Sammenlign de {count} du har lagret</Link>
          : <span className="muted">Lagre ett studium til, så kan du sammenligne dem side om side.</span>)}
      </p>
    </div>
  );
}
