import type { Metadata } from "next";
import { GradeDemo } from "@/components/GradeDemo";
import { PROGRAMS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Sjekk karakterene dine | Frem",
  description: "Skriv inn snitt eller poeng og se hvilke studier i Norge og USA du oppfyller kravene til.",
};

const ids = [...PROGRAMS].sort((a, b) => a.name.localeCompare(b.name, "nb")).map((p) => p.id);

export default function KalkulatorPage() {
  return (
    <div className="wrap page">
      <header className="page-head">
        <h1 className="d2">Sjekk karakterene dine.</h1>
        <p className="sub">Snitt eller poeng, mot alle {PROGRAMS.length} studiene i piloten. Poenggrensene er fra 2025.</p>
      </header>
      <GradeDemo ids={ids} grouped />
    </div>
  );
}
