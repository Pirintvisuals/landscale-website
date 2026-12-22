import type { Metadata } from "next";

const desc = "Mennyiségkiírás a tervrajzokból, soronként összevetve a tervezői költségvetéssel: eltérések, hiányzó tételek, minden szám mellett a tervlap és a számítás. Ingyenes próba.";

export const metadata: Metadata = {
  title: "Tervolvasó: mennyiségek a tervből, költségvetés-ellenőrzés | Landscale",
  description: desc,
  alternates: {
    canonical: "https://www.landscale.agency/hu/tervolvaso",
    languages: {
      en: "https://www.landscale.agency/services/plan-reader",
      hu: "https://www.landscale.agency/hu/tervolvaso",
      "x-default": "https://www.landscale.agency/services/plan-reader",
    },
  },
  openGraph: {
    title: "Tervolvasó: mennyiségek a tervből, forrással | Landscale",
    description: desc,
    type: "website",
    url: "https://www.landscale.agency/hu/tervolvaso",
    siteName: "Landscale Agency",
    locale: "hu_HU",
    images: [{ url: "https://www.landscale.agency/og.png", width: 1200, height: 630, alt: "Landscale Agency" }],
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Tervolvasó",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  inLanguage: "hu",
  url: "https://www.landscale.agency/hu/tervolvaso",
  description: "Kiméri a mennyiségeket az építészeti, statikai és gépészeti tervekből, és soronként összeveti a tervezői költségvetéssel. Minden szám mellett ott a tervlap és a számítás, az eredmény Excel.",
  audience: { "@type": "Audience", audienceType: "Kivitelezők, költségvetés-készítők, gyártók" },
  provider: { "@id": "https://www.landscale.agency/#organization" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      {children}
    </>
  );
}
