"use client";

import { useRef, useState, useEffect, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { CalendarClock, MessageSquare, FileSearch, ArrowRight, HardHat, Flame, Car, PhoneCall } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { DragMarquee } from "@/components/DragMarquee";
import { TenderVisual } from "@/components/ui/tender-visual";
import { HeroVisual } from "@/components/ui/hero-visual";
import { GarageVisual } from "@/components/ui/garage-visual";
import { ReceptionistCallVisual } from "@/components/pages/AiReceptionistPage";
import { content as caseStudies } from "@/components/pages/CaseStudiesPage";
import type { Locale } from "@/lib/i18n";
import { localize } from "@/lib/i18n";
import { homeContent, TESTIMONIALS } from "@/content/home";
import { FUNNEL } from "@/content/home-funnel";
import { HERO_VARIANTS, DEFAULT_HERO, pickHero, type HeroKey, type HeroVisualKey } from "@/content/hero-variants";
import { faqSchema, reviewSchema } from "@/content/home-schema";
import { CALENDLY_URL } from "@/content/ui";

const SPRING = [0.16, 1, 0.3, 1] as const;
const AUDIENCE_ICONS = [HardHat, Flame, Car, PhoneCall];

function HeroOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute rounded-full orb-1"
        style={{ width: 700, height: 700, top: "-20%", left: "-15%", background: "radial-gradient(circle, rgba(212,175,55,0.26) 0%, transparent 65%)", filter: "blur(48px)" }} />
      <div className="absolute rounded-full orb-2"
        style={{ width: 520, height: 520, bottom: "-15%", right: "-10%", background: "radial-gradient(circle, rgba(212,175,55,0.16) 0%, transparent 65%)", filter: "blur(42px)" }} />
      <div className="absolute rounded-full orb-3"
        style={{ width: 360, height: 360, top: "40%", left: "52%", background: "radial-gradient(circle, rgba(212,175,55,0.13) 0%, transparent 65%)", filter: "blur(32px)" }} />
    </div>
  );
}

function HeroDemo({ visual, lang }: { visual: HeroVisualKey; lang: Locale }) {
  if (visual === "estimator") return <HeroVisual lang={lang} />;
  if (visual === "garage") return <GarageVisual lang={lang} />;
  if (visual === "receptionist") return <ReceptionistCallVisual lang={lang} />;
  return <TenderVisual lang={lang} />;
}

/** A link that may be internal (localized) or external (Calendly etc.). */
function SmartLink({ href, lang, className, children }: { href: string; lang: Locale; className: string; children: ReactNode }) {
  if (href.startsWith("http")) {
    return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
  }
  return <Link href={localize(href, lang)} className={className}>{children}</Link>;
}

function TestimonialCard({ t }: { t: (typeof TESTIMONIALS)[Locale][number] }) {
  return (
    <figure className="w-[300px] sm:w-[420px] h-full bg-[#111111] border border-white/[0.06] hover:border-gold/35 rounded-2xl p-6 flex flex-col gap-4 transition-colors duration-300">
      <div className="flex gap-0.5 text-gold text-sm" role="img" aria-label={`${t.stars} / 5`}>
        {Array.from({ length: t.stars }).map((_, i) => <span key={i} aria-hidden="true">★</span>)}
      </div>
      <blockquote className="font-cormorant text-lg text-cream/85 italic leading-snug line-clamp-6">&ldquo;{t.quote}&rdquo;</blockquote>
      <figcaption className="flex items-center gap-3 mt-auto">
        <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center flex-shrink-0 overflow-hidden p-0.5">
          {t.logo ? (
            <Image src={t.logo} alt={t.company} width={32} height={32} className="object-contain w-full h-full" draggable={false} />
          ) : (
            <span className="font-grotesk font-bold text-sm text-gold">{t.name[0]}</span>
          )}
        </div>
        <div>
          <div className="font-grotesk font-semibold text-sm text-cream">{t.name}</div>
          <div className="font-inter text-[11px] text-text-muted">{t.company}</div>
        </div>
      </figcaption>
    </figure>
  );
}

