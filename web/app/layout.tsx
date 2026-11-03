import type { Metadata } from "next";
import { Hanken_Grotesk, Playfair_Display } from "next/font/google";
import Link from "next/link";
import { SiteHeader, TabBar } from "@/components/SiteNav";
import "./globals.css";
import "./ui.css";

// One typeface for everything: a thin, sharp neo-grotesk in the spirit of
// Apple's pages. Self-hosted at build time by next/font, so visitors never hit Google.
const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
});

// Headings: a high-contrast serif with character, chosen by the user.
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Frem | Finn studiet og se om karakterene rekker",
  description:
    "Frem viser studier og universiteter i utlandet med krav, frister og kostnader, alltid med kilde. Gratis for deg som elev.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="nb" className={`${hanken.variable} ${playfair.variable}`} data-scroll-behavior="smooth">
      <body>
        <div className="note">Pilot med ekte studier og kilder. Sjekk alltid skolens egen side før du søker.</div>
        <SiteHeader />
        <main>{children}</main>
        <footer className="foot">
          <div className="wrap">
            <span>Frem. Finn ut hva du kan bli.</span>
            <ul>
              <li><Link href="/om">Om oss</Link></li>
              <li><Link href="/kontakt">Kontakt</Link></li>
              <li><Link href="/personvern">Personvern</Link></li>
              <li><Link href="/vilkar">Vilkår</Link></li>
            </ul>
          </div>
        </footer>
        <TabBar />
      </body>
    </html>
  );
}
