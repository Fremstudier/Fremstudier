import type { Metadata } from "next";
import { CONTACT_EMAIL, CONTACT_PHONE, ORG_NAME, phoneLink } from "@/lib/org";

export const metadata: Metadata = { title: "Kontakt | Frem", description: "Hvem du kan spørre om studier, opptak og lån." };

const HELP: [string, string, string, string][] = [
  ["Hva skal jeg velge?", "Rådgiveren på skolen din kjenner deg best. Du kan også snakke med en karriereveileder gratis.", "Karriereveiledning.no", "https://karriereveiledning.no/"],
  ["Spørsmål om søknad og opptak", "Samordna opptak svarer på alt om søknad, poeng og dokumentasjon.", "Samordna opptak", "https://www.samordnaopptak.no/"],
  ["Spørsmål om lån og stipend", "Lånekassen svarer på hva akkurat du har rett til.", "Lånekassen", "https://lanekassen.no/"],
  ["Spørsmål om et studium", "Skolen vet mest. Hver skoleside hos oss har kontaktinformasjonen til opptakskontoret.", "Se skolene", "/universitet"],
];

export default function ContactPage() {
  return (
    <div className="wrap page narrow-page prose">
      <header className="page-head">
        <h1 className="d2">Kontakt.</h1>
        <p className="sub">Her finner du den som kan svare best.</p>
      </header>
      <dl className="guide-list">
        {HELP.map(([q, a, label, url]) => (
          <div key={q}>
            <dt>{q}</dt>
            <dd>{a} <a href={url} {...(url.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>{label}</a></dd>
          </div>
        ))}
        <div>
          <dt>Fant du en feil hos oss?</dt>
          <dd>{CONTACT_EMAIL ? <>Skriv til {ORG_NAME} på <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>{CONTACT_PHONE ? <> eller ring <a href={phoneLink(CONTACT_PHONE)}>{CONTACT_PHONE}</a></> : null}. Ikke send karakterer eller andre personlige opplysninger.</> : "Frem er i pilotfase, og kontaktadressen vår kommer før lansering."}</dd>
        </div>
      </dl>
    </div>
  );
}
