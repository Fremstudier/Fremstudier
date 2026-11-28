import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Explore } from "@/components/Explore";
import { ACTIVE_FIELDS, ACTIVE_THEMES, EDU_CATS } from "@/lib/catalog";
import { Spot } from "@/components/Spots";
import { ExploreHead } from "@/components/ExploreHead";

export const metadata: Metadata = {
  title: "Utforsk studier | Frem",
  description: "Alle studier i Samordna opptak. Søk, filtrer og se hvor du kommer inn.",
};

export default function UtforskPage() {
  return (
    <div className="wrap page">
      <Suspense fallback={null}>
      <ExploreHead>
      <header className="page-head">
        <h1 className="d2">Hva vil du utdanne deg til?</h1>
        <p className="sub">Velg en utdanning, så ser du hvor du kan ta den og hva karakterene rekker til. Eller se <Link href="/universitet">skolene</Link>, <Link href="/yrke">yrkene</Link>, <Link href="/topp">de mest ettertraktede</Link>, eller <Link href="/usikker">få forslag</Link> hvis du ikke vet hva du vil.</p>
        <Spot name="signpost" />
      </header>
      </ExploreHead>
      </Suspense>
      <Suspense fallback={<p className="muted">Laster studier …</p>}>
        <Explore fields={ACTIVE_FIELDS} themes={ACTIVE_THEMES} cats={EDU_CATS} />
      </Suspense>
    </div>
  );
}
