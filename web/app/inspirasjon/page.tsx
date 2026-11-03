import type { Metadata } from "next";
import { Quiz } from "@/components/Quiz";

export const metadata: Metadata = {
  title: "Vet du ikke hva du vil studere? | Frem",
  description: "Fire raske spørsmål som viser deg fagområder og studier du kan se nærmere på.",
};

export default function InspirasjonPage() {
  return (
    <div className="wrap page narrow-page">
      <header className="page-head">
        <h1 className="d2">Vet du ikke hva du vil?</h1>
        <p className="sub">Helt vanlig. Svar på fire spørsmål, så viser vi deg hvor du kan begynne å lete. Ingenting lagres.</p>
      </header>
      <Quiz />
    </div>
  );
}
