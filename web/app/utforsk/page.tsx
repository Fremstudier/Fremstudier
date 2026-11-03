import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Explore } from "@/components/Explore";

export const metadata: Metadata = {
  title: "Utforsk studier i Norge og USA | Frem",
  description: "Søk og filtrer studier i Norge og USA. Sortert A–Å, alltid med kilde.",
};

export default function UtforskPage() {
  return (
    <div className="wrap page">
      <header className="page-head">
        <h1 className="d2">Utforsk studier.</h1>
        <p className="sub">I Norge og i USA. Vet du ikke hva du vil? <Link href="/inspirasjon">Bli inspirert</Link>.</p>
      </header>
      <Suspense fallback={<p className="muted">Laster studier …</p>}>
        <Explore />
      </Suspense>
    </div>
  );
}
