import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI eszközök építőipari és szakipari cégeknek | Landscale",
  description:
    "Ajánlat-előkészítő és Tervolvasó kivitelezőknek, AI árajánló asszisztens szakiknak, AI recepciós és árajánlat-készítő szervizeknek. A te munkádra szabva.",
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
    title: "AI eszközök építőipari és szakipari cégeknek | Landscale",
    description:
      "Ajánlat-előkészítő és Tervolvasó kivitelezőknek, AI árajánló asszisztens, AI recepciós és árajánlat-készítő szervizeknek. A te munkádra szabva.",
    type: "website",
    url: "https://www.landscale.agency/hu",
    siteName: "Landscale Agency",
    locale: "hu_HU",
    images: [{ url: "https://www.landscale.agency/og.png", width: 1200, height: 630, alt: "Landscale Agency" }],
  },
};

export default function HuLayout({ children }: { children: React.ReactNode }) {
  // The root <html> says lang="en"; this marks every Hungarian page as Hungarian for crawlers and screen readers.
  return <div lang="hu">{children}</div>;
}
