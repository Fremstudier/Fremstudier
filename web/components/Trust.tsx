import Link from "next/link";
import { NO_CHECKED } from "@/lib/data";

// Where the numbers come from, how often they change and who pays for Frem.
// Shown on the front page so nobody has to hunt for it.
export function Trust({ headingId }: { headingId: string }) {
  return (
    <div className="trust">
      <h2 className="d2" id={headingId}>Hvor tallene kommer fra.</h2>
      <p className="sub phone-only">Samordna opptak, DBH og Lånekassen. Hver side viser kilden sin. Frem er gratis og uten reklame.</p>
      <dl className="trust-list wide-only">
        <div>
          <dt>Kilder</dt>
          <dd>Studier, krav og poenggrenser kommer fra Samordna opptak. Fullføring og frafall fra DBH, lån og stipend fra Lånekassen. Hver side viser kilden sin.</dd>
        </div>
        <div>
          <dt>Oppdatering</dt>
          <dd>Vi henter nye tall én gang i året, etter at Samordna opptak har publisert poenggrensene fra hovedopptaket i juli. Sist kontrollert {NO_CHECKED}.</dd>
        </div>
        <div>
          <dt>Penger</dt>
          <dd>Frem er gratis for elever og har ingen reklame. Planen er at skoler kan betale for merkede plasser, men betalt synlighet er alltid merket og endrer aldri rekkefølgen. I dag finnes ingen betalte plasser.</dd>
        </div>
      </dl>
      <Link className="fields-more" href="/om#kilder">Alle kildene og reglene våre</Link>
    </div>
  );
}
