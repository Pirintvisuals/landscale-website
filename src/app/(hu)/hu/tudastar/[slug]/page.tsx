import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { ARTICLES, AUTHOR, getArticle, headingId, relatedArticles, type Block } from "@/content/tudastar";
import { Rich } from "@/components/tudastar/Rich";
import { Checklist, LetterBuilder, KotberCalc, QtyCompare, PotmunkaCheck, AiPicker, RezsiCalc, MarginCalc, PromptList, TemplateBlock, EgysegarCalc, HelyisegCalc, FajlnevKeszito, AfaCheck } from "@/components/tudastar/Tools";

const TOOLS = { letter: LetterBuilder, kotber: KotberCalc, qty: QtyCompare, potmunka: PotmunkaCheck, ai: AiPicker, rezsi: RezsiCalc, margin: MarginCalc, egysegar: EgysegarCalc, helyiseg: HelyisegCalc, fajlnev: FajlnevKeszito, afa: AfaCheck } as const;

const BASE = "https://www.landscale.agency";

/** Article share image made by scripts/make_og.py; falls back to the site image if not generated yet. */
function ogImage(slug: string): string {
  const file = join(process.cwd(), "public", "og", "tudastar", `${slug}.png`);
  return existsSync(file) ? `${BASE}/og/tudastar/${slug}.png` : `${BASE}/og.png`;
}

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
      images: [{ url: ogImage(a.slug), width: 1200, height: 630, alt: a.title }],
    },
  };
}

const fmt = (d: string) => new Date(d).toLocaleDateString("hu-HU", { year: "numeric", month: "long", day: "numeric" });

function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case "p":
      return <p className="font-inter text-cream/75 text-[17px] leading-[1.75] mb-5 max-w-[65ch]"><Rich text={b.text} /></p>;
    case "h2":
      return <h2 id={headingId(b.text)} className="font-grotesk font-bold text-2xl md:text-3xl text-cream tracking-tight mt-16 mb-5 scroll-mt-28">{b.text}</h2>;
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
    case "tip":
      return (
        <p className="my-8 border-l-2 border-gold pl-5 font-cormorant italic text-xl md:text-2xl text-cream/90 leading-snug"><Rich text={b.text} /></p>
      );
    case "steps":
      return (
        <ol className="my-8 grid gap-3">
          {b.items.map((it, n) => (
            <li key={it.title} className="flex gap-4 rounded-2xl border border-white/[0.07] bg-[#111111] p-5">
              <span className="font-grotesk font-bold text-gold text-lg w-7 flex-shrink-0 leading-tight">{n + 1}.</span>
              <div>
                <p className="font-grotesk font-bold text-cream text-[17px] mb-1.5 leading-snug">{it.title}</p>
                <p className="font-inter text-cream/65 text-[15px] leading-relaxed"><Rich text={it.text} /></p>
              </div>
            </li>
          ))}
        </ol>
      );
    case "table":
      return (
        <figure className="my-8">
          <div className="overflow-x-auto rounded-2xl border border-white/[0.08]">
            <table className="w-full min-w-[560px] text-left">
              <thead className="bg-gold/[0.06]">
                <tr>{b.head.map((h) => <th key={h} className="font-grotesk text-[11px] font-bold uppercase tracking-[0.12em] text-gold px-4 py-3">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {b.rows.map((r, i) => (
                  <tr key={i}>{r.map((c, j) => <td key={j} className={`px-4 py-3 align-top font-inter text-[14px] leading-relaxed ${j === 0 ? "text-cream font-semibold" : "text-cream/70"}`}><Rich text={c} /></td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
          {b.caption && <figcaption className="font-inter text-xs text-cream/40 mt-2.5">{b.caption}</figcaption>}
        </figure>
      );
    case "prompts":
      return <PromptList items={b.items} />;
    case "checklist":
      return <Checklist id={b.id} title={b.title} items={b.items} />;
    case "tool": {
      const Tool = TOOLS[b.tool];
      return <Tool />;
    }
    case "template":
      return <TemplateBlock title={b.title} text={b.text} />;
  }
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const a = getArticle(params.slug);
  if (!a) notFound();
  const url = `${BASE}/hu/tudastar/${a.slug}`;
  const related = relatedArticles(a, 3);
  const others = ARTICLES.filter((x) => x.slug !== a.slug && !related.includes(x));
  const toc = a.body.flatMap((b) => (b.t === "h2" ? [b.text] : []));
  const schema = [
    {
      "@context": "https://schema.org", "@type": "Article",
      headline: a.title, description: a.description, inLanguage: "hu-HU",
      datePublished: a.published, dateModified: a.updated,
      author: { "@type": "Person", name: AUTHOR.name, url: AUTHOR.url },
      publisher: { "@type": "Organization", name: "Landscale", logo: { "@type": "ImageObject", url: `${BASE}/logo-schema.png` } },
      mainEntityOfPage: url, image: ogImage(a.slug), keywords: a.keywords.join(", "),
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

          <aside className="rounded-3xl border border-gold/40 bg-gold/[0.05] p-6 md:p-8 mb-6">
            <p className="font-grotesk text-[11px] font-bold uppercase tracking-[0.22em] text-gold mb-4">Röviden</p>
            <ul className="space-y-3">
              {a.tldr.map((t) => (
                <li key={t} className="flex items-start gap-3 font-inter text-cream/85 text-base leading-relaxed">
                  <span className="text-gold font-bold mt-px" aria-hidden="true">→</span><span><Rich text={t} /></span>
                </li>
              ))}
            </ul>
          </aside>

          {toc.length > 2 && (
            <nav aria-label="Tartalom" className="rounded-3xl border border-white/[0.07] p-6 md:p-7 mb-12">
              <p className="font-grotesk text-[11px] font-bold uppercase tracking-[0.22em] text-cream/45 mb-3">Tartalom</p>
              <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                {toc.map((h, n) => (
                  <li key={h} className="flex gap-2.5 font-inter text-[15px]">
                    <span className="text-gold/60 tabular-nums">{n + 1}.</span>
                    <a href={`#${headingId(h)}`} className="text-cream/70 hover:text-gold transition-colors">{h}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {a.body.map((b, i) => <BlockView key={i} b={b} />)}

          <section className="mt-16 pt-10 border-t border-white/[0.06]">
            <h2 id="gyik" className="font-grotesk font-bold text-2xl text-cream tracking-tight mb-6 scroll-mt-28">Gyakori kérdések</h2>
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

          {related.length > 0 && (
            <section className="mt-16" aria-labelledby="kapcsolodo">
              <h2 id="kapcsolodo" className="font-grotesk font-bold text-2xl text-cream tracking-tight mb-6">Kapcsolódó cikkek</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {related.map((r) => (
                  <Link key={r.slug} href={`/hu/tudastar/${r.slug}`} className="group flex flex-col rounded-2xl border border-white/[0.08] hover:border-gold/50 bg-[#111111] p-5 transition-colors">
                    <p className="font-grotesk font-semibold text-cream leading-snug group-hover:text-gold transition-colors">{r.title}</p>
                    <p className="font-inter text-text-muted text-sm leading-relaxed mt-2 line-clamp-3">{r.excerpt}</p>
                    <span className="font-grotesk text-xs font-bold text-gold mt-auto pt-4">Elolvasom →</span>
                  </Link>
                ))}
              </div>
            </section>
          )}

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
