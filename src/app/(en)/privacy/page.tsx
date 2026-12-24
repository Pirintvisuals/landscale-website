import type { Metadata } from "next";
import PrivacyPage from "@/components/pages/PrivacyPage";

const title = "Privacy Notice | Landscale";
const description = "What data Landscale receives, what it is used for, which providers see it, and how to have it deleted.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://www.landscale.agency/privacy",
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
    url: "https://www.landscale.agency/privacy",
    siteName: "Landscale Agency",
    images: [{ url: "https://www.landscale.agency/og.png", width: 1200, height: 630, alt: "Landscale Agency" }],
  },
};

export default function Page() {
  return <PrivacyPage lang="en" />;
}
