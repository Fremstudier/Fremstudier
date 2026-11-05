"use client";

import { track } from "@/lib/track";

// Opens the visitor's own email program. Nothing goes through Frem, so we never
// see who writes or what they ask. Only that the button was used is counted.
export function ContactSchool({ email, school, study }: { email: string; school: string; study: string }) {
  const href = `mailto:${email}?subject=${encodeURIComponent(`Spørsmål om ${study}`)}`;
  return (
    <p className="contact-school">
      <a className="btn alt" href={href} onClick={() => track("Kontakt skole", { skole: school })}>Spør skolen</a>
      <span className="small muted">Åpner eposten din. Meldingen går rett til {school}, ikke via Frem.</span>
    </p>
  );
}
