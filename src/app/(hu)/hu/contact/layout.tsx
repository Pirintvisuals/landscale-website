import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kapcsolat | Landscale",
  description:
    "Foglalj egy ingyenes hívást, írj üzenetet, vagy hívj a +36 70 250 1739-es számon. Általában még aznap válaszolok.",
  alternates: {
    canonical: "https://www.landscale.agency/hu/contact",
    languages: {
      en: "https://www.landscale.agency/contact",
      hu: "https://www.landscale.agency/hu/contact",
      "x-default": "https://www.landscale.agency/contact",
    },
  },
  openGraph: {
    title: "Kapcsolat | Landscale",
    description: "Foglalj időpontot vagy írj üzenetet, általában még aznap válaszolok.",
    type: "website",
    url: "https://www.landscale.agency/hu/contact",
    siteName: "Landscale Agency",
    locale: "hu_HU",
    images: [{ url: "https://www.landscale.agency/og.png", width: 1200, height: 630, alt: "Landscale Agency" }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
