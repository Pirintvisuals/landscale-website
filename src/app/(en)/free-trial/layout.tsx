import type { Metadata } from "next";

const desc = "Try tender and plan review on one of your own documents: a 15-minute screen-share call or an emailed excerpt. Full confidentiality, an NDA on request, no obligation.";

export const metadata: Metadata = {
  title: "Free Trial on Your Own Tender | Landscale",
  description: desc,
  alternates: {
    canonical: "https://www.landscale.agency/free-trial",
    languages: {
      en: "https://www.landscale.agency/free-trial",
      hu: "https://www.landscale.agency/hu/ingyenes-proba",
      "x-default": "https://www.landscale.agency/free-trial",
    },
  },
  openGraph: {
    title: "Free Trial on Your Own Tender | Landscale",
    description: desc,
    type: "website",
    url: "https://www.landscale.agency/free-trial",
    siteName: "Landscale Agency",
    locale: "en_GB",
    images: [{ url: "https://www.landscale.agency/og.png", width: 1200, height: 630, alt: "Landscale Agency" }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
