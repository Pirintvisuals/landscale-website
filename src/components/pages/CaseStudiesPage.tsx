"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import type { Locale } from "@/lib/i18n";
import { EMAIL, CALENDLY_URL } from "@/content/ui";

const SPRING = [0.16, 1, 0.3, 1] as const;

type Project = {
  id: string; name: string; tagline: string; location: string; tag: string;
  desc: string; what: string[]; metrics: { label: string; val: string }[];
  url: string; file: string; index: string;
  linkLabel?: string; linkNote?: string; liveLabel?: string; liveUrl?: string;
};

export const content = {
  en: {
    eyebrow: "Featured Projects",
    h1: ["BUILT BY ME.", "LIVE RIGHT NOW."],
    heroSub: "A selection of my work, not the full list: nine featured projects you can open and explore right now, including four AI quoting assistants in production. Real websites, real businesses, all built by Landscale.",
    whatBuilt: "What Was Built",
    mobile: "Mobile", optimized: "Optimized",
    viewLive: "View Live Site →",
    visitLive: "Visit Live Site →",
    ticker: ["Framer Websites", "• Custom Next.js", "AI Quoting Assistants", "• Webshops", "SEO & Marketing", "• HU · AT · UK", "Smart Forms", "• AI Receptionists"],
    ctaEyebrow: "Your Project Next",
    ctaTitleA: "WANT RESULTS",
    ctaTitleB: "LIKE THESE?",
    ctaSub: "Book a short call and I'll show you what's possible for your business.",
    ctaBtn: "Book a Free Call →",
    projects: [
      { id: "nmbau", name: "NM Bau", tagline: "Live AI Quoting System, Trilingual Renovation Platform", location: "Sopron · Burgenland", tag: "AI Quoting System · Live", desc: "A bathroom and full-property renovation company on the Hungary–Austria border, and the first Landscale build with a live AI quoting assistant running in production. Visitors describe their renovation and receive an instant, itemised price estimate around the clock, in any of three languages. The owner publishes his own blog posts and uploads project photos himself, with zero developer involvement.", what: ["Live AI quoting assistant", "Trilingual, HU / EN / DE", "Self-managed blog & photo uploads", "Custom build · 100 SEO"], metrics: [{ label: "SEO", val: "100" }, { label: "Accessibility", val: "100" }, { label: "Best Practices", val: "100" }], url: "https://www.nmbau.hu/", file: "nmbau", index: "01" },
      { id: "alomfurdo", name: "Álomfürdő", tagline: "Bathroom Webshop, for a Returning Client", location: "Sopron · Hungary", tag: "Webshop · Returning Client", desc: "After their website and AI quoting agent, NM Bau came back for a second project: a webshop for the bathroom products they install themselves. Wall panels, taps, baths, toilets and shower enclosures, sold by the builder who fits them, with category browsing, search, regional delivery rules and installation offered alongside.", what: ["Full webshop with product categories", "Search, cart and checkout", "Regional delivery rules", "Linked to the NM Bau renovation site"], metrics: [{ label: "Client", val: "Returning" }, { label: "Build", val: "Webshop" }, { label: "Sells", val: "What they fit" }], url: "https://alomfurdo.hu/", file: "alomfurdo", index: "02" },
      { id: "aqua-system", name: "Aqua System", tagline: "Heating, Water & Gas, Website + AI Quoting Assistant", location: "Érd · Budapest region", tag: "AI Quoting Assistant · Live", desc: "A family-run building services company with 50 years in the trade, covering boiler replacement, heat pumps, solar and full building services around Budapest. They got a new website, a quoting assistant that gives a visitor an estimate in about two minutes, no call needed, and a review collection system that turns finished jobs into Google reviews.", what: ["New website, built to rank", "AI quoting assistant, estimate in ~2 minutes", "Automatic review collection", "Basic SEO setup"], metrics: [{ label: "Estimate in", val: "~2 min" }, { label: "Instant quotes", val: "24/7" }, { label: "Reviews", val: "Automated" }], url: "https://www.aqua-system.hu/", file: "aqua-system", index: "03" },
      { id: "kazan-szerviz", name: "Kazán Szerviz Kecskemét", tagline: "Boiler & Gas Service, AI Quoting Calculator", location: "Kecskemét · Hungary", tag: "AI Quoting Calculator · Live", desc: "A boiler and gas service (Polyák Zoltán) whose competitors offer nothing more than a digital brochure. This site quotes the job for you: a visitor answers a few quick questions about their boiler or heating problem and gets a price estimate in minutes, at any hour, no callback, no leads lost overnight. It works both ways too, pre-qualifying every enquiry so the owner spends his time on the jobs worth doing instead of chasing dead ends.", what: ["Custom AI quoting calculator", "Instant price estimates 24/7", "Enquiry pre-qualification", "Built to rank · 91 / 100 Lighthouse"], metrics: [{ label: "Performance", val: "91" }, { label: "SEO", val: "100" }, { label: "Instant quotes", val: "24/7" }], url: "https://kazankecskemet.vercel.app/", file: "gazszerelokecskemet", index: "04", linkLabel: "See the Version I Delivered →", linkNote: "Zoltán now runs and updates his site himself, so his live site has changed since handover. The version I delivered shows my original build.", liveLabel: "See it live:", liveUrl: "https://gazszerelokecskemet.hu/" },
      { id: "kecskemetklima", name: "Kecskemét Klíma", tagline: "Air Conditioning Installer, AI Quoting Assistant", location: "Kecskemét · Hungary", tag: "AI Quoting Assistant · Live", desc: "An air conditioning installer (Polyák Zoltán) whose competitors' websites just sit there looking nice. This one actually quotes the job. A visitor answers a few quick questions and gets a price estimate in minutes, any time of day, no waiting for a callback, no leads lost overnight. It pre-qualifies every enquiry too, so Zoltán only spends time on the jobs worth doing. And he runs the whole site himself, adding new brands, models, project photos and blog posts whenever he wants, without ever coming back to me.", what: ["Custom AI quoting assistant", "Instant price estimates 24/7", "Owner-managed brands, models & blog", "Fast & built to rank · 95 / 100 Lighthouse"], metrics: [{ label: "Performance", val: "95" }, { label: "SEO", val: "100" }, { label: "Instant quotes", val: "24/7" }], url: "https://www.kecskemetklimaszereles.hu/", file: "kecskemetklima", index: "05" },
      { id: "tiszaujvarostransz", name: "Tiszaújváros Transz", tagline: "High-End Construction, Corporate Digital Presence", location: "Hungary", tag: "Website Design", desc: "One of the region's leading construction companies, with 25+ years of industry experience and a portfolio spanning civil engineering, general contracting, and infrastructure projects. They needed a website that reflected their scale and reputation, professional, fast, and built to win corporate contracts.", what: ["Corporate website build", "Services & references showcase", "ISO certification display", "Client acquisition system"], metrics: [{ label: "Performance", val: "95" }, { label: "SEO", val: "100" }, { label: "Load time", val: "<1s" }], url: "https://tiszaujvarostransz.hu/", file: "tiszaujvarostransz", index: "06" },
      { id: "viszcad", name: "ViszCAD", tagline: "Engineering Office, Technical Showcase Platform", location: "Hungary", tag: "Custom Next.js Build", desc: "Engineering office needing a professional web platform to showcase technical projects, attract quality clients, and handle enquiries. Built from scratch in Next.js for full performance and control.", what: ["Custom Next.js build", "Portfolio & project showcase", "Technical documentation", "Client enquiry system"], metrics: [{ label: "Performance", val: "96" }, { label: "Best Practices", val: "100" }, { label: "Load time", val: "<0.6s" }], url: "https://viszcad.vercel.app/index.html", file: "viszcad", index: "07" },
      { id: "lavothakertkft", name: "Lavothakertkft", tagline: "Hungarian Landscaping, Digital Transformation", location: "Hungary", tag: "Website Design", desc: "Professional landscaping company with decades of experience but a dated web presence. Needed a site that matched the quality of their work and started capturing leads automatically.", what: ["Custom Framer website", "Multilingual (HU/EN)", "Smart contact forms", "Mobile-first design"], metrics: [{ label: "Performance", val: "96" }, { label: "SEO", val: "100" }, { label: "Load time", val: "<1s" }], url: "https://www.kertepites-miskolc.hu/", file: "lavothakertkft", index: "08" },
      { id: "mimosa-gardens", name: "Mimosa Gardens", tagline: "Premium UK Landscaping, Luxury Online Presence", location: "United Kingdom", tag: "Website + Lead Capture", desc: "High-end residential landscaping business targeting premium clients. The brief: look as luxurious as the gardens they build. Elegant design with conversion-optimised lead capture throughout.", what: ["Luxury Framer build", "Premium photography layout", "Lead capture optimisation", "Portfolio showcase"], metrics: [{ label: "Performance", val: "96" }, { label: "SEO", val: "100" }, { label: "Load time", val: "<0.8s" }], url: "https://mimosagardens.framer.website/", file: "mimosa-gardens", index: "09" },
    ] as Project[],
  },
  hu: {
    eyebrow: "Kiemelt projektek",
    h1: ["ÉN ÉPÍTETTEM.", "ÉLESBEN FUT MOST IS."],
    heroSub: "Ez nem az összes munkám, hanem egy válogatás: kilenc kiemelt projekt, amit most is megnyithatsz és kipróbálhatsz, köztük négy működő AI árajánló asszisztens. Valódi weboldalak, valódi vállalkozások, mind a Landscale munkája.",
    whatBuilt: "Mi épült meg",
    mobile: "Mobil", optimized: "Optimalizált",
    viewLive: "Nézd meg élesben →",
    visitLive: "Ugrás az élő oldalra →",
    ticker: ["Framer weboldalak", "• Egyedi Next.js", "AI árajánló asszisztensek", "• Webshopok", "SEO és marketing", "• Magyarország · Ausztria · Anglia", "Okos űrlapok", "• AI recepciósok"],
    ctaEyebrow: "A következő a te projekted",
    ctaTitleA: "TE IS ILYEN",
    ctaTitleB: "EREDMÉNYT SZERETNÉL?",
    ctaSub: "Foglalj egy rövid hívást, és megmutatom, mit tudnánk megoldani a te vállalkozásodnál.",
    ctaBtn: "Foglalj időpontot →",
    projects: [
      { id: "nmbau", name: "NM Bau", tagline: "Éles AI árajánló rendszer, háromnyelvű felújítási platform", location: "Sopron · Burgenland", tag: "AI árajánló rendszer · Élesben", desc: "Fürdőszoba- és teljes ingatlanfelújító cég a magyar–osztrák határon, és az első Landscale-projekt, amelyben éles, működő AI árajánló asszisztens fut. A látogatók leírják a felújításukat, és azonnal, tételes árbecslést kapnak a nap 24 órájában, három nyelv bármelyikén. A tulajdonos maga írja a blogbejegyzéseit és tölti fel a projektfotókat, fejlesztő nélkül.", what: ["Éles AI árajánló asszisztens", "Háromnyelvű, HU / EN / DE", "Önállóan kezelt blog és fotófeltöltés", "Egyedi fejlesztés · 100 SEO"], metrics: [{ label: "SEO", val: "100" }, { label: "Akadálymentesség", val: "100" }, { label: "Legjobb gyakorlatok", val: "100" }], url: "https://www.nmbau.hu/", file: "nmbau", index: "01" },
      { id: "alomfurdo", name: "Álomfürdő", tagline: "Fürdőszobai webshop, visszatérő ügyfélnek", location: "Sopron · Magyarország", tag: "Webshop · Visszatérő ügyfél", desc: "A weboldal és az AI árajánló után az NM Bau egy második projekttel jött vissza: webshoppal azokhoz a fürdőszobai termékekhez, amelyeket maguk is beépítenek. Falburkoló panelek, csaptelepek, kádak, WC-k és zuhanykabinok, attól a kivitelezőtől, aki be is szereli őket, kategóriákkal, kereséssel, regionális szállítási szabályokkal és beépítési lehetőséggel.", what: ["Teljes webshop termékkategóriákkal", "Keresés, kosár és rendelés", "Regionális szállítási szabályok", "Összekötve az NM Bau felújítási oldalával"], metrics: [{ label: "Ügyfél", val: "Visszatérő" }, { label: "Projekt", val: "Webshop" }, { label: "Kínálat", val: "Amit beépítenek" }], url: "https://alomfurdo.hu/", file: "alomfurdo", index: "02" },
      { id: "aqua-system", name: "Aqua System", tagline: "Fűtés, víz, gáz: weboldal és AI árajánló asszisztens", location: "Érd · Budapest és környéke", tag: "AI árajánló asszisztens · Élesben", desc: "Családi épületgépészeti vállalkozás 50 év szakmai múlttal: kazáncsere, hőszivattyú, napkollektor és teljes épületgépészet Budapesten és az agglomerációban. Új weboldalt kaptak, egy árajánló asszisztenst, amellyel a látogató nagyjából két perc alatt, telefon nélkül kap árbecslést, és egy véleménygyűjtő rendszert, amely az elvégzett munkákból Google-értékelést csinál.", what: ["Új, keresőbarát weboldal", "AI árajánló asszisztens, kb. 2 perces becslés", "Automatikus véleménygyűjtés", "SEO-alapbeállítás"], metrics: [{ label: "Becslés", val: "~2 perc" }, { label: "Azonnali árajánlat", val: "0–24" }, { label: "Értékelések", val: "Automatikusan" }], url: "https://www.aqua-system.hu/", file: "aqua-system", index: "03" },
      { id: "kazan-szerviz", name: "Kazán Szerviz Kecskemét", tagline: "Kazán- és gázszerviz, AI árajánló kalkulátor", location: "Kecskemét · Magyarország", tag: "AI árajánló kalkulátor · Élesben", desc: "Kazán- és gázszerviz (Polyák Zoltán), amelynek a versenytársai legfeljebb egy digitális szórólapot kínálnak. Ez az oldal árazza helyetted a munkát: a látogató válaszol néhány gyors kérdésre a kazánjáról vagy a fűtési problémájáról, és perceken belül árbecslést kap, bármelyik órában, nincs visszahívás, nincs éjszaka elveszett érdeklődő. Visszafelé is működik: előre megszűr minden megkeresést, így a tulajdonos a valóban megérő munkákra fordítja az idejét, nem a zsákutcákra.", what: ["Egyedi AI árajánló kalkulátor", "Azonnali árbecslés 0–24", "Megkeresések előszűrése", "Rangsorolásra építve · 91 / 100 Lighthouse"], metrics: [{ label: "Teljesítmény", val: "91" }, { label: "SEO", val: "100" }, { label: "Azonnali árajánlat", val: "0–24" }], url: "https://kazankecskemet.vercel.app/", file: "gazszerelokecskemet", index: "04", linkLabel: "Nézd meg az átadott verziót →", linkNote: "Zoltán ma már maga kezeli és frissíti az oldalát, így az élő oldal az átadás óta megváltozott. Az átadott verzió az általam készített eredeti oldalt mutatja.", liveLabel: "Nézd meg élesben:", liveUrl: "https://gazszerelokecskemet.hu/" },
      { id: "kecskemetklima", name: "Kecskemét Klíma", tagline: "Klímaszerelő, AI árajánló asszisztens", location: "Kecskemét · Magyarország", tag: "AI árajánló asszisztens · Élesben", desc: "Klímaszerelő (Polyák Zoltán), akinek a versenytársai weboldala csak egy szép digitális névjegy. Ez viszont tényleg árajánlatot ad a munkára. A látogató válaszol pár rövid kérdésre, és perceken belül árbecslést kap, éjjel-nappal, nincs várakozás visszahívásra, nincs éjszaka elveszett érdeklődő. Ráadásul előszűri a megkereséseket, így Zoltán csak a tényleg megérő munkákkal foglalkozik. Az oldalt pedig maga kezeli: bármikor feltölt új márkát, modellt, munkafotót vagy blogbejegyzést, anélkül hogy vissza kellene jönnie hozzám.", what: ["Egyedi AI árajánló asszisztens", "Azonnali árbecslés 0–24", "Önállóan kezelt márkák, modellek és blog", "Gyors és rangsorolásra építve · 95 / 100 Lighthouse"], metrics: [{ label: "Teljesítmény", val: "95" }, { label: "SEO", val: "100" }, { label: "Azonnali árajánlat", val: "0–24" }], url: "https://www.kecskemetklimaszereles.hu/", file: "kecskemetklima", index: "05" },
      { id: "tiszaujvarostransz", name: "Tiszaújváros Transz", tagline: "Magas színvonalú építőipar, vállalati online jelenlét", location: "Magyarország", tag: "Weboldalkészítés", desc: "A régió egyik vezető építőipari cége, 25+ év tapasztalattal, mélyépítést, generálkivitelezést és infrastrukturális projekteket felölelő portfólióval. Olyan weboldalra volt szükségük, ami tükrözi a méretüket és a hírnevüket, profi, gyors, és vállalati szerződések megnyerésére építve.", what: ["Vállalati weboldal", "Szolgáltatások és referenciák bemutatása", "ISO-tanúsítványok megjelenítése", "Ügyfélszerző rendszer"], metrics: [{ label: "Teljesítmény", val: "95" }, { label: "SEO", val: "100" }, { label: "Betöltés", val: "<1 mp" }], url: "https://tiszaujvarostransz.hu/", file: "tiszaujvarostransz", index: "06" },
      { id: "viszcad", name: "ViszCAD", tagline: "Mérnöki iroda, technikai bemutató platform", location: "Magyarország", tag: "Egyedi Next.js fejlesztés", desc: "Mérnöki iroda, amelynek profi webes platformra volt szüksége technikai projektek bemutatásához, minőségi ügyfelek vonzásához és a megkeresések kezeléséhez. A nulláról építve Next.js-ben, a teljes teljesítmény és kontroll érdekében.", what: ["Egyedi Next.js fejlesztés", "Portfólió és projektbemutató", "Technikai dokumentáció", "Ügyfél-megkeresési rendszer"], metrics: [{ label: "Teljesítmény", val: "96" }, { label: "Legjobb gyakorlatok", val: "100" }, { label: "Betöltés", val: "<0,6 mp" }], url: "https://viszcad.vercel.app/index.html", file: "viszcad", index: "07" },
      { id: "lavothakertkft", name: "Lavothakertkft", tagline: "Magyar tereprendezés, digitális megújulás", location: "Magyarország", tag: "Weboldalkészítés", desc: "Több évtizedes tapasztalattal rendelkező, profi tereprendező cég, elavult online jelenléttel. Olyan oldalra volt szükségük, ami a munkájuk minőségéhez méltó, és automatikusan kezdi begyűjteni az érdeklődőket.", what: ["Egyedi Framer weboldal", "Kétnyelvű (HU/EN)", "Okos kapcsolati űrlapok", "Mobilra optimalizált dizájn"], metrics: [{ label: "Teljesítmény", val: "96" }, { label: "SEO", val: "100" }, { label: "Betöltés", val: "<1 mp" }], url: "https://www.kertepites-miskolc.hu/", file: "lavothakertkft", index: "08" },
      { id: "mimosa-gardens", name: "Mimosa Gardens", tagline: "Prémium brit tereprendezés, igényes online jelenlét", location: "Egyesült Királyság", tag: "Weboldal + érdeklődő-gyűjtés", desc: "Prémium ügyfeleket célzó, exkluzív lakossági kertépítő vállalkozás. A feladat: olyan igényes megjelenés, mint a kertek, amiket építenek. Elegáns dizájn, végig konverzióra optimalizált érdeklődő-gyűjtéssel.", what: ["Igényes Framer fejlesztés", "Prémium fotós elrendezés", "Érdeklődő-gyűjtés optimalizálása", "Portfólió bemutató"], metrics: [{ label: "Teljesítmény", val: "96" }, { label: "SEO", val: "100" }, { label: "Betöltés", val: "<0,8 mp" }], url: "https://mimosagardens.framer.website/", file: "mimosa-gardens", index: "09" },
    ] as Project[],
  },
} as const;

