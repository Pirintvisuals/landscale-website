import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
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

export const metadata: Metadata = {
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Landscale Agency",
    url: "https://www.landscale.agency",
    logo: "https://www.landscale.agency/logo-schema.png",
    description: "AI quoting assistants, AI receptionists, plan & tender review and websites for trade, construction and service businesses.",
    email: "milan@landscale.net",
    founder: { "@type": "Person", name: "Milán Pirint" },
    telephone: "+36702501739",
    areaServed: ["HU", "AT", "GB"],
    sameAs: [
      "https://www.facebook.com/profile.php?id=100083279266241",
      "https://www.instagram.com/pirintmilan/",
      "https://www.linkedin.com/in/mil%C3%A1n-pirint-0598413b7/",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Landscale Agency",
    url: "https://www.landscale.agency",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://www.landscale.agency/?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "AI Lead Generation & Website Design",
    provider: { "@type": "Organization", name: "Landscale Agency" },
    areaServed: ["HU", "AT", "GB"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Landscale Services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Quoting Assistant" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Plan & Tender Review" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Receptionist" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Chatbot" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Website Design" } },
      ],
    },
  };

  return (
    <html lang="en">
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
