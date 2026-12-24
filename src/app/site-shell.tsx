import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import type { Locale } from "@/lib/i18n";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

// Self-hosted variable fonts (Latin + Latin Extended, so ő and ű render in the real font).
// Built from Google Fonts' OFL sources; self-hosting keeps the build independent of fonts.googleapis.com.
const spaceGrotesk = localFont({
  src: "./fonts/SpaceGrotesk.woff2",
  weight: "300 700",
  variable: "--font-space-grotesk",
  display: "swap",
});

const cormorant = localFont({
  src: [
    { path: "./fonts/CormorantGaramond.woff2", weight: "300 600", style: "normal" },
    { path: "./fonts/CormorantGaramond-Italic.woff2", weight: "300 600", style: "italic" },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/Inter.woff2",
  weight: "400 500",
  variable: "--font-inter",
  display: "swap",
});

export const baseMetadata: Metadata = {
  metadataBase: new URL("https://www.landscale.agency"),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  title: "Landscale, AI Tools for Construction & Trade Businesses",
  description:
    "Tender prep and plan reading for contractors, an AI quoting assistant for trades, an AI receptionist and a quote builder for garages. Built around how you work.",
  keywords:
    "AI quoting assistant, AI estimator for tradesmen, AI receptionist CRM, plan and tender review, quantity takeoff AI, bill of quantities check, contractor website design, instant quote tool construction",
  alternates: {
    canonical: "https://www.landscale.agency",
    languages: {
      "en": "https://www.landscale.agency",
      "hu": "https://www.landscale.agency/hu",
      "x-default": "https://www.landscale.agency",
    },
  },
  openGraph: {
    title: "Landscale, AI Tools for Construction & Trade Businesses",
    description:
      "Tender prep and plan reading for contractors, an AI quoting assistant for trades, an AI receptionist and a quote builder for garages. Built around how you work.",
    type: "website",
    url: "https://www.landscale.agency",
    siteName: "Landscale Agency",
    images: [{ url: "https://www.landscale.agency/og.png", width: 1200, height: 630, alt: "Landscale Agency" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Landscale, AI Tools for Construction & Trade Businesses",
    description: "AI tools for contractors, trades and garages, built around how you work.",
    images: ["https://www.landscale.agency/og.png"],
  },
  authors: [{ name: "Milan Pirint", url: "https://www.landscale.agency/about" }],
  creator: "Milan Pirint",
  publisher: "Landscale Agency",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/favicon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
};

/**
 * The whole page frame (fonts, schema, nav, footer, analytics). Used by the two root
 * layouts, (en)/layout.tsx and (hu)/layout.tsx, so <html lang> is right for each language
 * while every page stays static.
 */
export default function SiteShell({ lang, children }: { lang: Locale; children: React.ReactNode }) {
  // One entity with a fixed @id, so search engines and AI assistants tie every page to the same company.
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.landscale.agency/#organization",
    name: "Landscale",
    alternateName: ["Landscale Agency", "landscale.agency"],
    url: "https://www.landscale.agency",
    logo: "https://www.landscale.agency/logo-schema.png",
    description: "Landscale is a Hungarian company that builds AI tools for contractors and trades: Tervolvasó (quantities from drawings, compared with the bill of quantities), Ajánlat-előkészítő (tender checking), AI quoting assistants and AI receptionists.",
    email: "milan@landscale.net",
    founder: {
      "@type": "Person",
      "@id": "https://www.landscale.agency/#milan-pirint",
      name: "Pirint Milán",
      alternateName: "Milán Pirint",
      jobTitle: "Founder",
      url: "https://www.landscale.agency/hu/about",
      sameAs: [
        "https://www.instagram.com/pirintmilan/",
        "https://www.linkedin.com/in/mil%C3%A1n-pirint-0598413b7/",
      ],
    },
    telephone: "+36702501739",
    areaServed: ["HU", "AT", "GB"],
    knowsAbout: ["mennyiségszámítás tervrajzból", "építőipari költségvetés ellenőrzése", "kiírás ellenőrzése", "quantity takeoff", "tender review", "AI quoting assistant", "AI receptionist"],
    sameAs: [
      "https://www.facebook.com/profile.php?id=100083279266241",
      "https://www.instagram.com/pirintmilan/",
      "https://www.linkedin.com/in/mil%C3%A1n-pirint-0598413b7/",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Landscale",
    alternateName: "Landscale Agency",
    url: "https://www.landscale.agency",
    inLanguage: ["en", "hu"],
    publisher: { "@id": "https://www.landscale.agency/#organization" },
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "AI tools for quoting and tender preparation",
    provider: { "@id": "https://www.landscale.agency/#organization" },
    areaServed: ["HU", "AT", "GB"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Landscale Services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Tervolvasó (Plan Reader)", url: "https://www.landscale.agency/hu/tervolvaso" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Ajánlat-előkészítő (Tender Prep)", url: "https://www.landscale.agency/hu/kiiras-ellenorzes" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Quoting Assistant" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Receptionist" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Website Design" } },
      ],
    },
  };

  return (
    <html lang={lang}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.png" type="image/png" sizes="512x512" />
        <link rel="icon" href="/favicon-32x32.png" type="image/png" sizes="32x32" />
        <link rel="icon" href="/favicon-16x16.png" type="image/png" sizes="16x16" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${cormorant.variable} ${inter.variable} bg-deep-black text-cream antialiased`}
      >
        <Navigation />
        <main>{children}</main>
        <Footer />
        <Analytics />
        <SpeedInsights />
        {/* Website analytics (PostHog): page views, contact clicks, forms. Stores nothing in the browser. */}
        <Script src="/site-analytics.js" data-site="landscale" strategy="afterInteractive" />
      </body>
    </html>
  );
}
