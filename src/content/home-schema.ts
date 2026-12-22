import type { Locale } from "@/lib/i18n";
import { TESTIMONIALS } from "@/content/home";

export function reviewSchema(lang: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Landscale Agency",
    url: lang === "hu" ? "https://www.landscale.agency/hu" : "https://www.landscale.agency",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5",
      reviewCount: String(TESTIMONIALS[lang].length),
      bestRating: "5",
      worstRating: "1",
    },
    review: TESTIMONIALS[lang].map((t) => ({
      "@type": "Review",
      author: { "@type": "Person", name: t.name },
      reviewRating: { "@type": "Rating", ratingValue: "5" },
      reviewBody: t.quote,
    })),
  };
}
