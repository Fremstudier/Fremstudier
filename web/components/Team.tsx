import Image from "next/image";
import Link from "next/link";

// The two people behind Frem. Photo: their own, used with their permission.
export const FOUNDERS = [
  {
    name: "Ben Bjørnestad",
    age: 18,
    text: "Går VG3 på NTG med samfunnsøkonomi og markedsføring. Konkurransesvømmer i Bærum Svømmeklubb, og en av 20 videregåendeelever som er tatt opp i lederprogrammet Young Ambassadors 2026/2027, blant flere hundre søkere.",
  },
  {
    name: "Aksel Holden",
    age: 18,
    text: "Går VG3 på Dønski videregående skole. Har svømt på høyt nasjonalt og internasjonalt nivå og representert Norge i internasjonale mesterskap. Jobber også som speaker og svømmeinstruktør.",
  },
];

/** Photo and short bios. `more` adds a link to the about page. */
export function Team({ headingId, more = false }: { headingId: string; more?: boolean }) {
  return (
    <div className="team">
      <figure className="team-photo">
        <Image src="/team/ben-og-aksel.jpg" width={690} height={1110} alt="Ben Bjørnestad og Aksel Holden" sizes="(max-width: 760px) 70vw, 360px" />
        <figcaption className="small muted">Ben og Aksel</figcaption>
      </figure>
      <div className="team-text">
        <h2 className="d2" id={headingId}>Laget av to elever.</h2>
        <p className="sub">Vi går selv i VG3 og står foran det samme valget som deg. Derfor samler vi alt du trenger for å velge studie på ett sted.</p>
        <dl className={more ? "team-people wide-only" : "team-people"}>
          {FOUNDERS.map((f) => (
            <div key={f.name}>
              <dt>{f.name}, {f.age}</dt>
              <dd>{f.text}</dd>
            </div>
          ))}
        </dl>
        {more && <Link className="fields-more" href="/om">Mer om Frem, kildene og hvordan vi finansieres</Link>}
      </div>
    </div>
  );
}
