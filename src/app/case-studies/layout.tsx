import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case Studies, Real Results for Home Service Businesses | Landscale",
  description:
    "Real results, including a live AI quoting system in production. 100/100 SEO, sub-1s loads. Landscale-built sites that generate and qualify leads for tradesmen & contractors.",
  keywords:
    "trade business website case study, AI estimator results, contractor website examples, tradesmen lead generation results UK",
  alternates: { canonical: "https://www.landscale.agency/case-studies" },
  openGraph: {
    title: "Case Studies, Real Results for Home Service Businesses | Landscale",
    description:
      "Real results, including a live AI quoting system in production. 100/100 SEO, sub-1s loads. Landscale-built sites that generate and qualify leads for tradesmen & contractors.",
    type: "website",
    url: "https://www.landscale.agency/case-studies",
    siteName: "Landscale Agency",
    images: [{ url: "https://www.landscale.agency/og.png", width: 1200, height: 630, alt: "Landscale Agency" }],
  },
};

export default function CaseStudiesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
