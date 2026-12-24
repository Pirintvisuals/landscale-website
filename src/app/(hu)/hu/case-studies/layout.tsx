import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Referenciák, kiemelt projektek | Landscale",
  description:
    "Kiemelt projektek, amiket most azonnal megnyithatsz, köztük működő AI árajánló rendszerek. Valódi weboldalak, valódi vállalkozások. Válogatás, nem a teljes lista.",
  alternates: {
    canonical: "https://www.landscale.agency/hu/case-studies",
    languages: {
      en: "https://www.landscale.agency/case-studies",
      hu: "https://www.landscale.agency/hu/case-studies",
      "x-default": "https://www.landscale.agency/case-studies",
    },
  },
  openGraph: {
    title: "Referenciák, kiemelt projektek | Landscale",
    description: "Kiemelt projektek, köztük működő AI árajánló rendszerek.",
    type: "website",
    url: "https://www.landscale.agency/hu/case-studies",
    siteName: "Landscale Agency",
    locale: "hu_HU",
    images: [{ url: "https://www.landscale.agency/og.png", width: 1200, height: 630, alt: "Landscale Agency" }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
