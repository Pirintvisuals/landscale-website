import type { Metadata } from "next";
import Link from "next/link";
import { ARTICLES, CATEGORIES, articleTools, articlesIn, headingId } from "@/content/tudastar";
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
  const download = ARTICLES.find((a) => a.slug === "mennyibe-kerul-egy-ingyenes-arajanlat");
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
      <section className="relative pt-36 pb-16 bg-[#17120A] overflow-hidden">
        <div className="absolute inset-0 opacity-[0.17]" style={{ background: "radial-gradient(ellipse at 25% 45%, #D4AF37 0%, transparent 60%)" }} />
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-8 md:px-16">
          <h1 className="font-grotesk font-bold text-[clamp(40px,6vw,80px)] text-cream leading-[0.95] tracking-[-0.03em] max-w-4xl mb-8">
            Ajánlatadás, <span className="text-gradient-gold">kevesebb meglepetéssel.</span>
          </h1>
          <p className="font-cormorant text-xl md:text-2xl text-cream/50 font-light italic leading-relaxed max-w-2xl">
            Gyakorlati cikkek kivitelezőknek, költségvetés-készítőknek és gyártóknak arról, hogyan nézd át a kiírást, mit kérdezz vissza, és hol szokott elveszni a pénz.
          </p>
        </div>
      </section>
      <section className="pb-28 bg-gradient-to-b from-[#17120A] to-[#110E08]">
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
          {download && (
            <Link href={`/hu/tudastar/${download.slug}`} className="group flex flex-col sm:flex-row sm:items-center justify-between gap-5 rounded-3xl border border-gold/25 hover:border-gold/60 bg-[#1A150B] p-6 md:px-9 md:py-7 mb-16 transition-colors">
              <div>
                <p className="font-grotesk font-bold text-lg md:text-xl text-cream group-hover:text-gold transition-colors">Ajánlatkövető 2027: ingyenes Excel</p>
                <p className="font-inter text-sm md:text-[15px] text-cream/60 leading-relaxed mt-1.5 max-w-2xl">Kiszámolja, mennyibe kerülnek neked az ingyenes ajánlatok, és honnan jönnek a jó munkák. E-mail-cím nélkül letölthető.</p>
              </div>
              <span className="font-grotesk font-bold text-sm text-gold whitespace-nowrap">Megnézem →</span>
            </Link>
          )}
          <nav aria-label="Témák" className="flex flex-wrap gap-2.5 mb-14">
            {CATEGORIES.map((c) => (
              <a key={c.id} href={`#${c.id}`} className="font-grotesk text-sm font-semibold text-cream/75 hover:text-gold border border-gold/25 hover:border-gold/70 bg-gold/[0.05] rounded-full px-4 py-2 transition-colors">
                {c.title} <span className="font-inter font-normal text-xs text-cream/40">{c.slugs.length}</span>
              </a>
            ))}
          </nav>
          <div className="space-y-20">
            {CATEGORIES.map((c) => {
              const list = articlesIn(c).filter((a) => a !== featured);
              return (
                <section key={c.id} id={c.id} aria-labelledby={`${c.id}-cim`} className="scroll-mt-28">
                  <div className="border-t border-gold/20 pt-8 mb-8">
                    <h2 id={`${c.id}-cim`} className="font-grotesk font-bold text-2xl md:text-4xl text-cream tracking-tight">{c.title}</h2>
                    <p className="font-inter text-cream/55 text-base leading-relaxed mt-2">{c.desc}</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {list.slice(0, 3).map((a) => (
                      <Link key={a.slug} href={`/hu/tudastar/${a.slug}`} className="group block h-full">
                        <article className="bg-[#1A160D] border border-gold/[0.13] group-hover:border-gold/50 rounded-3xl p-7 h-full flex flex-col transition-all duration-300 group-hover:-translate-y-1">
                          <p className="font-inter text-[11px] text-cream/45 mb-4">{fmt(a.published)} · {a.readMinutes} perc olvasás</p>
                          <h3 className="font-grotesk font-bold text-xl text-cream mb-3 tracking-tight leading-snug group-hover:text-gold transition-colors duration-300">{a.title}</h3>
                          <p className="font-inter text-cream/55 text-sm leading-relaxed flex-1 mb-5">{a.excerpt}</p>
                          {articleTools(a).length > 0 && (
                            <p className="font-grotesk text-[11px] font-semibold text-gold/75 mb-4">Benne: {articleTools(a).join(" · ")}</p>
                          )}
                          <span className="font-grotesk font-semibold text-sm text-gold/60 group-hover:text-gold transition-colors">Elolvasom →</span>
                        </article>
                      </Link>
                    ))}
                  </div>
                  {list.length > 3 && (
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 mt-5">
                      {list.slice(3).map((a) => (
                        <li key={a.slug} className="border-b border-gold/[0.1]">
                          <Link href={`/hu/tudastar/${a.slug}`} className="group flex items-center justify-between gap-5 py-4">
                            <span className="font-grotesk font-medium text-[15px] text-cream/80 leading-snug group-hover:text-gold transition-colors">{a.title}</span>
                            <span className="font-inter text-xs text-cream/40 whitespace-nowrap">{a.readMinutes} perc <span className="text-gold" aria-hidden="true">→</span></span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              );
            })}
          </div>
          </TudastarSearch>
        </div>
      </section>
    </>
  );
}
