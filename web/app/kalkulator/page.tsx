import { redirect } from "next/navigation";

// The grade check now lives as a filter in Utforsk.
export default function KalkulatorPage() {
  redirect("/utforsk");
}
