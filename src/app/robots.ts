import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*",              allow: "/" },
      { userAgent: "GPTBot",         allow: "/" },
      { userAgent: "anthropic-ai",   allow: "/" },
      { userAgent: "ClaudeBot",      allow: "/" },
      { userAgent: "PerplexityBot",  allow: "/" },
      { userAgent: "Googlebot",      allow: "/" },
      { userAgent: "bingbot",        allow: "/" },
    ],
    sitemap: "https://www.landscale.agency/sitemap.xml",
    host: "https://www.landscale.agency",
  };
}
