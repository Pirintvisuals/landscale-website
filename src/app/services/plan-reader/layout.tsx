import type { Metadata } from "next";

const desc = "Quantity takeoff from drawings, compared line by line with the designer's bill of quantities: differences, missing items, and the sheet and calculation behind every number.";

export const metadata: Metadata = {
  title: "Plan Reader: Quantities From Drawings, Checked | Landscale",
  description: desc,
  alternates: {
    canonical: "https://www.landscale.agency/services/plan-reader",
    languages: {
      en: "https://www.landscale.agency/services/plan-reader",
      hu: "https://www.landscale.agency/hu/tervolvaso",
      "x-default": "https://www.landscale.agency/services/plan-reader",
    },
  },
  openGraph: {
    title: "Plan Reader: Quantities From Drawings | Landscale",
    description: desc,
    type: "website",
    url: "https://www.landscale.agency/services/plan-reader",
    siteName: "Landscale Agency",
    locale: "en_GB",
    images: [{ url: "https://www.landscale.agency/og.png", width: 1200, height: 630, alt: "Landscale Agency" }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
