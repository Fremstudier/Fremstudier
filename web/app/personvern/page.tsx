import type { Metadata } from "next";
import { ANALYTICS_ON, POSTHOG_IN_EU, POSTHOG_ON } from "@/components/Analytics";
import { AI_ON } from "@/lib/ai";
import { CONTACT_EMAIL, CONTACT_PHONE, LEGAL_UPDATED, ORG_NAME, phoneLink } from "@/lib/org";

export const metadata: Metadata = { title: "Personvern | Frem", description: "Hva Frem lagrer, og hva vi lar være." };

export default function PrivacyPage() {
  return (
    <div className="wrap page narrow-page prose">
      <header className="page-head">
        <h1 className="d2">Personvern.</h1>
        <p className="sub">Kort sagt: du trenger ikke konto, og vi prøver ikke å finne ut hvem du er.</p>
      </header>

      <section className="guide-section" aria-labelledby="ikke">
        <h2 className="d3" id="ikke">Dette gjør vi ikke</h2>
        <ul className="plain-list">
          <li>Vi har ingen innlogging eller brukerkontoer.</li>
          <li>Vi bruker ikke Google Analytics, reklamesporing eller annen sporing av deg som person.</li>
          <li>Vi selger aldri personopplysninger.</li>
          <li>Vi legger aldri karakterer inn i lenker.</li>
        </ul>
      </section>

      <section className="guide-section" aria-labelledby="nettleser">
        <h2 className="d3" id="nettleser">Dette blir i nettleseren din</h2>
        <dl className="guide-list">
          <div><dt>Karakterer og poeng</dt><dd>Brukes bare i nettleseren din og sendes aldri til oss. Vanligvis forsvinner de når du laster siden på nytt. Krysser du av for «Husk karakterene på denne enheten», lagres de i nettleseren din til du tar bort krysset eller tømmer nettleserdataene.</dd></div>
          <div><dt>Det du skriver på «Usikker?»</dt><dd>{AI_ON ? "Blir i nettleseren din så lenge du ikke har sagt ja til at en KI skal svare. " : "Leses i nettleseren din og sendes aldri til oss. "}Det forsvinner når du laster siden på nytt.</dd></div>
          <div><dt>Startsiden</dt><dd>Når du har valgt eller hoppet over startsiden, husker nettleseren din at du har sett den, så den ikke kommer opp igjen. Svarene i den korte testen lagres ikke og sendes aldri til oss.</dd></div>
          <div><dt>Lagrede studier</dt><dd>Lagres i nettleseren din på denne enheten, så listen er der neste gang. Trykk «Fjern» for å slette dem, eller tøm nettleserdataene.</dd></div>
        </dl>
      </section>

      <section className="guide-section" aria-labelledby="tjener">
        <h2 className="d3" id="tjener">Dette sendes til oss</h2>
        <dl className="guide-list">
          <div><dt>Hvilke sider du åpner</dt><dd>Som på alle nettsider må nettleseren spørre serveren vår om siden. Da sendes vanlige tekniske opplysninger, som IP-adresse. Vi bruker dem ikke til å finne ut hvem du er. Siden ligger hos Vercel, som kan behandle disse opplysningene utenfor EU og EØS.</dd></div>
          {ANALYTICS_ON && <div><dt>Anonym telling</dt><dd>Vi teller besøk og hvor mange som bruker knapper som «Spør skolen» med Plausible, uten cookies og uten å lagre hvem du er. Tallene brukes bare samlet.</dd></div>}
          {POSTHOG_ON && <div><dt>Statistikk og feil</dt><dd>Vi bruker PostHog til å telle sidevisninger og noen få handlinger, som når noen lagrer et studie eller trykker «Spør skolen», og til å få beskjed når noe går galt på siden. Det skjer uten cookies og uten å lagre noe i nettleseren din, så vi kan ikke kjenne deg igjen fra ett besøk til det neste. Vi tar ikke opp skjermen din, og karakterer, navn og det du skriver blir aldri sendt med. {POSTHOG_IN_EU ? "Tallene lagres i EU." : "PostHog er et amerikansk selskap, og tallene kan bli behandlet utenfor EU og EØS."}</dd></div>}
          {AI_ON && <div><dt>Spørsmål til KI-en</dt><dd>Sier du ja til at en KI skal svare på «Usikker?», sendes spørsmålene dine og de siste meldingene i samtalen gjennom serveren vår til Anthropic i USA, som lager KI-en Claude. De brukes til å lage svaret. Vi lagrer dem ikke, og vi tar bort e-postadresser og telefonnumre før de sendes. Anthropic kan oppbevare dem en stund etter sine egne <a href="https://www.anthropic.com/legal/commercial-terms" target="_blank" rel="noopener">vilkår</a>. Du må være 15 år eller eldre, og du kan slå av KI-en når som helst. Ikke skriv private ting.</dd></div>}
          <div><dt>Søk og filtre</dt><dd>Søkeord og filtre står i lenken, så de kan deles og tilbakeknappen virker. Skriv derfor ikke personlige opplysninger i søkefeltet.</dd></div>
          <div><dt>Lagrede studier</dt><dd>For å sammenligne studier henter vi fakta om dem. Da sendes bare studiene, ingenting om deg.</dd></div>
          <div><dt>Samtaleark for rådgivere</dt><dd>Lenken inneholder bare studiene på listen. Ikke skriv elevens navn inn i noe på siden.</dd></div>
        </dl>
      </section>

      <section className="guide-section" aria-labelledby="ansvar">
        <h2 className="d3" id="ansvar">Hvem som er ansvarlig</h2>
        <p>{ORG_NAME ? `${ORG_NAME} er behandlingsansvarlig for Frem.` : "Frem er i pilotfase. Behandlingsansvarlig settes inn her før lansering."}{" "}
          {CONTACT_EMAIL ? <>Du når oss på <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>{CONTACT_PHONE ? <> eller <a href={phoneLink(CONTACT_PHONE)}>{CONTACT_PHONE}</a></> : null}.</> : null}</p>
        <p>Du kan klage til <a href="https://www.datatilsynet.no/" target="_blank" rel="noopener">Datatilsynet</a> hvis du mener personopplysninger behandles feil.</p>
      </section>

      <p className="small muted guide-foot">Sist oppdatert {LEGAL_UPDATED}.</p>
    </div>
  );
}
