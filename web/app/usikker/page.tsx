import type { Metadata } from "next";
import Link from "next/link";
import { Quiz } from "@/components/Quiz";
import { Spot } from "@/components/Spots";

export const metadata: Metadata = {
  title: "Vet du ikke hva du vil studere? | Frem",
  description: "Fortell med egne ord hva du liker, så finner vi studier du kan se nærmere på.",
};

export default function UsikkerPage() {
  return (
    <div className="wrap page narrow-page">
      <header className="page-head">
        <h1 className="d2">Vet du ikke hva du vil?</h1>
        <p className="sub">Helt vanlig. Fortell hva du liker eller spør om et studium, så leter vi gjennom alle studiene for deg.</p>
        <Spot name="clouds" />
      </header>
      <Quiz />
      <p className="talk-hint">Vil du snakke med en veileder også? <Link href="/hjelp">Se flere som kan hjelpe</Link></p>
    </div>
  );
}
