import type { Locale } from "@/lib/i18n";

/**
 * Homepage hero variants.
 *
 * ▶ To change who the homepage speaks to, change DEFAULT_HERO below. That's the only line.
 * ▶ To send one audience a tailored homepage, add ?for=<key> to the link, e.g.
 *   https://www.landscale.agency/hu?for=szaki
 *   Keys: kivitelezo · szaki · szerviz · recepcios. An unknown key falls back to the default.
 * No tabs are shown on the page, so visitors only ever see one hero.
 */
export const DEFAULT_HERO: HeroKey = "kivitelezo";

export type HeroKey = "kivitelezo" | "szaki" | "szerviz" | "recepcios";
export const HERO_KEYS: HeroKey[] = ["kivitelezo", "szaki", "szerviz", "recepcios"];

/** Which demo sits on the right of the hero. */
export type HeroVisualKey = "tender" | "estimator" | "garage" | "receptionist";

export type HeroVariant = {
  visual: HeroVisualKey;
  eyebrow: string;
  line1: string;
  line2: string;
  line3: string;
  sub: string;
  /** Internal path in English-root form (it gets localized), or a full https URL. */
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
};

export const HERO_VARIANTS: Record<Locale, Record<HeroKey, HeroVariant>> = {
  hu: {
    kivitelezo: {
      visual: "tender",
      eyebrow: "Kivitelezőknek és gyártóknak",
      line1: "AJÁNLATADÁS",
      line2: "GYORSABBAN,",
      line3: "BIZTOSABBAN.",
      sub: "Végigolvassa a teljes kiírást: tervek, tételes költségvetés, műszaki leírás. Megtalálja a hibákat, hiányokat és ellentmondásokat, és megírja a kérdéseidet, mielőtt beárazod. Te csak jóváhagyod.",
      primary: { label: "Ingyenes próba a saját anyagodon", href: "/free-trial" },
      secondary: { label: "Így működik", href: "/services/tender-review" },
    },
    szaki: {
      visual: "estimator",
      eyebrow: "Gázszerelőknek, klímásoknak, fürdőszoba-felújítóknak",
      line1: "KITÖLTÖTT",
      line2: "MEGKERESÉSEK,",
      line3: "KEVESEBB TELEFON.",
      sub: "Az ügyfél a weboldaladon végigmegy néhány kérdésen, és azonnal kap egy becslést. Hozzád már átgondolt, kitöltött megkeresés érkezik, így nem a semmiből kezdesz minden beszélgetést.",
      primary: { label: "Beszéljünk 15 percet", href: "/contact" },
      secondary: { label: "Így működik", href: "/services/ai-estimator" },
    },
    szerviz: {
      visual: "garage",
      eyebrow: "Autószerelőknek és szervizeknek",
      line1: "TÉTELES",
      line2: "ÁRAJÁNLAT",
      line3: "PERCEK ALATT.",
      sub: "Beírod az alvázszámot és kiválasztod a munkát. Megkeresi a pontos alkatrészeket, hozzáadja a munkadíjat, és kész PDF-árajánlatot ad, úgy beárazva, ahogy a te műhelyed áraz.",
      primary: { label: "Beszéljünk 15 percet", href: "/contact" },
      secondary: { label: "Így működik", href: "/services/mechanic-quoting" },
    },
    recepcios: {
      visual: "receptionist",
      eyebrow: "Cégeknek, ahová naponta sok hívás érkezik",
      line1: "MINDEN HÍVÁS",
      line2: "FELVÉVE,",
      line3: "MINDEN RÖGZÍTVE.",
      sub: "AI recepciós, amely felveszi a telefont, a CRM-ből megmondja az ügyfélnek, hol tart a rendelése, megválaszolja a visszatérő kérdéseket, és minden hívást visszaír a CRM-be.",
      primary: { label: "Beszéljünk 15 percet", href: "/contact" },
      secondary: { label: "Így működik", href: "/services/ai-receptionist" },
    },
  },
  en: {
    kivitelezo: {
      visual: "tender",
      eyebrow: "For contractors & manufacturers",
      line1: "BID PREP",
      line2: "FASTER,",
      line3: "SAFER.",
      sub: "It reads the whole tender package: drawings, item list, specification. It catches the errors, missing items and contradictions and drafts your clarifying questions before you price. You just approve.",
      primary: { label: "Free Trial on Your Own Documents", href: "/free-trial" },
      secondary: { label: "See How It Works", href: "/services/tender-review" },
    },
    szaki: {
      visual: "estimator",
      eyebrow: "For gas engineers, air con installers & bathroom fitters",
      line1: "ENQUIRIES",
      line2: "ARRIVE FILLED IN,",
      line3: "FEWER CALLS.",
      sub: "Customers answer a few questions on your website and get an estimate straight away. You receive a thought-through, filled-in enquiry, so you don't start every conversation from zero.",
      primary: { label: "Let's Talk for 15 Minutes", href: "/contact" },
      secondary: { label: "See How It Works", href: "/services/ai-estimator" },
    },
    szerviz: {
      visual: "garage",
      eyebrow: "For mechanics & garages",
      line1: "ITEMISED",
      line2: "QUOTES",
      line3: "IN MINUTES.",
      sub: "Enter the VIN and pick the job. It finds the exact parts, adds the labour, and gives you a finished PDF quote, priced the way your workshop prices.",
      primary: { label: "Let's Talk for 15 Minutes", href: "/contact" },
      secondary: { label: "See How It Works", href: "/services/mechanic-quoting" },
    },
    recepcios: {
      visual: "receptionist",
      eyebrow: "For businesses that get a lot of calls",
      line1: "EVERY CALL",
      line2: "ANSWERED,",
      line3: "EVERY CALL LOGGED.",
      sub: "An AI receptionist that picks up your phone, checks your CRM to tell customers where their order stands, answers the routine questions, and writes every call back into the CRM.",
      primary: { label: "Let's Talk for 15 Minutes", href: "/contact" },
      secondary: { label: "See How It Works", href: "/services/ai-receptionist" },
    },
  },
};

export function pickHero(param: string | null | undefined): HeroKey {
  return HERO_KEYS.includes(param as HeroKey) ? (param as HeroKey) : DEFAULT_HERO;
}
