import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kiírás- és költségvetés-ellenőrzés kivitelezőknek | Landscale",
  description: "Ajánlatkérés, tételjegyzék és tervrajz átnézése árazás előtt: hibák, hiányzó tételek, ellentmondások és kérdéslevél, minden szám mellett a forrással. Ingyenes próba a saját anyagodon.",
  alternates: {
    canonical: "https://www.landscale.agency/hu/kiiras-ellenorzes",
    languages: {
      en: "https://www.landscale.agency/services/tender-review",
      hu: "https://www.landscale.agency/hu/kiiras-ellenorzes",
      "x-default": "https://www.landscale.agency/services/tender-review",
    },
  },
  openGraph: {
    title: "Kiírás- és költségvetés-ellenőrzés kivitelezőknek | Landscale",
    description: "Ajánlatkérés, tételjegyzék és tervrajz átnézése árazás előtt: hibák, hiányzó tételek, ellentmondások és kérdéslevél, minden szám mellett a forrással. Ingyenes próba a saját anyagodon.",
    type: "website",
    url: "https://www.landscale.agency/hu/kiiras-ellenorzes",
    siteName: "Landscale Agency",
    locale: "hu_HU",
    images: [{ url: "https://www.landscale.agency/og.png", width: 1200, height: 630, alt: "Landscale Agency" }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
