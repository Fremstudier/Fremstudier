import type { Metadata } from "next";
import { SavedList } from "@/components/SavedList";
import { Spot } from "@/components/Spots";

export const metadata: Metadata = {
  title: "Lagrede studier | Frem",
  description: "Studiene du har lagret, side om side.",
};

export default function LagretPage() {
  return (
    <div className="wrap page">
      <header className="page-head">
        <h1 className="d2">Lagret.</h1>
        <p className="sub">Studiene du har lagret, side om side. Listen ligger bare på denne enheten, og ingen andre kan se den.</p>
        <Spot name="saved" />
      </header>
      <SavedList />
    </div>
  );
}
