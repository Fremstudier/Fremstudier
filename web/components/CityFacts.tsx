import type { City } from "@/lib/data";

export function CityFacts({ city }: { city: City }) {
  return (
    <>
      <p className="city-pop">
        <b>{city.population.toLocaleString("nb-NO")}</b> innbyggere ({city.popYear}){city.popNote ? `, ${city.popNote}` : ""}.
      </p>
      <p>{city.where}</p>
      <ul className="plain-list">
        {city.facts.map((f) => <li key={f}>{f}</li>)}
      </ul>
      <p className="small muted">Kilde: <a href={city.source.url} target="_blank" rel="noopener">{city.source.label}</a>.</p>
    </>
  );
}
