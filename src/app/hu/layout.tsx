import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kiírás-ellenőrzés és ajánlat-előkészítés kivitelezőknek | Landscale",
  description:
    "Ajánlatkérés, tételjegyzék és tervrajz átnézése árazás előtt: hibák, hiányzó tételek, ellentmondások és kérdéslevél, forrással. Ingyenes próba a saját anyagodon.",
  keywords:
    "AI árajánló, automatikus árajánlat rendszer, AI recepciós, tervolvasó, mennyiségkimutatás AI, költségvetés ellenőrzés, ajánlat-előkészítés, közbeszerzés ajánlat, építőipar weboldal, webdesign Magyarország",
  alternates: {
    canonical: "https://www.landscale.agency/hu",
    languages: {
      "hu": "https://www.landscale.agency/hu",
      "en": "https://www.landscale.agency",
      "x-default": "https://www.landscale.agency",
    },
  },
  openGraph: {
    title: "Kiírás-ellenőrzés és ajánlat-előkészítés kivitelezőknek | Landscale",
    description:
      "Gyorsabb és biztosabb ajánlatadás: a kiírás hibái, hiányzó tételei és ellentmondásai még beárazás előtt, forrással. Ingyenes próba a saját anyagodon.",
    type: "website",
    url: "https://www.landscale.agency/hu",
    siteName: "Landscale Agency",
    locale: "hu_HU",
    images: [{ url: "https://www.landscale.agency/og.png", width: 1200, height: 630, alt: "Landscale Agency" }],
  },
};

export default function HuLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
