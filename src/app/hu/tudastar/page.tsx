import type { Metadata } from "next";
import Link from "next/link";
import { ARTICLES, articleTools, headingId } from "@/content/tudastar";
import { TudastarSearch, type SearchDoc } from "@/components/tudastar/TudastarSearch";

const desc = "Gyakorlati cikkek és ingyenes eszközök kivitelezőknek: kiírás ellenőrzése, kérdéslevél, kötbér, rezsióradíj, árrés, és melyik AI-t érdemes használni.";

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
  const featured = ARTICLES.find((a) => a.featured);
  // Newest first, so new articles show up at the top of the grid.
  const rest = ARTICLES.filter((a) => a !== featured).slice().reverse();
  const docs: SearchDoc[] = ARTICLES.slice().reverse().map((a) => ({
    slug: a.slug, title: a.title, excerpt: a.excerpt, keywords: a.keywords, tldr: a.tldr, faq: a.faq,
    readMinutes: a.readMinutes, tools: articleTools(a),
    headings: a.body.flatMap((b) => (b.t === "h2" ? [{ text: b.text, id: headingId(b.text) }] : [])),
  }));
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
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 md:px-16">
          <TudastarSearch docs={docs}>
          {featured && (
            <Link href={`/hu/tudastar/${featured.slug}`} className="group block mb-8">
              <article className="relative overflow-hidden rounded-3xl border border-gold/50 group-hover:border-gold bg-gold/[0.06] p-8 md:p-12 transition-all duration-300 shadow-[0_0_80px_rgba(212,175,55,0.08)]">
                <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 85% 0%, rgba(212,175,55,0.16) 0%, transparent 55%)" }} />
                <div className="relative z-10 grid md:grid-cols-[1.4fr_1fr] gap-8 items-end">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-6">
                      <span className="bg-gold text-deep-black font-grotesk text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1.5 rounded-full">Kiemelt</span>
                      <span className="font-inter text-xs text-cream/50">{fmt(featured.updated)} · {featured.readMinutes} perc olvasás</span>
                    </div>
                    <h2 className="font-grotesk font-bold text-[clamp(26px,3.4vw,44px)] text-cream leading-[1.05] tracking-[-0.02em] mb-4 group-hover:text-gold transition-colors duration-300">{featured.title}</h2>
                    <p className="font-inter text-cream/65 text-base md:text-lg leading-relaxed max-w-2xl">{featured.excerpt}</p>
                  </div>
                  <div className="md:text-right">
                    <ul className="flex flex-wrap md:justify-end gap-2 mb-6">
                      {articleTools(featured).map((t) => (
                        <li key={t} className="font-grotesk text-[11px] font-semibold text-gold border border-gold/35 rounded-full px-3 py-1">{t}</li>
                      ))}
                    </ul>
                    <span className="inline-flex items-center gap-2 bg-gold text-deep-black font-grotesk font-bold text-sm px-7 py-3.5 rounded-full group-hover:bg-bright-gold transition-colors">Elolvasom →</span>
                  </div>
                </div>
              </article>
            </Link>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((a) => (
              <Link key={a.slug} href={`/hu/tudastar/${a.slug}`} className="group block h-full">
                <article className="relative bg-[#111111] border border-white/[0.07] group-hover:border-gold/45 rounded-3xl p-7 h-full flex flex-col transition-all duration-300 group-hover:-translate-y-1">
                  <p className="font-inter text-[11px] text-text-muted mb-4">{fmt(a.published)} · {a.readMinutes} perc olvasás</p>
                  <h2 className="font-grotesk font-bold text-xl text-cream mb-3 tracking-tight leading-snug group-hover:text-gold transition-colors duration-300">{a.title}</h2>
                  <p className="font-inter text-text-muted text-sm leading-relaxed flex-1 mb-5">{a.excerpt}</p>
                  {articleTools(a).length > 0 && (
                    <p className="font-grotesk text-[11px] font-semibold text-gold/75 mb-4">Eszköz: {articleTools(a).join(" · ")}</p>
                  )}
                  <span className="font-grotesk font-semibold text-sm text-gold/60 group-hover:text-gold transition-colors">Elolvasom →</span>
                </article>
              </Link>
            ))}
          </div>
          </TudastarSearch>
        </div>
      </section>
    </>
  );
}
