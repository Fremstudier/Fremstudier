import Link from "next/link";

export const metadata = { title: "Siden finnes ikke | Frem" };

export default function NotFound() {
  return (
    <div className="wrap" style={{ paddingBlock: "96px 140px", display: "flex", flexDirection: "column", gap: 24 }}>
      <h1 className="d1">Feil spor.</h1>
      <p className="sub">Siden du leter etter finnes ikke ennå, eller har flyttet. Prøv å søke etter studiet i stedet.</p>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <Link className="btn" href="/utforsk">Utforsk studier</Link>
        <Link className="btn alt" href="/">Til forsiden</Link>
      </div>
    </div>
  );
}
