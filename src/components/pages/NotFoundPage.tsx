"use client";

import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { localize } from "@/lib/i18n";

const content = {
  en: { title: "Page not found", text: "This page doesn't exist or has moved.", btn: "Back to the homepage" },
  hu: { title: "Ez az oldal nem található", text: "Lehet, hogy elköltözött, vagy elírás van a címben.", btn: "Vissza a kezdőlapra" },
};

export default function NotFoundPage({ lang }: { lang: Locale }) {
  const c = content[lang];
  return (
    <section className="min-h-[70vh] flex items-center bg-[#0A0A0A] pt-36 pb-24">
      <div className="max-w-[820px] mx-auto px-6 sm:px-8 text-center">
        <h1 className="font-grotesk font-bold text-[clamp(32px,5vw,56px)] text-cream tracking-[-0.02em] mb-4">{c.title}</h1>
        <p className="font-inter text-cream/70 text-lg mb-8">{c.text}</p>
        <Link href={localize("/", lang)} className="inline-flex bg-gold text-deep-black font-grotesk font-bold text-sm px-7 py-3.5 btn-shine hover:bg-bright-gold transition-all duration-300">{c.btn}</Link>
      </div>
    </section>
  );
}
