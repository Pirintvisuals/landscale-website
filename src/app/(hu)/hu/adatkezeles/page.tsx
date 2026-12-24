import type { Metadata } from "next";
import PrivacyPage from "@/components/pages/PrivacyPage";

const title = "Adatkezelési tájékoztató | Landscale";
const description = "Milyen adatot kap a Landscale, mire használja, mely szolgáltatók látják, és hogyan kérheted a törlését.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://www.landscale.agency/hu/adatkezeles",
    languages: {
      en: "https://www.landscale.agency/privacy",
      hu: "https://www.landscale.agency/hu/adatkezeles",
      "x-default": "https://www.landscale.agency/privacy",
    },
  },
  openGraph: {
    title,
    description,
    type: "website",
    url: "https://www.landscale.agency/hu/adatkezeles",
    siteName: "Landscale Agency",
    images: [{ url: "https://www.landscale.agency/og.png", width: 1200, height: 630, alt: "Landscale Agency" }],
  },
};

export default function Page() {
  return <PrivacyPage lang="hu" />;
}
