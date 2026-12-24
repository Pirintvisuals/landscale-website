import { MetadataRoute } from "next";
import { ARTICLES } from "@/content/tudastar";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.landscale.agency";

  return [
    { url: `${base}/`,                              lastModified: "2026-11-24", changeFrequency: "weekly",  priority: 1.0 },
    { url: `${base}/hu`,                            lastModified: "2026-12-06", changeFrequency: "weekly",  priority: 0.95 },
    { url: `${base}/about`,                         lastModified: "2026-05-01", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/services`,                      lastModified: "2026-05-01", changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/services/ai-estimator`,         lastModified: "2026-05-01", changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/services/ai-chatbot`,           lastModified: "2026-05-01", changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/services/website-design`,       lastModified: "2026-05-01", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/services/seo-marketing`,        lastModified: "2026-05-01", changeFrequency: "monthly", priority: 0.75 },
    { url: `${base}/services/tender-review`,        lastModified: "2026-11-24", changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/services/ai-receptionist`,      lastModified: "2026-11-24", changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/services/mechanic-quoting`,     lastModified: "2026-09-25", changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/case-studies`,                  lastModified: "2026-05-01", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/contact`,                       lastModified: "2026-04-01", changeFrequency: "yearly",  priority: 0.6 },
    { url: `${base}/hu/about`,                       lastModified: "2026-12-22", changeFrequency: "monthly", priority: 0.75 },
    { url: `${base}/hu/services`,                    lastModified: "2026-08-05", changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/hu/services/ai-estimator`,       lastModified: "2026-08-05", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/hu/services/ai-chatbot`,         lastModified: "2026-08-05", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/hu/services/website-design`,     lastModified: "2026-08-05", changeFrequency: "monthly", priority: 0.75 },
    { url: `${base}/hu/services/seo-marketing`,      lastModified: "2026-08-05", changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/hu/services/mechanic-quoting`,  lastModified: "2026-09-25", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/hu/kiiras-ellenorzes`,           lastModified: "2026-12-06", changeFrequency: "monthly", priority: 0.95 },
    { url: `${base}/hu/tervolvaso`,                  lastModified: "2026-12-06", changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/services/plan-reader`,           lastModified: "2026-12-06", changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/hu/ingyenes-proba`,              lastModified: "2026-12-06", changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/free-trial`,                     lastModified: "2026-12-06", changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/hu/tudastar`,                    lastModified: ARTICLES.map((a) => a.updated).sort().pop(), changeFrequency: "weekly",  priority: 0.85 },
    ...ARTICLES.map((a) => ({ url: `${base}/hu/tudastar/${a.slug}`, lastModified: a.updated, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${base}/hu/services/ai-receptionist`,   lastModified: "2026-11-24", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/hu/case-studies`,                lastModified: "2026-08-05", changeFrequency: "monthly", priority: 0.75 },
    { url: `${base}/privacy`,                        lastModified: "2026-12-24", changeFrequency: "yearly",  priority: 0.2 },
    { url: `${base}/hu/adatkezeles`,                 lastModified: "2026-12-24", changeFrequency: "yearly",  priority: 0.2 },
    { url: `${base}/hu/contact`,                     lastModified: "2026-08-05", changeFrequency: "yearly",  priority: 0.55 },
  ];
}
