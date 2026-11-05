import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Playfair_Display } from "next/font/google";
import Link from "next/link";
import { Suspense } from "react";
import { Analytics } from "@/components/Analytics";
import { ArtDefs } from "@/components/ArtDefs";
import { SiteHeader, TabBar } from "@/components/SiteNav";
import { SpotLife } from "@/components/SpotLife";
import { SITE_URL } from "@/lib/site";
import "./globals.css";
import "./ui.css";
import "./film.css";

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

const DESCRIPTION = "Alle studier i Samordna opptak og utvalgte i USA. Se hvor du kommer inn, veien til yrket og hva Lånekassen dekker, alltid med kilde. Gratis for deg som elev.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Frem | Finn ut hva du kan bli",
  description: DESCRIPTION,
  openGraph: { title: "Frem | Finn ut hva du kan bli", description: DESCRIPTION, siteName: "Frem", locale: "nb_NO", type: "website" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FBF8F1",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="nb" className={`${hanken.variable} ${playfair.variable}`} data-scroll-behavior="smooth">
      <body>
        <ArtDefs />
        <Suspense fallback={null}><SpotLife /></Suspense>
        <a className="skip" href="#innhold">Hopp til innholdet</a>
        <div className="note">Pilot med ekte studier og kilder. Sjekk alltid skolens egen side før du søker.</div>
        <SiteHeader />
        <main id="innhold">{children}</main>
        <footer className="foot">
          <div className="wrap">
            <span>Frem. Finn ut hva du kan bli.</span>
            <ul>
              <li><Link href="/yrke">Yrker</Link></li>
              <li><Link href="/andre-veier">Andre veier</Link></li>
              <li><Link href="/for-skoler">For skoler</Link></li>
              <li><Link href="/forklart">Slik fungerer opptak</Link></li>
              <li><Link href="/radgiver">For rådgivere</Link></li>
              <li><Link href="/om">Om oss</Link></li>
              <li><Link href="/kontakt">Kontakt</Link></li>
              <li><Link href="/personvern">Personvern</Link></li>
              <li><Link href="/vilkar">Vilkår</Link></li>
            </ul>
          </div>
        </footer>
        <TabBar />
        <Analytics />
      </body>
    </html>
  );
}
