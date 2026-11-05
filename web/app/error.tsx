"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="wrap" style={{ paddingBlock: "96px 140px", display: "flex", flexDirection: "column", gap: 24 }}>
      <h1 className="d1">Her gikk noe galt.</h1>
      <p className="sub">Det er vår feil, ikke din. Prøv igjen, eller gå tilbake til forsiden.</p>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <button className="btn" type="button" onClick={reset}>Prøv igjen</button>
        <Link className="btn alt" href="/">Til forsiden</Link>
      </div>
    </div>
  );
}
