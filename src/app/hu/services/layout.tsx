import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Szolgáltatások: ajánlat-előkészítő, tervolvasó, AI árajánló | Landscale",
  description:
    "Ajánlat-előkészítő és Tervolvasó kivitelezőknek, AI árajánló asszisztens, AI recepciós és árajánlat-készítő szervizeknek. Weboldalt is készítek.",
  alternates: {
    canonical: "https://www.landscale.agency/hu/services",
    languages: {
      en: "https://www.landscale.agency/services",
      hu: "https://www.landscale.agency/hu/services",
      "x-default": "https://www.landscale.agency/services",
    },
  },
  openGraph: {
    title: "Szolgáltatások: ajánlat-előkészítő, tervolvasó, AI árajánló | Landscale",
    description:
      "Ajánlat-előkészítő, Tervolvasó, AI árajánló asszisztens, AI recepciós és árajánlat-készítő szervizeknek.",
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
