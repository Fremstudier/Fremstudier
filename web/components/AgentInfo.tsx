import { APPROVED_AGENTS, SPORT_SOURCES as S } from "@/lib/sport";
import { Disclosure } from "./Disclosure";

// Agents: what they do, what to ask before paying, and only those Frem has checked.
export function AgentInfo() {
  return (
        <Disclosure title="Agenter" hint={APPROVED_AGENTS.length ? `${APPROVED_AGENTS.length} kontrollerte agenter` : "Vi kontrollerer agenter nå"}>
          <p>
            Mange, særlig idrettsutøvere, bruker en agent som hjelper med søknader, video, kontakt med trenere og papirarbeid. Det kan spare tid, men koster
            ofte penger. Frem viser bare agenter vi har kontrollert, sortert A–Å. Du tar kontakt selv, og Frem deler ingen
            opplysninger om deg.
          </p>
          {APPROVED_AGENTS.length ? (
            <ul className="study-list">
              {APPROVED_AGENTS.map((a) => (
                <li key={a.name} className="sport-hit">
                  <div className="sport-hit-top"><b>{a.name}</b><span className="muted">{a.based} · {a.sports}</span></div>
                  <p className="small">Pris: {a.price} · <a href={a.url} target="_blank" rel="noopener">Nettside</a></p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">Vi går gjennom agentene nå og legger dem ut når de er kontrollert.</p>
          )}
          <h2 className="d3 agent-q">Spør agenten før du betaler</h2>
          <ul className="plain-list">
            <li>Hva koster det, totalt, og hva er inkludert?</li>
            <li>Hva skjer hvis jeg ikke får stipend? Får jeg pengene tilbake?</li>
            <li>Kan jeg se kontrakten før jeg bestemmer meg, og hvor lang er den?</li>
            <li>Kan jeg snakke med utøvere dere har hjulpet i min idrett?</li>
          </ul>
          <p className="muted">
            Lover noen deg stipend før en trener har sett deg, er det et faresignal. Gratis veiledning får du hos <a href={S.educationUsa.url} target="_blank" rel="noopener">{S.educationUsa.label}</a>.
          </p>
        </Disclosure>
  );
}
