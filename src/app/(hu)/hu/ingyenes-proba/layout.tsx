import type { Metadata } from "next";

const desc = "Próbáld ki a kiírás- és tervellenőrzést a saját anyagodon: 15 perces hívás képernyőmegosztással, vagy egy elküldött részlet. Teljes titoktartás, kérésre titoktartási nyilatkozat, kötelezettség nélkül.";

export const metadata: Metadata = {
  title: "Ingyenes próba a saját kiírásodon | Landscale",
  description: desc,
  alternates: {
    canonical: "https://www.landscale.agency/hu/ingyenes-proba",
    languages: {
      en: "https://www.landscale.agency/free-trial",
      hu: "https://www.landscale.agency/hu/ingyenes-proba",
      "x-default": "https://www.landscale.agency/free-trial",
    },
  },
  openGraph: {
    title: "Ingyenes próba a saját kiírásodon | Landscale",
    description: desc,
    type: "website",
    url: "https://www.landscale.agency/hu/ingyenes-proba",
    siteName: "Landscale Agency",
    locale: "hu_HU",
    images: [{ url: "https://www.landscale.agency/og.png", width: 1200, height: 630, alt: "Landscale Agency" }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
