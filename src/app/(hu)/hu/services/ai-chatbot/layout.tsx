import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Chatbot, érdeklődő-minősítés 0–24 | Landscale",
  description:
    "AI chatbot, ami 0–24 minősíti a weboldalad látogatóit: ellenőrzi a keretet, a helyszínt és a határidőt, kiszűri a komolytalanokat, a komoly érdeklődőket egyből hozzád küldi.",
  alternates: {
    canonical: "https://www.landscale.agency/hu/services/ai-chatbot",
    languages: {
      en: "https://www.landscale.agency/services/ai-chatbot",
      hu: "https://www.landscale.agency/hu/services/ai-chatbot",
      "x-default": "https://www.landscale.agency/services/ai-chatbot",
    },
  },
  openGraph: {
    title: "AI Chatbot, érdeklődő-minősítés 0–24 | Landscale",
    description: "Kiszűri a komolytalanokat, a komoly érdeklődőket egyből hozzád küldi, 0–24.",
    type: "website",
    url: "https://www.landscale.agency/hu/services/ai-chatbot",
    siteName: "Landscale Agency",
    locale: "hu_HU",
    images: [{ url: "https://www.landscale.agency/og.png", width: 1200, height: 630, alt: "Landscale Agency" }],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
