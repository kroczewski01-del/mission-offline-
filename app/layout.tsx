import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://missionoffline.pl"),
  title: "Mission Offline | Warsztaty wakacyjne dla dzieci Warszawa",
  description: "Mission Offline to nowoczesne warsztaty wakacyjne dla dzieci 6–12 lat. Ruch, przygoda, współpraca i nauka angielskiego poprzez działanie. Lokalizacje: Wola, Bielany, Ursus.",
  keywords: ["warsztaty wakacyjne dla dzieci Warszawa", "aktywne wakacje dla dzieci Warszawa", "zajęcia wakacyjne Warszawa", "warsztaty dla dzieci Wola", "warsztaty dla dzieci Bielany", "warsztaty dla dzieci Ursus", "angielski dla dzieci Warszawa"],
  openGraph: {
    title: "Mission Offline — Bez ekranów. Pełni przygód.",
    description: "Wakacyjne misje dla dzieci 6–12 lat: ruch, współpraca, przygoda i angielski w praktyce.",
    type: "website",
    locale: "pl_PL",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pl" className="scroll-smooth"><body>{children}</body></html>;
}
