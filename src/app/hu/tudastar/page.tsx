import type { Metadata } from "next";
import Link from "next/link";
import { ARTICLES } from "@/content/tudastar";

const desc = "Gyakorlati cikkek kivitelezőknek, költségvetés-készítőknek és gyártóknak: kiírás ellenőrzése, kérdéslevél, tervezői költségvetés ellenőrzése, ajánlatadás.";

export const metadata: Metadata = {
  title: "Tudástár kivitelezőknek: kiírás, költségvetés, ajánlatadás | Landscale",
  description: desc,
  alternates: { canonical: "https://www.landscale.agency/hu/tudastar" },
  openGraph: {
    title: "Tudástár kivitelezőknek | Landscale",
    description: desc,
    type: "website",
    url: "https://www.landscale.agency/hu/tudastar",
    siteName: "Landscale Agency",
    locale: "hu_HU",
    images: [{ url: "https://www.landscale.agency/og.png", width: 1200, height: 630, alt: "Landscale Agency" }],
  },
};

const fmt = (d: string) => new Date(d).toLocaleDateString("hu-HU", { year: "numeric", month: "long", day: "numeric" });

export default function TudastarIndex() {
  const breadcrumb = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Főoldal", item: "https://www.landscale.agency/hu" },
      { "@type": "ListItem", position: 2, name: "Tudástár", item: "https://www.landscale.agency/hu/tudastar" },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <section className="relative pt-36 pb-16 bg-[#0A0A0A] overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06]" style={{ background: "radial-gradient(ellipse at 30% 60%, #D4AF37 0%, transparent 55%)" }} />
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-8 md:px-16">
          <div className="inline-flex items-center gap-3 mb-8">
            <span className="w-8 h-px bg-gold" />
            <span className="font-grotesk text-xs font-medium uppercase tracking-[0.2em] text-gold">Tudástár</span>
          </div>
          <h1 className="font-grotesk font-bold text-[clamp(40px,6vw,80px)] text-cream leading-[0.95] tracking-[-0.03em] max-w-4xl mb-8">
            Ajánlatadás, <span className="text-gradient-gold">kevesebb meglepetéssel.</span>
          </h1>
          <p className="font-cormorant text-xl md:text-2xl text-cream/50 font-light italic leading-relaxed max-w-2xl">
            Gyakorlati cikkek kivitelezőknek, költségvetés-készítőknek és gyártóknak arról, hogyan nézd át a kiírást, mit kérdezz vissza, és hol szokott elveszni a pénz.
          </p>
        </div>
      </section>
      <section className="pb-28 bg-[#0A0A0A]">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 md:px-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ARTICLES.map((a) => (
            <Link key={a.slug} href={`/hu/tudastar/${a.slug}`} className="group block h-full">
              <article className="relative bg-[#111111] border border-white/[0.07] group-hover:border-gold/45 rounded-3xl p-7 h-full flex flex-col transition-all duration-300 group-hover:-translate-y-1">
                <p className="font-inter text-[11px] text-text-muted mb-4">{fmt(a.published)} · {a.readMinutes} perc olvasás</p>
                <h2 className="font-grotesk font-bold text-xl text-cream mb-3 tracking-tight leading-snug group-hover:text-gold transition-colors duration-300">{a.title}</h2>
                <p className="font-inter text-text-muted text-sm leading-relaxed flex-1 mb-6">{a.excerpt}</p>
                <span className="font-grotesk font-semibold text-sm text-gold/60 group-hover:text-gold transition-colors">Elolvasom →</span>
              </article>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
