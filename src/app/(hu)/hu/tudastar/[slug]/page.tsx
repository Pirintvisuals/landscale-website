import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { ARTICLES, AUTHOR, CATEGORIES, articleTools, categoryOf, getArticle, headingId, relatedArticles, type Block } from "@/content/tudastar";
import { Rich } from "@/components/tudastar/Rich";
import { Checklist, LetterBuilder, KotberCalc, QtyCompare, PotmunkaCheck, AiPicker, RezsiCalc, MarginCalc, PromptList, TemplateBlock, EgysegarCalc, HelyisegCalc, FajlnevKeszito, AfaCheck, AjanlatKoltseg, TetoCalc, AcelCalc } from "@/components/tudastar/Tools";

const TOOLS = { letter: LetterBuilder, kotber: KotberCalc, qty: QtyCompare, potmunka: PotmunkaCheck, ai: AiPicker, rezsi: RezsiCalc, margin: MarginCalc, egysegar: EgysegarCalc, helyiseg: HelyisegCalc, fajlnev: FajlnevKeszito, afa: AfaCheck, ajanlat: AjanlatKoltseg, teto: TetoCalc, acel: AcelCalc } as const;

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

/** `mid` is the one-line offer shown halfway through the article. */
const CTA = {
  mid: "Nem kell kézzel kigyűjtened a mennyiségeket. Küldj egy tervet vagy kiírást, és megmutatom, mit olvas ki belőle a program. Az első próba ingyenes.",
  title: "Nézd meg a saját kiírásodon", text: "Ingyenes, bizalmas, kötelezettség nélkül. Elég egy hívás vagy egy elküldött részlet.",
  href: "/hu/ingyenes-proba", label: "Ingyenes próba",
};
const CTA_WEB = {
  mid: "Olyan weboldalt szeretnél, ami érdeklődőt is hoz? Kivitelezőknek készítek ilyet, sablon nélkül.",
  title: "Inkább rám bíznád a weboldaladat?", text: "Nézd meg, milyen oldalakat készítek kivitelezőknek, és mi van benne.",
  href: "/hu/services/website-design", label: "Megnézem",
};

