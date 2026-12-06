import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Szolgáltatások, AI árajánló, chatbot és weboldal | Landscale",
  description:
    "AI árajánló, AI chatbot, weboldal készítés és helyi SEO vállalkozásoknak. Automatizáld az érdeklődők szűrését, és ne pazarolj időt a komolytalanokra.",
  alternates: {
    canonical: "https://www.landscale.agency/hu/services",
    languages: {
      en: "https://www.landscale.agency/services",
      hu: "https://www.landscale.agency/hu/services",
      "x-default": "https://www.landscale.agency/services",
    },
  },
  openGraph: {
    title: "Szolgáltatások, AI árajánló, chatbot és weboldal | Landscale",
    description:
      "AI árajánló, AI chatbot, weboldal készítés és helyi SEO vállalkozásoknak.",
    type: "website",
    url: "https://www.landscale.agency/hu/services",
    siteName: "Landscale Agency",
    locale: "hu_HU",
    images: [{ url: "https://www.landscale.agency/og.png", width: 1200, height: 630, alt: "Landscale Agency" }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
