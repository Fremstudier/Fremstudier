"use client";

import { useState } from "react";
import { LANEKASSEN as L, UNIVERSITIES, fmtNok, fmtUsd, type Country } from "@/lib/data";

const YEARS = [3, 4, 5];

const range = (xs: number[]) => [Math.min(...xs), Math.max(...xs)];
const [usdLow, usdHigh] = range(UNIVERSITIES.filter((u) => u.country === "USA").map((u) => u.tuition));
const [feeLow, feeHigh] = range(UNIVERSITIES.filter((u) => u.country === "Norge").map((u) => u.semesterFee ?? 0));

// Shows what Lånekassen covers and how much can become a grant, using the
// official rates for the current study year. Nothing is stored.
export function LoanCalc({ initialCountry = "Norge", initialYears = 3 }: { initialCountry?: Country; initialYears?: number }) {
  const [where, setWhere] = useState<Country>(initialCountry);
  const [years, setYears] = useState(initialYears);

  const perYearGrant = L.basicLoan * L.maxGrantShare;
  const total = L.basicLoan * years;
  const totalGrant = perYearGrant * years;

  return (
    <div className="loan">
      <div className="loan-controls">
        <div className="seg" role="group" aria-label="Hvor vil du studere?">
          {(["Norge", "USA"] as const).map((c) => (
            <button key={c} type="button" aria-pressed={where === c} onClick={() => setWhere(c)}>
              {c === "Norge" ? "I Norge" : "I USA"}
            </button>
          ))}
        </div>
        <div className="seg" role="group" aria-label="Hvor mange år?">
          {YEARS.map((y) => (
            <button key={y} type="button" aria-pressed={years === y} onClick={() => setYears(y)}>
              {y} år
            </button>
          ))}
        </div>
      </div>

      <div className="loan-figures" aria-live="polite">
        <div>
          <p className="loan-label">Basislån per år</p>
          <p className="loan-num">{fmtNok(L.basicLoan)}</p>
          <p className="loan-note">Omtrent {fmtNok(L.basicLoan / L.months)} i måneden, i {L.months} måneder.</p>
        </div>
        <div>
          <p className="loan-label">Kan bli stipend, per år</p>
          <p className="loan-num accent">inntil {fmtNok(perYearGrant)}</p>
          <p className="loan-note">Inntil {L.maxGrantShare * 100} % av basislånet, når du fullfører graden.</p>
        </div>
        <div>
          <p className="loan-label">Over {years} år</p>
          <p className="loan-num">{fmtNok(total)}</p>
          <p className="loan-note">Inntil {fmtNok(totalGrant)} kan bli stipend. Resten er lån du betaler tilbake.</p>
        </div>
      </div>

      <div className="loan-fees">
        <p className="loan-label">Skolepenger</p>
        {where === "Norge" ? (
          <p>
            Offentlige universiteter i Norge tar ikke skolepenger for norske studenter. Du betaler semesteravgift, i eksemplene våre {fmtNok(feeLow)} til {fmtNok(feeHigh)}.
          </p>
        ) : (
          <p>
            I eksemplene våre {fmtUsd(usdLow)} til {fmtUsd(usdHigh)} i året. Lånekassen kan gi lån og stipend til skolepenger i tillegg til basislånet, og beløpet avhenger av skolen. Ved universiteter på Lånekassens liste kan du få utvidet stipend når skolepengene er over {fmtNok(L.extendedGrantThreshold)} ({L.year}).
          </p>
        )}
      </div>

      <p className="loan-terms">
        Stipendet forutsetter at du ikke bor hjemme, består det du har fått lån for, og holder deg under inntekts- og formuesgrensene. Tar du bare ett år eller enkeltemner, kan inntil {L.oneYearGrantShare * 100} % bli stipend.
      </p>
      <p className="small muted">
        Satser for {L.year} fra Lånekassen (<a href={L.sources.basicLoan} target="_blank" rel="noopener">basislån</a>,{" "}
        <a href={L.sources.grant} target="_blank" rel="noopener">omgjøring til stipend</a>,{" "}
        <a href={L.sources.abroad} target="_blank" rel="noopener">utvidet stipend</a>), kontrollert {L.checked}. Skolepenger og semesteravgift er eksempeldata.
      </p>
    </div>
  );
}
