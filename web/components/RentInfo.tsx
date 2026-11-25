import { LANEKASSEN } from "@/lib/data";
import { RENT_SOURCE, RENT_YEAR, STUDENT_HOUSING, fmtRent, type Rent } from "@/lib/rent";

// What a small flat costs in the school's towns, and what the figure does not cover.
export function RentInfo({ school, rents, missing }: { school: string; rents: Rent[]; missing: string[] }) {
  const housing = STUDENT_HOUSING[school];
  const loan = Math.round(LANEKASSEN.basicLoan / LANEKASSEN.months);
  return (
    <>
      <p>Beregnet leie per måned for en ettroms på 20 m² i {RENT_YEAR}, uten strøm, oppvarming og møbler. Et rom i kollektiv kan koste mindre.</p>
      <dl className="mini-facts">
        {rents.map((r) => <div key={r.place}><dt>{r.place}</dt><dd>{fmtRent(r)}{r.like ? "*" : ""}</dd></div>)}
      </dl>
      <p className="muted">Til sammenligning er basislånet fra Lånekassen omtrent {loan.toLocaleString("nb-NO")} kr i måneden i {LANEKASSEN.months} måneder.</p>
      <p className="muted">
        Studentbolig er et alternativ.{" "}
        {housing ? <>Se priser og søk hos <a href={housing.url} target="_blank" rel="noopener">{housing.label}</a>.</> : "Spør skolen om du kan søke."}
      </p>
      {rents.some((r) => r.like) && <p className="small muted">* SSB har ikke egne tall for stedet. Prisen gjelder steder med omtrent samme innbyggertall, og kan være høyere eller lavere her.</p>}
      {missing.length > 0 && <p className="small muted">Ingen sikre tall for {missing.join(", ")}.</p>}
      <p className="small muted">Kilde: <a href={RENT_SOURCE.url} target="_blank" rel="noopener">{RENT_SOURCE.label}</a>. Er det flere priser for et sted, gjelder de ulike bydeler eller områder.</p>
    </>
  );
}
