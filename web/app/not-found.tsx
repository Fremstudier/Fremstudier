import Link from "next/link";
import { Spot } from "@/components/Spots";

export const metadata = { title: "Siden finnes ikke | Frem" };

// A wrong turn still gets a way on: search right here, or one of the two usual starts.
export default function NotFound() {
  return (
    <div className="wrap page lost">
      <div className="lost-text">
        <h1 className="d1">Feil spor.</h1>
        <p className="sub">Siden finnes ikke, eller den har flyttet. Skriv hva du leter etter, så finner vi det.</p>
        <form className="search lost-search" role="search" action="/utforsk">
          <label htmlFor="lost-q" className="sr-only">Hva vil du studere eller bli?</label>
          <input className="search-input" id="lost-q" name="q" placeholder="Studium, yrke eller skole" autoComplete="off" />
          <button className="btn" type="submit">Søk</button>
        </form>
        <p className="lost-links">
          <Link href="/utforsk">Utforsk utdanninger</Link>
          <Link href="/usikker">Usikker på hva du vil?</Link>
          <Link href="/">Til forsiden</Link>
        </p>
      </div>
      <Spot name="signpost" />
    </div>
  );
}
