import type { Metadata } from "next";
import Script from "next/script";
import { Space_Grotesk, Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  variable: "--font-cormorant",
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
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
  title: "Landscale, Tender & Plan Review for Contractors",
  description:
    "Tender, item list and drawing review before you price: errors, missing items and contradictions, each with its source, plus your clarification letter. Free trial on your own documents.",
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
    title: "Landscale, Tender & Plan Review for Contractors",
    description:
      "Tender, item list and drawing review before you price: errors, missing items and contradictions, each with its source, plus your clarification letter. Free trial on your own documents.",
    type: "website",
    url: "https://www.landscale.agency",
    siteName: "Landscale Agency",
    images: [{ url: "https://www.landscale.agency/og.png", width: 1200, height: 630, alt: "Landscale Agency, AI Lead Qualification for Tradesmen" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Landscale, Tender & Plan Review for Contractors",
    description: "Bid prep, faster and safer: tender errors and missing items caught before you price.",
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