/** Places reviews from the same person (Polyák Zoltán has two businesses) as far apart as possible. */
function spreadSamePerson<T extends { name: string }>(items: T[]): T[] {
  const counts = new Map<string, number>();
  items.forEach((t) => counts.set(t.name, (counts.get(t.name) ?? 0) + 1));
  const repeated = items.filter((t) => (counts.get(t.name) ?? 0) > 1);
  const singles = items.filter((t) => (counts.get(t.name) ?? 0) === 1);
  if (repeated.length === 0) return items;
  const n = items.length;
  const out: (T | undefined)[] = new Array(n).fill(undefined);
  repeated.forEach((t, k) => { out[(1 + Math.round((k * n) / repeated.length)) % n] = t; });
  let si = 0;
  for (let k = 0; k < n; k++) if (!out[k]) out[k] = singles[si++];
  return out as T[];
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="font-grotesk text-xs font-medium uppercase tracking-[0.2em] text-gold flex items-center gap-3 mb-5">
      <span className="w-8 h-px bg-gold" />{children}
    </span>
  );
}

export default function HomePage({ lang }: { lang: Locale }) {
  const c = homeContent[lang];
  const f = FUNNEL[lang];
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Which audience the hero speaks to: DEFAULT_HERO in src/content/hero-variants.ts, or ?for=<key> in the link.
  const [heroKey, setHeroKey] = useState<HeroKey>(DEFAULT_HERO);
  useEffect(() => {
    setHeroKey(pickHero(new URLSearchParams(window.location.search).get("for")));
  }, []);
  const h = HERO_VARIANTS[lang][heroKey];

  const testimonials = spreadSamePerson(TESTIMONIALS[lang]);
  const featured = f.refs.featuredIds
    .map((id) => caseStudies[lang].projects.find((p) => p.id === id))
    .filter((p): p is (typeof caseStudies)[Locale]["projects"][number] => Boolean(p));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(lang)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema(lang)) }} />

      {/* ── 1. HERO: one audience at a time, with its demo ── */}
      <section ref={heroRef} className="relative min-h-screen lg:h-screen overflow-hidden">
        <div className="absolute inset-0 overflow-hidden bg-[#080808]">
          <HeroOrbs />
          <div className="absolute inset-0 opacity-[0.022] pointer-events-none"
            style={{ backgroundImage: "linear-gradient(rgba(212,175,55,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.8) 1px, transparent 1px)", backgroundSize: "80px 80px" }} />
        </div>
        <div className="absolute bottom-0 right-0 font-grotesk font-bold text-[20vw] leading-none text-white/[0.04] select-none pointer-events-none tracking-[-0.05em] translate-y-[15%]">
          LANDSCALE
        </div>

        <motion.div style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 min-h-screen lg:h-full max-w-[1400px] mx-auto px-4 sm:px-8 md:px-14 w-full flex flex-col justify-center pt-28 pb-16 lg:pt-20 lg:pb-0">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-8 lg:gap-12 xl:gap-16 items-center">
            <div className="flex flex-col justify-center">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="inline-flex items-center gap-2 mb-4">
                <motion.span className="w-8 h-px bg-gold" animate={{ scaleX: [0, 1] }} transition={{ duration: 0.6, delay: 0.2 }} style={{ transformOrigin: "left" }} />
                <span className="font-grotesk text-xs font-medium uppercase tracking-[0.2em] text-gold">{h.eyebrow}</span>
              </motion.div>

              <h1 className="font-grotesk font-bold leading-[0.88] tracking-[-0.04em] mb-4">
                {[
                  { text: h.line1, cls: "text-gradient-gold", delay: 0.2 },
                  { text: h.line2, cls: "text-cream", delay: 0.32 },
                  { text: h.line3, cls: "text-cream/20", delay: 0.44, stroke: true },
                ].map((l) => (
                  <div key={l.delay} className="overflow-hidden pb-0.5 -mt-[0.15em] text-[clamp(38px,5.2vw,82px)]">
                    <motion.div initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: l.delay, ease: SPRING }}
                      className={`pt-[0.15em] ${l.cls}`}
                      style={l.stroke ? { WebkitTextStroke: "1px rgba(245,241,232,0.25)" } : undefined}>
                      {l.text}
                    </motion.div>
                  </div>
                ))}
              </h1>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.8, ease: SPRING }}
                className="font-cormorant text-base md:text-lg text-cream/60 leading-relaxed font-light italic max-w-lg mb-5">
                {h.sub}
              </motion.p>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.95, ease: SPRING }}
                className="flex flex-col sm:flex-row gap-3 mb-5">
                <SmartLink href={h.primary.href} lang={lang} className="group relative inline-flex items-center justify-center gap-3 bg-gold text-deep-black font-grotesk font-bold text-sm px-6 py-3.5 btn-shine hover:bg-bright-gold transition-all duration-300 hover:shadow-[0_0_40px_rgba(212,175,55,0.5)] hover:-translate-y-1 cursor-pointer">
                  {h.primary.label}<span>→</span>
                </SmartLink>
                <SmartLink href={h.secondary.href} lang={lang} className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/15 text-cream/70 font-grotesk font-medium text-sm px-6 py-3.5 hover:border-gold/60 hover:text-gold hover:bg-gold/5 transition-all duration-300 cursor-pointer">
                  {h.secondary.label}
                </SmartLink>
              </motion.div>

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="flex items-center gap-4">
                <div className="flex -space-x-2">
                  {[
                    { src: "/images/nmbau-logo.png", alt: "NM Bau" },
                    { src: "/images/lavotha-logo.jpg", alt: "Lavotha Kert Kft" },
                    { src: "/images/mimosa-logo.jpg", alt: "Mimosa Gardens" },
                    { src: "/images/viszcad-logo.png", alt: "ViszCAD" },
                  ].map(({ src, alt }) => (
                    <div key={src} className="w-8 h-8 rounded-full bg-white border-2 border-[#111] overflow-hidden flex-shrink-0">
                      <Image src={src} alt={alt} width={32} height={32} className="object-contain w-full h-full" priority />
                    </div>
                  ))}
                </div>
                <div>
                  <div className="text-gold text-xs leading-none mb-1">★★★★★</div>
                  <p className="font-inter text-[11px] text-cream/40">{c.hero.trust}</p>
                </div>
              </motion.div>
            </div>

            <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.5, ease: SPRING }}
              className="hidden lg:flex items-center justify-center">
              <div className="w-full h-[min(570px,70vh)] bg-white/[0.025] border border-white/[0.07] rounded-2xl overflow-hidden shadow-[0_0_80px_rgba(212,175,55,0.07)] flex flex-col">
                <HeroDemo visual={h.visual} lang={lang} />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ── 2. NEKED MELYIK? ── */}
      <section className="py-20 md:py-32 bg-[#0A0A0A] relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-16">
          <Reveal className="mb-12 md:mb-16 max-w-3xl">
            <Eyebrow>{f.audience.eyebrow}</Eyebrow>
            <h2 className="font-grotesk font-bold text-[clamp(36px,5vw,72px)] leading-[0.92] tracking-[-0.03em] text-cream mb-5">
              {f.audience.headA}<br /><span className="text-gradient-gold">{f.audience.headB}</span>
            </h2>
            <p className="font-inter text-text-muted text-base leading-relaxed">{f.audience.sub}</p>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {f.audience.cards.map((card, i) => {
              const Icon = AUDIENCE_ICONS[i];
              return (
                <Reveal key={card.href} delay={i * 0.08}>
                  <Link href={localize(card.href, lang)} className="group block h-full">
                    <div className={`relative h-full flex flex-col rounded-3xl p-6 md:p-7 border transition-all duration-300 group-hover:-translate-y-1.5 ${i === 0 ? "bg-gold/[0.06] border-gold/45 group-hover:border-gold/80" : "bg-[#111111] border-white/[0.07] group-hover:border-gold/45"}`}>
                      <div className="w-11 h-11 rounded-xl bg-gold/10 border border-gold/25 flex items-center justify-center mb-6">
                        <Icon size={19} className="text-gold" aria-hidden="true" />
                      </div>
                      <span className="font-grotesk text-[11px] font-bold uppercase tracking-[0.16em] text-gold/80 mb-2">{card.who}</span>
                      <h3 className="font-grotesk font-bold text-xl text-cream mb-3 tracking-tight group-hover:text-gold transition-colors duration-300">{card.title}</h3>
                      <p className="font-inter text-sm text-text-muted leading-relaxed mb-6 flex-1">{card.desc}</p>
                      <span className="font-grotesk font-semibold text-sm text-gold/60 group-hover:text-gold transition-colors duration-300">{card.cta}</span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
          <Reveal className="mt-8 text-center">
            <Link href={localize("/services", lang)} className="inline-flex items-center gap-2 font-grotesk text-sm font-semibold text-gold/60 hover:text-gold transition-colors border-b border-gold/20 hover:border-gold pb-1">
              {f.audience.all}
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── 3. REFERENCIÁK: draggable reviews + featured projects ── */}
      <section className="py-20 md:py-32 bg-[#0D0D0D] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />
          <div className="absolute rounded-full orb-1" style={{ width: 700, height: 700, top: "20%", left: "50%", transform: "translateX(-50%)", background: "radial-gradient(circle, rgba(212,175,55,0.07) 0%, transparent 60%)", filter: "blur(90px)" }} />
        </div>
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-16">
          <Reveal className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-3xl">
              <Eyebrow>{f.refs.eyebrow}</Eyebrow>
              <h2 className="font-grotesk font-bold text-[clamp(36px,5vw,72px)] text-cream leading-[0.92] tracking-[-0.03em] mb-5">
                {f.refs.headA}<br /><span className="text-gradient-gold">{f.refs.headB}</span>
              </h2>
              <p className="font-inter text-text-muted text-base leading-relaxed">{f.refs.sub}</p>
            </div>
            <span className="inline-flex items-center gap-2 font-grotesk text-xs uppercase tracking-[0.2em] text-cream/40" aria-hidden="true">
              ← {f.refs.dragHint} →
            </span>
          </Reveal>
        </div>

        <DragMarquee
          className="max-w-[1400px] mx-auto [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
          items={testimonials.map((t) => <TestimonialCard key={t.company} t={t} />)}
        />

        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-16 mt-16 md:mt-20">
          <Reveal className="mb-6">
            <h3 className="font-grotesk font-bold text-xl md:text-2xl text-cream tracking-tight">{f.refs.featuredTitle}</h3>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.08}>
                <Link href={localize("/case-studies", lang)} className="group block h-full">
                  <div className="h-full bg-[#111111] border border-white/[0.07] group-hover:border-gold/45 rounded-3xl overflow-hidden transition-all duration-300 group-hover:-translate-y-1">
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#0A0A0A]">
                      <Image src={`/images/case-studies/${p.file}.png`} alt={p.name} fill sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
                    </div>
                    <div className="p-6">
                      <span className="font-grotesk text-[10px] font-bold uppercase tracking-[0.18em] text-gold">{p.tag}</span>
                      <h4 className="font-grotesk font-bold text-lg text-cream mt-2 mb-1 tracking-tight">{p.name}</h4>
                      <p className="font-inter text-sm text-text-muted leading-relaxed">{p.tagline}</p>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8">
            <Link href={localize("/case-studies", lang)}
              className="inline-flex items-center gap-2 border border-gold/30 text-gold font-grotesk font-semibold text-sm px-7 py-3 rounded-full hover:bg-gold/10 hover:border-gold/60 transition-all duration-300">
              {f.refs.allProjects}
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── 4. HOGYAN MŰKÖDIK: 3 steps ── */}
      <section className="py-20 md:py-32 bg-[#080808] relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-16">
          <Reveal className="mb-12 md:mb-16">
            <Eyebrow>{f.steps.eyebrow}</Eyebrow>
            <h2 className="font-grotesk font-bold text-[clamp(36px,5vw,72px)] text-cream leading-[0.92] tracking-[-0.03em]">
              {f.steps.headA} <span className="text-gradient-gold">{f.steps.headB}</span>
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {f.steps.items.map((s, i) => (
              <Reveal key={s.num} delay={i * 0.1}>
                <div className="relative h-full bg-[#0D0D0D] border border-white/[0.06] rounded-3xl p-7 md:p-8">
                  <span className="font-grotesk font-bold text-[56px] leading-none text-gold/25 block mb-6">{s.num}</span>
                  <h3 className="font-grotesk font-bold text-xl text-cream mb-3 tracking-tight">{s.title}</h3>
                  <p className="font-inter text-sm text-text-muted leading-relaxed">{s.desc}</p>
                  {i < 2 && <ArrowRight size={18} className="hidden md:block absolute -right-[14px] top-1/2 -translate-y-1/2 text-gold/50 z-10" aria-hidden="true" />}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. WHY ME (short) ── */}
      <section className="py-20 md:py-28 bg-[#0A0A0A] relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20 items-start">
            <Reveal>
              <Eyebrow>{c.why.eyebrow}</Eyebrow>
              <h2 className="font-grotesk font-bold text-[clamp(32px,4vw,60px)] text-cream leading-[0.92] tracking-[-0.03em] mb-6">
                {c.why.line1} {c.why.line2}<br /><span className="text-gradient-gold">{c.why.line3}</span>
              </h2>
              <p className="font-cormorant text-xl text-cream/50 font-light italic leading-relaxed max-w-md mb-8">{c.why.italic}</p>
              <Link href={localize("/about", lang)} className="inline-flex items-center gap-2 font-grotesk text-sm font-semibold text-gold/60 hover:text-gold transition-colors border-b border-gold/20 hover:border-gold pb-1">
                {c.why.story}
              </Link>
            </Reveal>
            <div>
              {c.why.pillars.map((pillar, i) => (
                <Reveal key={pillar.num} delay={i * 0.1}>
                  <div className="border-b border-white/[0.06] py-7 flex items-start gap-6">
                    <span className="font-grotesk font-bold text-2xl text-gold/35 leading-none mt-1 flex-shrink-0">{pillar.num}</span>
                    <div>
                      <h3 className="font-grotesk font-bold text-lg md:text-xl text-cream mb-2 tracking-tight">{pillar.title}</h3>
                      <p className="font-inter text-text-muted text-sm md:text-base leading-relaxed">{pillar.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. THREE WAYS TO START ── */}
      <section className="py-20 md:py-32 bg-[#080808] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute rounded-full orb-1" style={{ width: 900, height: 900, bottom: "-40%", left: "50%", transform: "translateX(-50%)", background: "radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 60%)", filter: "blur(90px)" }} />
        </div>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-16 relative z-10">
          <Reveal className="mb-12 md:mb-16 text-center max-w-2xl mx-auto">
            <span className="font-grotesk text-xs font-medium uppercase tracking-[0.2em] text-gold block mb-5">{f.paths.eyebrow}</span>
            <h2 className="font-grotesk font-bold text-[clamp(36px,5vw,72px)] text-cream leading-[0.92] tracking-[-0.03em] mb-5">
              {f.paths.headA} <span className="text-gradient-gold">{f.paths.headB}</span>
            </h2>
            <p className="font-inter text-text-muted text-base leading-relaxed">{f.paths.sub}</p>
          </Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <Reveal>
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="group block h-full">
                <div className="relative h-full flex flex-col rounded-3xl p-7 md:p-8 bg-gold/[0.08] border border-gold/60 group-hover:border-gold transition-all duration-300 group-hover:-translate-y-1 shadow-[0_0_60px_rgba(212,175,55,0.08)]">
                  <span className="absolute top-6 right-6 bg-gold text-deep-black font-grotesk text-[10px] font-bold uppercase tracking-[0.18em] px-3 py-1 rounded-full">{f.paths.call.tag}</span>
                  <CalendarClock size={26} className="text-gold mb-6" aria-hidden="true" />
                  <h3 className="font-grotesk font-bold text-2xl text-cream mb-3 tracking-tight">{f.paths.call.title}</h3>
                  <p className="font-inter text-sm text-cream/65 leading-relaxed mb-8 flex-1">{f.paths.call.desc}</p>
                  <span className="inline-flex items-center justify-center bg-gold text-deep-black font-grotesk font-bold text-sm px-6 py-3.5 rounded-full group-hover:bg-bright-gold transition-colors">{f.paths.call.btn}</span>
                </div>
              </a>
            </Reveal>
            <Reveal delay={0.08}>
              <Link href={localize("/contact", lang)} className="group block h-full">
                <div className="h-full flex flex-col rounded-3xl p-7 md:p-8 bg-[#111111] border border-white/[0.08] group-hover:border-gold/45 transition-all duration-300 group-hover:-translate-y-1">
                  <MessageSquare size={26} className="text-gold mb-6" aria-hidden="true" />
                  <h3 className="font-grotesk font-bold text-2xl text-cream mb-3 tracking-tight">{f.paths.message.title}</h3>
                  <p className="font-inter text-sm text-text-muted leading-relaxed mb-8 flex-1">{f.paths.message.desc}</p>
                  <span className="inline-flex items-center justify-center border border-gold/40 text-gold font-grotesk font-semibold text-sm px-6 py-3.5 rounded-full group-hover:bg-gold/10 transition-colors">{f.paths.message.btn}</span>
                </div>
              </Link>
            </Reveal>
            <Reveal delay={0.16}>
              <Link href={localize("/free-trial", lang)} className="group block h-full">
                <div className="h-full flex flex-col rounded-3xl p-7 md:p-8 bg-[#111111] border border-white/[0.08] group-hover:border-gold/45 transition-all duration-300 group-hover:-translate-y-1">
                  <FileSearch size={26} className="text-gold mb-6" aria-hidden="true" />
                  <h3 className="font-grotesk font-bold text-2xl text-cream mb-3 tracking-tight">{f.paths.trial.title}</h3>
                  <p className="font-inter text-sm text-text-muted leading-relaxed mb-8 flex-1">{f.paths.trial.desc}</p>
                  <span className="inline-flex items-center justify-center border border-gold/40 text-gold font-grotesk font-semibold text-sm px-6 py-3.5 rounded-full group-hover:bg-gold/10 transition-colors">{f.paths.trial.btn}</span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Floating contact button ── */}
      <Link href={localize("/contact", lang)} aria-label={lang === "hu" ? "Kapcsolat" : "Contact"}>
        <motion.div className="fixed bottom-6 right-6 z-[200]" whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }}>
          <div className="relative w-14 h-14 rounded-full bg-[#111111] border border-gold/30 flex items-center justify-center shadow-[0_4px_30px_rgba(0,0,0,0.6)] cursor-pointer hover:border-gold/70 hover:bg-[#1a1a1a] transition-all duration-300">
            <div className="absolute inset-0 rounded-full border border-gold/20 animate-ping opacity-50" />
            <MessageSquare size={22} className="text-gold relative z-10" aria-hidden="true" />
          </div>
        </motion.div>
      </Link>
    </>
  );
}
