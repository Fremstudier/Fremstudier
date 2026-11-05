import { ImageResponse } from "next/og";

export const alt = "Frem. Finn ut hva du kan bli.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The picture shown when someone shares a link to Frem.
export default function OpengraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 96, background: "#E8F6EE", color: "#14402F" }}>
      <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: 2 }}>FREM</div>
      <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.05, marginTop: 28 }}>Finn ut hva du kan bli.</div>
      <div style={{ fontSize: 34, marginTop: 28, color: "#1C7A4E" }}>Alle studier, veien til yrket, og hva Lånekassen dekker.</div>
    </div>,
    size,
  );
}
