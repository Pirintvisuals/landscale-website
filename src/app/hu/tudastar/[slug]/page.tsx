import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES, AUTHOR, getArticle, type Block } from "@/content/tudastar";
import { Rich } from "@/components/tudastar/Rich";

const BASE = "https://www.landscale.agency";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const a = getArticle(params.slug);
  if (!a) return {};
  const url = `${BASE}/hu/tudastar/${a.slug}`;
  return {
    title: `${a.metaTitle} | Landscale`,
    description: a.description,
    keywords: a.keywords.join(", "),
    alternates: { canonical: url },
    authors: [{ name: AUTHOR.name, url: AUTHOR.url }],
    openGraph: {
      title: a.title,
      description: a.description,
      type: "article",
      url,
      siteName: "Landscale Agency",
      locale: "hu_HU",
      publishedTime: a.published,
      modifiedTime: a.updated,
      authors: [AUTHOR.name],
      images: [{ url: `${BASE}/og.png`, width: 1200, height: 630, alt: a.title }],
    },
  };
}

const fmt = (d: string) => new Date(d).toLocaleDateString("hu-HU", { year: "numeric", month: "long", day: "numeric" });

function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case "p":
      return <p className="font-inter text-cream/75 text-[17px] leading-[1.75] mb-6"><Rich text={b.text} /></p>;
    case "h2":
      return <h2 className="font-grotesk font-bold text-2xl md:text-3xl text-cream tracking-tight mt-14 mb-5">{b.text}</h2>;
    case "h3":
      return <h3 className="font-grotesk font-bold text-xl text-gold mt-10 mb-3">{b.text}</h3>;
    case "ul":
      return (
        <ul className="space-y-3 mb-8">
          {b.items.map((i) => (
            <li key={i} className="flex items-start gap-3 font-inter text-cream/75 text-[17px] leading-[1.7]">
              <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0 mt-[11px]" /><span><Rich text={i} /></span>
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="space-y-3 mb-8">
          {b.items.map((i, n) => (
            <li key={i} className="flex items-start gap-4 font-inter text-cream/75 text-[17px] leading-[1.7]">
              <span className="font-grotesk font-bold text-gold w-6 flex-shrink-0">{n + 1}.</span><span><Rich text={i} /></span>
            </li>
          ))}
        </ol>
      );
    case "note":
      return (
        <aside className="my-12 rounded-2xl border border-gold/30 bg-gold/[0.05] p-7">
          <p className="font-grotesk text-[11px] font-bold uppercase tracking-[0.2em] text-gold mb-3">{b.title}</p>
          <p className="font-inter text-cream/80 text-base leading-relaxed"><Rich text={b.text} /></p>
        </aside>
      );
    case "template":
      return (
        <figure className="my-8 rounded-2xl border border-white/[0.1] bg-[#111111] overflow-hidden">
          <figcaption className="font-grotesk text-[11px] font-bold uppercase tracking-[0.2em] text-gold px-6 py-3 border-b border-white/[0.06]">{b.title}</figcaption>
          <pre className="font-inter text-cream/75 text-[15px] leading-relaxed whitespace-pre-wrap p-6">{b.text}</pre>
        </figure>
      );
  }
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const a = getArticle(params.slug);
  if (!a) notFound();
  const url = `${BASE}/hu/tudastar/${a.slug}`;
  const others = ARTICLES.filter((x) => x.slug !== a.slug);
  const schema = [
    {
      "@context": "https://schema.org", "@type": "Article",
      headline: a.title, description: a.description, inLanguage: "hu-HU",
      datePublished: a.published, dateModified: a.updated,
      author: { "@type": "Person", name: AUTHOR.name, url: AUTHOR.url },
      publisher: { "@type": "Organization", name: "Landscale", logo: { "@type": "ImageObject", url: `${BASE}/logo-schema.png` } },
      mainEntityOfPage: url, image: `${BASE}/og.png`, keywords: a.keywords.join(", "),
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Főoldal", item: `${BASE}/hu` },
        { "@type": "ListItem", position: 2, name: "Tudástár", item: `${BASE}/hu/tudastar` },
        { "@type": "ListItem", position: 3, name: a.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: a.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <article className="bg-[#0A0A0A] pt-36 pb-20">
        <div className="max-w-[760px] mx-auto px-6 sm:px-8">
          <nav aria-label="Morzsamenü" className="font-inter text-xs text-text-muted mb-8">
            <Link href="/hu" className="hover:text-gold">Főoldal</Link> <span className="mx-1.5">/</span>
            <Link href="/hu/tudastar" className="hover:text-gold">Tudástár</Link>
          </nav>
          <h1 className="font-grotesk font-bold text-[clamp(32px,5vw,54px)] text-cream leading-[1.05] tracking-[-0.02em] mb-6">{a.title}</h1>
          <p className="font-inter text-sm text-text-muted mb-12">
            <Link href="/hu/about" className="text-cream/70 hover:text-gold">{AUTHOR.name}</Link> · {fmt(a.updated)} · {a.readMinutes} perc olvasás
          </p>
          {a.body.map((b, i) => <BlockView key={i} b={b} />)}

          <section className="mt-16 pt-10 border-t border-white/[0.06]">
            <h2 className="font-grotesk font-bold text-2xl text-cream tracking-tight mb-6">Gyakori kérdések</h2>
            <div className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
              {a.faq.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex items-center justify-between gap-6 cursor-pointer list-none font-grotesk font-semibold text-base text-cream group-open:text-gold">
                    {f.q}<span className="text-gold/60 text-xl transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="font-inter text-text-muted text-base leading-relaxed mt-3">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <div className="mt-14 rounded-3xl border border-gold/30 bg-[#111111] p-8 text-center">
            <p className="font-grotesk font-bold text-2xl text-cream mb-3">Nézd meg a saját kiírásodon</p>
            <p className="font-inter text-text-muted text-sm leading-relaxed mb-6 max-w-md mx-auto">Ingyenes, bizalmas, kötelezettség nélkül. Elég egy hívás vagy egy elküldött részlet.</p>
            <Link href="/hu/ingyenes-proba" className="inline-flex items-center gap-2 bg-gold text-deep-black font-grotesk font-bold text-sm px-8 py-4 btn-shine hover:bg-bright-gold transition-all duration-300">
              Ingyenes próba →
            </Link>
          </div>

          {others.length > 0 && (
            <section className="mt-16">
              <p className="font-grotesk text-[11px] font-bold uppercase tracking-[0.2em] text-cream/40 mb-5">További cikkek</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {others.map((o) => (
                  <Link key={o.slug} href={`/hu/tudastar/${o.slug}`} className="block rounded-2xl border border-white/[0.07] hover:border-gold/40 p-5 transition-colors">
                    <p className="font-grotesk font-semibold text-cream leading-snug">{o.title}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </>
  );
}