function ProjectCard({ project, i, labels }: { project: Project; i: number; labels: { whatBuilt: string; mobile: string; optimized: string; viewLive: string; visitLive: string } }) {
  const [hovered, setHovered] = useState(false);
  const isEven = i % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.7, delay: 0.05, ease: SPRING }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative">

      {i > 0 && <div className="h-px bg-gradient-to-r from-transparent via-gold/10 to-transparent" />}

      <div className="relative overflow-hidden py-10 md:py-20 lg:py-28">
        <motion.div className="absolute rounded-full pointer-events-none"
          style={{
            width: 700, height: 700,
            [isEven ? "left" : "right"]: "-20%",
            top: "50%", transform: "translateY(-50%)",
            background: "radial-gradient(circle, rgba(212,175,55,0.18) 0%, transparent 65%)",
            filter: "blur(90px)",
          }}
          animate={hovered ? { scale: 1.15, opacity: 0.8 } : { scale: 1, opacity: 0.45 }}
          transition={{ duration: 0.6, ease: "easeOut" }} />

        <div className={`absolute inset-0 bg-gradient-to-br from-gold/[0.03] via-transparent to-transparent transition-opacity duration-700 ${hovered ? "opacity-100" : "opacity-0"}`} />

        <motion.div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"
          animate={hovered ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.4 }} />

        <div className={`absolute font-grotesk font-bold select-none pointer-events-none tracking-[-0.06em] transition-all duration-700 ${hovered ? "text-gold/[0.05]" : "text-white/[0.06]"} ${isEven ? "-right-4 bottom-0" : "-left-4 bottom-0"}`}
          style={{ fontSize: "clamp(160px,20vw,280px)", lineHeight: 1 }}>
          {project.index}
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 md:px-16">
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 items-center ${!isEven ? "lg:[direction:rtl]" : ""}`}>

            {/* Screenshot */}
            <div className={`${!isEven ? "[direction:ltr]" : ""}`}>
              <motion.div
                animate={hovered ? { scale: 1.015, y: -4 } : { scale: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="relative">
                <motion.div
                  className="absolute -inset-px rounded-2xl pointer-events-none z-20"
                  animate={hovered ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  style={{ background: "linear-gradient(135deg, rgba(212,175,55,0.4), transparent 60%)", borderRadius: "inherit", filter: "blur(0.5px)" }} />

                <div className="relative aspect-[16/10] overflow-hidden bg-[#111] rounded-2xl border border-white/[0.06] shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
                  <Image
                    src={`/images/case-studies/${project.file}.png`}
                    alt={project.name}
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                  <div className="absolute top-4 left-4 z-10">
                    <span className="font-grotesk text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-sm border border-gold/20 text-gold/80">
                      {project.location}
                    </span>
                  </div>

                  <motion.div
                    className="absolute inset-0 flex items-center justify-center z-10"
                    animate={hovered ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ duration: 0.3 }}>
                    <a href={project.url} target="_blank" rel="noopener noreferrer"
                      className="bg-gold text-deep-black font-grotesk font-bold text-sm px-6 py-3 rounded-full hover:bg-bright-gold transition-colors shadow-[0_0_30px_rgba(212,175,55,0.5)]">
                      {project.linkLabel ?? labels.viewLive}
                    </a>
                  </motion.div>

                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between z-10">
                    <span className="font-grotesk font-bold text-cream text-sm">{project.name}</span>
                    <span className="font-grotesk text-[10px] font-semibold uppercase tracking-[0.15em] text-gold/60">{project.tag}</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Content */}
            <div className={`${!isEven ? "[direction:ltr]" : ""} space-y-6`}>
              <div className="flex items-center gap-3">
                <span className="font-grotesk font-bold text-[10px] uppercase tracking-[0.25em] text-gold/40">{project.index}</span>
                <span className="h-px flex-1 bg-gold/10" />
                <span className="font-grotesk text-xs font-semibold uppercase tracking-[0.12em] text-gold/60 border border-gold/20 px-3 py-1 rounded-full">{project.tag}</span>
              </div>

              <div>
                <h2 className="font-grotesk font-bold text-[clamp(32px,4vw,60px)] text-cream mb-3 tracking-[-0.02em] leading-[0.92]">
                  {project.name}
                </h2>
                <p className="font-cormorant text-lg text-gold/50 italic leading-relaxed">{project.tagline}</p>
              </div>

              <p className="font-inter text-text-muted text-base leading-relaxed">{project.desc}</p>

              <div>
                <h4 className="font-grotesk text-[10px] font-bold uppercase tracking-[0.25em] text-text-muted/40 mb-3">{labels.whatBuilt}</h4>
                <div className="flex flex-wrap gap-2">
                  {project.what.map((item) => (
                    <motion.span key={item}
                      className="font-inter text-xs text-cream/60 border border-white/[0.07] hover:border-gold/30 hover:text-gold/80 px-3 py-1.5 rounded-full transition-all duration-200 cursor-default"
                      whileHover={{ scale: 1.05 }}>
                      {item}
                    </motion.span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {project.metrics.map((m) => (
                  <div key={m.label} className="flex flex-col items-center bg-[#0A0A0A] border border-gold/15 rounded-xl px-4 py-2.5 min-w-[72px]">
                    <span className="font-grotesk font-bold text-base text-gold leading-none">{m.val}</span>
                    <span className="font-inter text-[10px] text-text-muted mt-1">{m.label}</span>
                  </div>
                ))}
                <div className="flex flex-col items-center bg-[#0A0A0A] border border-white/[0.07] rounded-xl px-4 py-2.5">
                  <span className="font-grotesk font-bold text-base text-cream/70 leading-none">{labels.mobile}</span>
                  <span className="font-inter text-[10px] text-text-muted mt-1">{labels.optimized}</span>
                </div>
              </div>

              <a href={project.url} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-gold text-deep-black font-grotesk font-bold text-sm px-7 py-4 btn-shine hover:bg-bright-gold transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:-translate-y-0.5">
                {project.linkLabel ?? labels.visitLive}
              </a>

              {project.liveUrl && (
                <p className="font-inter text-cream/70 text-sm">
                  {project.liveLabel}{" "}
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-gold underline underline-offset-4 hover:text-bright-gold transition-colors">
                    {new URL(project.liveUrl).hostname}
                  </a>
                </p>
              )}

              {project.linkNote && (
                <p className="font-inter text-text-muted/70 text-xs leading-relaxed max-w-md">{project.linkNote}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function CaseStudiesPage({ lang }: { lang: Locale }) {
  const c = content[lang];
  const projects = c.projects;
  const labels = { whatBuilt: c.whatBuilt, mobile: c.mobile, optimized: c.optimized, viewLive: c.viewLive, visitLive: c.visitLive };
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <>
      {/* ── HERO ── */}
      <section ref={heroRef} className="relative pt-28 md:pt-40 pb-16 md:pb-28 bg-[#080808] overflow-hidden min-h-[70vh] flex items-end">
        <div className="absolute rounded-full pointer-events-none orb-1"
          style={{ width: 800, height: 800, top: "-25%", left: "-15%", background: "radial-gradient(circle, rgba(212,175,55,0.26) 0%, transparent 60%)", filter: "blur(90px)" }} />
        <div className="absolute rounded-full pointer-events-none orb-2"
          style={{ width: 500, height: 500, bottom: "0%", right: "-5%", background: "radial-gradient(circle, rgba(212,175,55,0.16) 0%, transparent 60%)", filter: "blur(70px)" }} />
        <div className="absolute rounded-full pointer-events-none orb-3"
          style={{ width: 350, height: 350, top: "35%", right: "25%", background: "radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 65%)", filter: "blur(60px)" }} />
        <div className="absolute inset-0 opacity-[0.018]"
          style={{ backgroundImage: "linear-gradient(rgba(212,175,55,1) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,1) 1px, transparent 1px)", backgroundSize: "80px 80px" }} />

        <div className="absolute bottom-0 right-0 font-grotesk font-bold text-[15vw] leading-none text-white/[0.09] select-none pointer-events-none tracking-[-0.05em] translate-y-[25%]">
          WORK
        </div>

        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 md:px-16 w-full pb-4">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="inline-flex items-center gap-3 mb-8">
            <motion.span className="w-8 h-px bg-gold block" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6, delay: 0.3 }} style={{ transformOrigin: "left" }} />
            <span className="font-grotesk text-xs font-medium uppercase tracking-[0.2em] text-gold">{c.eyebrow}</span>
          </motion.div>

          {c.h1.map((line, i) => (
            <div key={line} className="overflow-hidden">
              <motion.h1 initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.2 + i * 0.12, ease: SPRING }}
                className={`font-grotesk font-bold text-[clamp(48px,8vw,120px)] leading-[0.9] tracking-[-0.04em] ${i === 1 ? "text-gradient-gold" : "text-cream"}`}>
                {line}
              </motion.h1>
            </div>
          ))}

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.55, ease: SPRING }}
            className="font-cormorant text-xl md:text-2xl text-cream/50 font-light italic leading-relaxed max-w-2xl mt-8 mb-10">
            {c.heroSub}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.75 }} className="flex flex-wrap gap-3">
            {projects.map((p, i) => (
              <motion.a key={p.id} href={p.url} target="_blank" rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 + i * 0.07, duration: 0.4 }}
                className="font-grotesk text-xs font-semibold uppercase tracking-[0.15em] px-4 py-2 rounded-full border border-gold/25 text-gold/70 hover:border-gold hover:text-gold hover:bg-gold/5 transition-all duration-300">
                {p.name} →
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ── PROJECTS ── */}
      <section className="bg-[#0A0A0A] relative overflow-hidden">
        <div className="absolute rounded-full pointer-events-none orb-1"
          style={{ width: 1200, height: 1200, top: "20%", left: "50%", transform: "translateX(-50%)", background: "radial-gradient(circle, rgba(212,175,55,0.08) 0%, transparent 55%)", filter: "blur(120px)" }} />

        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} i={i} labels={labels} />
        ))}
      </section>

      {/* ── TICKER ── */}
      <div className="border-y border-gold/[0.07] bg-[#080808] py-4 overflow-hidden relative">
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#080808] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#080808] to-transparent z-10 pointer-events-none" />
        <motion.div animate={{ x: ["0%", "-50%"] }} transition={{ duration: 22, repeat: Infinity, ease: "linear" }} className="flex gap-12 whitespace-nowrap">
          {Array.from({ length: 2 }).flatMap((_, gi) =>
            c.ticker.map((item, j) => (
              <span key={`${gi}-${j}`} className="font-grotesk text-xs font-medium text-gold/30 uppercase tracking-[0.2em]">{item}</span>
            ))
          )}
        </motion.div>
      </div>

      {/* ── CTA ── */}
      <section className="relative py-20 md:py-44 bg-[#060606] overflow-hidden text-center">
        <div className="relative z-10 max-w-2xl mx-auto px-8">
          <Reveal>
            <span className="font-grotesk text-xs font-medium uppercase tracking-[0.2em] text-gold flex items-center gap-3 mb-8 justify-center">
              <span className="w-8 h-px bg-gold" />{c.ctaEyebrow}
            </span>
            <h2 className="font-grotesk font-bold text-[clamp(40px,6vw,88px)] text-cream leading-[0.92] tracking-[-0.04em] mb-6">
              {c.ctaTitleA}<br /><span className="text-gradient-gold">{c.ctaTitleB}</span>
            </h2>
            <p className="font-cormorant text-xl text-cream/50 font-light italic leading-relaxed mb-10">
              {c.ctaSub}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-gold text-deep-black font-grotesk font-bold text-base px-10 py-5 btn-shine hover:bg-bright-gold transition-all duration-300 hover:shadow-[0_0_50px_rgba(212,175,55,0.5)] hover:-translate-y-1">
                {c.ctaBtn}
              </a>
              <a href={`mailto:${EMAIL}`} className="font-inter text-text-muted/60 text-sm hover:text-gold transition-colors">
                {EMAIL}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
