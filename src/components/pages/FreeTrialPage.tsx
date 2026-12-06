"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { PhoneCall, Mail, ShieldCheck, FileSignature, Trash2, BadgeCheck } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import type { Locale } from "@/lib/i18n";
import { localize } from "@/lib/i18n";
import { CALENDLY_URL, EMAIL } from "@/content/ui";

const SPRING = [0.16, 1, 0.3, 1] as const;

/**
 * The low-risk first step for contractors who find the site on their own:
 * either a short screen-share call (they send nothing) or an emailed excerpt.
 * Every promise here is one Milán agreed to make (2026-12-06): full confidentiality,
 * an NDA on request (never required), files deleted after the trial, no obligation.
 * Do NOT add "we don't train AI on your files" unless the AI provider setup is checked.
 */
const content = {
  hu: {
    eyebrow: "Ingyenes próba · kivitelezőknek",
    h1a: "PRÓBÁLD KI ",
    h1b: "A SAJÁT ANYAGODON.",
    sub: "Nem kell elhinned, amit a weboldalon írok. Nézd meg, mit talál egy saját kiírásodban vagy tervedben, és utána döntsd el, kell-e.",
    optionsTitle: "Két módon indulhatsz",
    callTitle: "15 perces hívás",
    callText: "Képernyőmegosztással megmutatom, hogyan dolgozik egy kiíráson. Előre nem kell elküldened semmit, csak nézed.",
    callBtn: "Időpontot foglalok →",
    mailTitle: "Küldj egy részletet",
    mailText: "Nem kell a teljes projekt. Elég egy tételjegyzék, egy ajánlatkérés vagy egy szint tervei. Lefuttatom rajta, és visszaküldöm, mit talált: hibák, hiányzó tételek, ellentmondások, kérdések.",
    mailBtn: "E-mailt írok →",
    mailSubject: "Ingyenes próba",
    mailBody: "Szia Milán!\n\nKipróbálnám a kiírás-ellenőrzést. Csatolom az anyagot.\n\nCégnév:\nTelefonszám:\n",
    mailNote: "Ha előbb titoktartási nyilatkozatot szeretnél, csak írd meg az e-mailben, és küldés előtt aláírom.",
    safeTitleA: "Az anyagod ",
    safeTitleB: "biztonságban van",
    safe: [
      { title: "Teljes titoktartás", desc: "Az anyagodat csak a próbához használom, senkinek nem mutatom meg és nem adom tovább." },
      { title: "Titoktartási nyilatkozat, ha kéred", desc: "Nem feltétel. De ha jobban érzed magad tőle, előbb aláírom, és csak utána küldöd el az anyagot." },
      { title: "A próba után törlöm", desc: "Amint megkaptad az eredményt, törlöm a fájlokat." },
      { title: "Nincs kötelezettség", desc: "A próba ingyenes, és semmire nem kötelez. Ha nem hasznos neked, ennyi volt." },
    ],
    whatTitle: "Mit kapsz vissza?",
    what: [
      "A valószínű hibák listáját, mindegyiknél a forrással: melyik lap, melyik sor",
      "A hiányzó adatokat és tételeket, amik árazás előtt tisztázandók",
      "A terv és a tételjegyzék közötti ellentmondásokat",
      "Egy kérdéslevél-vázlatot, amit visszaküldhetsz a kiírónak",
    ],
    whatNote: "Az eredményt ember nézi át, mielőtt elküldöm. Az árazás és a döntés a tiéd marad.",
    moreLink: "Hogyan működik a kiírás-ellenőrzés? →",
  },
  en: {
    eyebrow: "Free trial · for contractors",
    h1a: "TRY IT ON ",
    h1b: "YOUR OWN DOCUMENTS.",
    sub: "You don't have to believe what the website says. See what it finds in one of your own tenders or plan sets, then decide if you need it.",
    optionsTitle: "Two ways to start",
    callTitle: "A 15-minute call",
    callText: "On a screen share I'll show you how it works through a tender. You don't send anything in advance, you just watch.",
    callBtn: "Book a time →",
    mailTitle: "Send an excerpt",
    mailText: "No need for the whole project. An item list, a request for quotation or one floor's drawings is enough. I'll run it and send back what it found: errors, missing items, contradictions, questions.",
    mailBtn: "Send an email →",
    mailSubject: "Free trial",
    mailBody: "Hi Milán,\n\nI'd like to try the tender review. The documents are attached.\n\nCompany:\nPhone:\n",
    mailNote: "If you'd like an NDA first, just say so in the email and I'll sign it before you send anything.",
    safeTitleA: "Your documents ",
    safeTitleB: "stay safe",
    safe: [
      { title: "Full confidentiality", desc: "Your documents are used only for the trial. I don't show them to anyone or pass them on." },
      { title: "An NDA if you want one", desc: "Not required. But if it makes you more comfortable, I'll sign one first and you send the documents after." },
      { title: "Deleted after the trial", desc: "Once you have the result, I delete the files." },
      { title: "No obligation", desc: "The trial is free and commits you to nothing. If it isn't useful, that's the end of it." },
    ],
    whatTitle: "What you get back",
    what: [
      "A list of likely errors, each with its source: which sheet, which row",
      "Missing data and items to clear up before pricing",
      "Contradictions between the drawings and the item list",
      "A draft clarification letter you can send back to the client",
    ],
    whatNote: "A person reviews the result before I send it. Pricing and the decision stay yours.",
    moreLink: "How does tender review work? →",
  },
} as const;

