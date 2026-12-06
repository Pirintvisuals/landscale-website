import type { Metadata } from "next";

const desc = "Mennyiségkiírás a tervrajzokból, soronként összevetve a tervezői költségvetéssel: eltérések, hiányzó tételek, minden szám mellett a tervlap és a számítás. Ingyenes próba.";

export const metadata: Metadata = {
  title: "Tervolvasó: mennyiségek a tervből, költségvetés-ellenőrzés | Landscale",
  description: desc,
  alternates: {
    canonical: "https://www.landscale.agency/hu/tervolvaso",
    languages: {
      en: "https://www.landscale.agency/services/plan-reader",
      hu: "https://www.landscale.agency/hu/tervolvaso",
      "x-default": "https://www.landscale.agency/services/plan-reader",
    },
  },
  openGraph: {
    title: "Tervolvasó: mennyiségek a tervből, forrással | Landscale",
    description: desc,
    type: "website",
    url: "https://www.landscale.agency/hu/tervolvaso",
    siteName: "Landscale Agency",
    locale: "hu_HU",
    images: [{ url: "https://www.landscale.agency/og.png", width: 1200, height: 630, alt: "Landscale Agency" }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
