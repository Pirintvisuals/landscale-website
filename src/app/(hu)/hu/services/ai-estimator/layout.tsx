import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI árajánló asszisztens, azonnali árbecslés a weboldaladon | Landscale",
  description:
    "AI árajánló asszisztens vállalkozásoknak: a látogató árat kér, az AI a munkára szabott kérdéseket tesz fel, és azonnal pontos becslést ad, 0–24, telefonhívás nélkül.",
  alternates: {
    canonical: "https://www.landscale.agency/hu/services/ai-estimator",
    languages: {
      en: "https://www.landscale.agency/services/ai-estimator",
      hu: "https://www.landscale.agency/hu/services/ai-estimator",
      "x-default": "https://www.landscale.agency/services/ai-estimator",
    },
  },
  openGraph: {
    title: "AI árajánló asszisztens, azonnali árbecslés a weboldaladon | Landscale",
    description: "A látogató árat kér, az AI azonnal pontos becslést ad, 0–24, telefonhívás nélkül.",
    type: "website",
    url: "https://www.landscale.agency/hu/services/ai-estimator",
    siteName: "Landscale Agency",
    locale: "hu_HU",
    images: [{ url: "https://www.landscale.agency/og.png", width: 1200, height: 630, alt: "Landscale Agency" }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