const SAFE_ICONS = [ShieldCheck, FileSignature, Trash2, BadgeCheck];

export default function FreeTrialPage({ lang }: { lang: Locale }) {
  const c = content[lang];
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(c.mailSubject)}&body=${encodeURIComponent(c.mailBody)}`;
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-16 bg-[#0A0A0A] overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06]" style={{ background: "radial-gradient(ellipse at 30% 60%, #D4AF37 0%, transparent 55%)" }} />
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 sm:px-8 md:px-16">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="inline-flex items-center gap-3 mb-8">
            <span className="w-8 h-px bg-gold" />
            <span className="font-grotesk text-xs font-medium uppercase tracking-[0.2em] text-gold">{c.eyebrow}</span>
          </motion.div>
          <div className="overflow-hidden mb-8">
            <motion.h1 initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.2, ease: SPRING }} className="font-grotesk font-bold text-[clamp(40px,6vw,88px)] text-cream leading-[0.95] tracking-[-0.03em] max-w-5xl">
              {c.h1a}
              <span className="text-gradient-gold">{c.h1b}</span>
            </motion.h1>
          </div>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5, ease: SPRING }} className="font-cormorant text-xl md:text-2xl text-cream/50 font-light italic leading-relaxed max-w-2xl">
            {c.sub}
          </motion.p>
        </div>
      </section>

      {/* Two options */}
      <section className="pb-20 bg-[#0A0A0A]">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 md:px-16">
          <Reveal className="mb-8">
            <p className="font-grotesk text-[11px] font-bold uppercase tracking-[0.2em] text-cream/40">{c.optionsTitle}</p>
          </Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Reveal>
              <div className="relative bg-[#111111] border border-gold/30 rounded-3xl p-7 md:p-9 h-full flex flex-col overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
                <div className="w-11 h-11 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center mb-6"><PhoneCall size={18} className="text-gold" aria-hidden="true" /></div>
                <h2 className="font-grotesk font-bold text-2xl text-cream mb-3 tracking-tight">{c.callTitle}</h2>
                <p className="font-inter text-cream/65 text-base leading-relaxed mb-8 flex-1">{c.callText}</p>
                <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer"
                  className="self-start inline-flex items-center gap-2 bg-gold text-deep-black font-grotesk font-bold text-sm px-7 py-3.5 btn-shine hover:bg-bright-gold transition-all duration-300 hover:-translate-y-0.5">
                  {c.callBtn}
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="relative bg-[#111111] border border-white/[0.08] hover:border-gold/40 rounded-3xl p-7 md:p-9 h-full flex flex-col transition-colors duration-300">
                <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.1] flex items-center justify-center mb-6"><Mail size={18} className="text-gold" aria-hidden="true" /></div>
                <h2 className="font-grotesk font-bold text-2xl text-cream mb-3 tracking-tight">{c.mailTitle}</h2>
                <p className="font-inter text-cream/65 text-base leading-relaxed mb-4 flex-1">{c.mailText}</p>
                <p className="font-inter text-xs text-text-muted leading-relaxed mb-6">{c.mailNote}</p>
                <a href={mailto}
                  className="self-start inline-flex items-center gap-2 border border-gold/40 text-gold font-grotesk font-semibold text-sm px-7 py-3.5 rounded-full hover:bg-gold/10 hover:border-gold/70 transition-all duration-300">
                  {c.mailBtn}
                </a>
                <p className="font-inter text-xs text-cream/40 mt-3">{EMAIL}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Safety */}
      <section className="py-20 md:py-24 bg-[#0D0D0D] border-t border-white/[0.04]">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 md:px-16">
          <Reveal className="mb-12">
            <h2 className="font-grotesk font-bold text-[clamp(32px,4vw,56px)] text-cream tracking-[-0.02em]">
              {c.safeTitleA}<span className="text-gradient-gold">{c.safeTitleB}</span>
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {c.safe.map((item, i) => {
              const Icon = SAFE_ICONS[i];
              return (
                <Reveal key={item.title} delay={i * 0.06}>
                  <div className="bg-[#0A0A0A] border border-white/[0.06] hover:border-gold/35 rounded-2xl p-7 h-full transition-colors duration-300">
                    <Icon size={20} className="text-gold mb-5" aria-hidden="true" />
                    <h3 className="font-grotesk font-bold text-lg text-cream mb-2">{item.title}</h3>
                    <p className="font-inter text-text-muted text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="py-20 md:py-24 bg-[#0A0A0A]">
        <div className="max-w-[1000px] mx-auto px-6 sm:px-8 md:px-16">
          <Reveal>
            <p className="font-grotesk text-[11px] font-bold uppercase tracking-[0.2em] text-gold mb-6">{c.whatTitle}</p>
            <ul className="space-y-4 mb-8">
              {c.what.map((w) => (
                <li key={w} className="flex items-start gap-4 font-inter text-base md:text-lg text-cream/75 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0 mt-2.5" />{w}
                </li>
              ))}
            </ul>
            <p className="font-cormorant text-lg text-cream/50 italic leading-relaxed mb-8">{c.whatNote}</p>
            <Link href={localize("/services/tender-review", lang)} className="inline-flex items-center gap-2 font-grotesk text-sm font-semibold text-gold/70 hover:text-gold transition-colors border-b border-gold/20 hover:border-gold pb-1">
              {c.moreLink}
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