const CTA_AI = {
  mid: "Kíváncsi vagy, hogyan válaszolna egy ilyen asszisztens a te ügyfeleidnek? Megmutatom a saját munkáidon, ingyen.",
  title: "Nézd meg a saját munkáidon", text: "Ingyenes bemutató, a te áraiddal és a te kérdéseiddel. Ha neked még nem éri meg, azt is megmondom.",
  href: "/hu/services/ai-estimator", label: "Kérek bemutatót",
};
const CTA_BY_SLUG: Record<string, typeof CTA> = {
  "ai-asszisztens-kivitelezoknek": CTA_AI,
  "ai-asszisztens-rossz-arat-mond": CTA_AI,
};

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
    case "download":
      return (
        <div className="my-10 rounded-3xl border border-gold/50 bg-gradient-to-br from-gold/[0.16] to-gold/[0.03] p-6 md:p-8">
          <p className="font-grotesk font-bold text-xl md:text-2xl text-cream tracking-tight mb-2.5">{b.title}</p>
          <p className="font-inter text-cream/70 text-[15px] leading-relaxed mb-6">{b.text}</p>
          <a href={b.href} download className="inline-flex items-center gap-2 bg-gold text-deep-black font-grotesk font-bold text-sm px-7 py-3.5 rounded-full hover:bg-bright-gold transition-colors">↓ {b.label}</a>
        </div>
      );
    case "template":
      return <TemplateBlock title={b.title} text={b.text} />;
  }
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const a = getArticle(params.slug);
  if (!a) notFound();
  const url = `${BASE}/hu/tudastar/${a.slug}`;
  const cat = categoryOf(a);
  const [next, ...more] = relatedArticles(a, 4);
  const cta = CTA_BY_SLUG[a.slug] ?? (cat.id === "ugyfel" ? CTA_WEB : CTA);
  const h2At = a.body.flatMap((b, i) => (b.t === "h2" ? [i] : []));
  const midAt = h2At.length > 2 ? h2At[Math.ceil(h2At.length / 2)] : -1; // before the middle heading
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
            <Link href="/hu/tudastar" className="hover:text-gold">Tudástár</Link> <span className="mx-1.5">/</span>
            <Link href={`/hu/tudastar#${cat.id}`} className="hover:text-gold">{cat.title}</Link>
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

          {a.body.map((b, i) => (
            <Fragment key={i}>
              {i === midAt && (
                <Link href={cta.href} className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-8 rounded-2xl border border-gold/30 hover:border-gold bg-gold/[0.05] p-5 md:p-6 mt-14 -mb-4 transition-colors">
                  <span className="font-inter text-cream/85 text-[15px] leading-relaxed">{cta.mid}</span>
                  <span className="font-grotesk text-sm font-bold text-gold whitespace-nowrap">{cta.label} →</span>
                </Link>
              )}
              <BlockView b={b} />
            </Fragment>
          ))}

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

          <section className="mt-16" aria-labelledby="kapcsolodo">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 mb-6">
              <h2 id="kapcsolodo" className="font-grotesk font-bold text-2xl text-cream tracking-tight">Olvasd el ezt utána</h2>
              <Link href={`/hu/tudastar#${cat.id}`} className="font-grotesk text-sm font-semibold text-gold/80 hover:text-gold">Mind: {cat.title} →</Link>
            </div>
            <Link href={`/hu/tudastar/${next.slug}`} className="group block rounded-3xl border border-gold/35 hover:border-gold bg-gradient-to-br from-gold/[0.13] to-[#14110A] p-6 md:p-8 transition-colors">
              <p className="font-inter text-xs text-cream/50 mb-3">{next.readMinutes} perc{articleTools(next)[0] ? ` · ${articleTools(next)[0]}` : ""}</p>
              <p className="font-grotesk font-bold text-xl md:text-2xl text-cream leading-snug tracking-tight group-hover:text-gold transition-colors">{next.title}</p>
              <p className="font-inter text-cream/65 text-[15px] leading-relaxed mt-3">{next.excerpt}</p>
              <span className="inline-block font-grotesk text-sm font-bold text-gold mt-5">Elolvasom →</span>
            </Link>
            <ul className="mt-3 divide-y divide-white/[0.06]">
              {more.map((r) => (
                <li key={r.slug}>
                  <Link href={`/hu/tudastar/${r.slug}`} className="group flex items-center justify-between gap-6 py-4">
                    <span className="font-grotesk font-semibold text-cream/85 leading-snug group-hover:text-gold transition-colors">{r.title}</span>
                    <span className="font-inter text-xs text-cream/40 whitespace-nowrap">{r.readMinutes} perc <span className="text-gold" aria-hidden="true">→</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-14 rounded-3xl border border-gold/30 bg-[#111111] p-8 text-center">
            <p className="font-grotesk font-bold text-2xl text-cream mb-3">{cta.title}</p>
            <p className="font-inter text-text-muted text-sm leading-relaxed mb-6 max-w-md mx-auto">{cta.text}</p>
            <Link href={cta.href} className="inline-flex items-center gap-2 bg-gold text-deep-black font-grotesk font-bold text-sm px-8 py-4 btn-shine hover:bg-bright-gold transition-all duration-300">
              {cta.label} →
            </Link>
          </div>

          <section className="mt-16" aria-labelledby="mas-temak">
            <h2 id="mas-temak" className="font-grotesk font-bold text-lg text-cream tracking-tight mb-4">Más témák</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CATEGORIES.filter((c) => c !== cat).map((c) => (
                <Link key={c.id} href={`/hu/tudastar#${c.id}`} className="group rounded-2xl border border-white/[0.08] hover:border-gold/45 p-5 transition-colors">
                  <p className="font-grotesk font-semibold text-cream group-hover:text-gold transition-colors">{c.title} <span className="font-inter font-normal text-xs text-cream/40 ml-1">{c.slugs.length} cikk</span></p>
                  <p className="font-inter text-sm text-text-muted leading-relaxed mt-1.5">{c.desc}</p>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
