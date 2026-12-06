import type { Locale } from "@/lib/i18n";

/** Copy for the homepage funnel sections below the hero. */
export type FunnelDict = {
  audience: {
    eyebrow: string; headA: string; headB: string; sub: string;
    cards: { who: string; title: string; desc: string; href: string; cta: string }[];
    all: string;
  };
  refs: {
    eyebrow: string; headA: string; headB: string; sub: string; dragHint: string;
    featuredTitle: string; allProjects: string; featuredIds: string[];
  };
  steps: {
    eyebrow: string; headA: string; headB: string;
    items: { num: string; title: string; desc: string }[];
  };
  paths: {
    eyebrow: string; headA: string; headB: string; sub: string;
    call: { tag: string; title: string; desc: string; btn: string };
    message: { title: string; desc: string; btn: string };
    trial: { title: string; desc: string; btn: string };
  };
};

const featuredIds = ["nmbau", "tiszaujvarostransz", "aqua-system"];

export const FUNNEL: Record<Locale, FunnelDict> = {
  hu: {
    audience: {
      eyebrow: "Neked melyik?",
      headA: "MELYIK ILLIK",
      headB: "A CÉGEDHEZ?",
      sub: "Négy eszköz, négyféle cégnek. Válaszd ki, melyik hasonlít rád, és megmutatom, hogyan működik.",
      cards: [
        { who: "Kivitelező vagy gyártó", title: "Ajánlat-előkészítő", desc: "Végigolvassa a kiírást és a terveket, megtalálja a hibákat és hiányokat, és megírja a kérdéseidet, mielőtt beárazod.", href: "/services/tender-review", cta: "Megnézem →" },
        { who: "Gáz, klíma, fürdő szakember", title: "AI árajánló asszisztens", desc: "Az ügyfél a weboldaladon azonnal kap egy becslést, hozzád pedig már kitöltött, átgondolt megkeresés érkezik.", href: "/services/ai-estimator", cta: "Megnézem →" },
        { who: "Autószerviz", title: "Árajánlat-készítő", desc: "Alvázszámból tételes árajánlat: pontos alkatrészek, munkadíj, kész PDF, a te műhelyed árain.", href: "/services/mechanic-quoting", cta: "Megnézem →" },
        { who: "Sok hívást kapó cég", title: "AI recepciós", desc: "Felveszi a telefont, a CRM-ből válaszol, és minden hívást visszaír, hogy semmi ne vesszen el.", href: "/services/ai-receptionist", cta: "Megnézem →" },
      ],
      all: "Minden szolgáltatás →",
    },
    refs: {
      eyebrow: "Referenciák",
      headA: "AKIK MÁR",
      headB: "VELEM DOLGOZNAK",
      sub: "Néhány ügyfél véleménye és pár kiemelt projekt. Ez egy válogatás, nem a teljes lista.",
      dragHint: "Húzd oldalra",
      featuredTitle: "Kiemelt projektek",
      allProjects: "Összes kiemelt projekt →",
      featuredIds,
    },
    steps: {
      eyebrow: "Hogyan működik",
      headA: "HÁROM",
      headB: "LÉPÉS",
      items: [
        { num: "01", title: "Rövid beszélgetés", desc: "15 percben elmondod, hol megy el az idő: ajánlatadás, telefon, árazás. Én megmondom, mit lehet ebből levenni rólad, és mit nem." },
        { num: "02", title: "Kipróbálod a saját anyagodon", desc: "Kivitelezőként egy valódi kiírással ingyen kipróbálhatod. A többi eszköznél a te munkáidra szabott mintán látod, hogyan működne." },
        { num: "03", title: "Beépítem a működésedbe", desc: "Ha megéri, beállítom a te áraidra, folyamataidra és rendszereidre. A döntés mindig a tiéd marad." },
      ],
    },
    paths: {
      eyebrow: "Következő lépés",
      headA: "HOGYAN",
      headB: "KEZDJÜK?",
      sub: "Válaszd azt, ami neked kényelmes. Mindegyik ingyenes, és egyik sem kötelez semmire.",
      call: { tag: "Leggyorsabb", title: "15 perces hívás", desc: "Foglalj egy időpontot, és átbeszéljük, mi segítene a te cégednek.", btn: "Időpontot foglalok →" },
      message: { title: "Írj üzenetet", desc: "Ha inkább írnál: e-mail, Messenger vagy űrlap, ahogy neked kényelmes.", btn: "Üzenetet írok →" },
      trial: { title: "Kivitelező vagy? Ingyenes próba", desc: "Küldj egy valódi kiírást, és megmutatom, mit talál benne. Bizalmasan, kötelezettség nélkül.", btn: "Ingyenes próba →" },
    },
  },
  en: {
    audience: {
      eyebrow: "Which One Is You?",
      headA: "WHICH ONE FITS",
      headB: "YOUR BUSINESS?",
      sub: "Four tools for four kinds of business. Pick the one that sounds like you and I'll show you how it works.",
      cards: [
        { who: "Contractor or manufacturer", title: "Tender Prep", desc: "Reads the tender and drawings, finds the errors and gaps, and drafts your questions before you price.", href: "/services/tender-review", cta: "Take a look →" },
        { who: "Gas, air con or bathroom trade", title: "AI Quoting Assistant", desc: "Customers get an estimate on your website straight away, and you get a filled-in, thought-through enquiry.", href: "/services/ai-estimator", cta: "Take a look →" },
        { who: "Garage", title: "Quote Builder", desc: "Itemised quotes from the VIN: exact parts, labour, finished PDF, at your workshop's prices.", href: "/services/mechanic-quoting", cta: "Take a look →" },
        { who: "Business with lots of calls", title: "AI Receptionist", desc: "Answers the phone, replies from your CRM and logs every call, so nothing gets lost.", href: "/services/ai-receptionist", cta: "Take a look →" },
      ],
      all: "All services →",
    },
    refs: {
      eyebrow: "References",
      headA: "WHO I ALREADY",
      headB: "WORK WITH",
      sub: "A few client reviews and some featured projects. It's a selection, not the full list.",
      dragHint: "Drag sideways",
      featuredTitle: "Featured projects",
      allProjects: "All featured projects →",
      featuredIds,
    },
    steps: {
      eyebrow: "How It Works",
      headA: "THREE",
      headB: "STEPS",
      items: [
        { num: "01", title: "A short call", desc: "In 15 minutes you tell me where the time goes: bidding, phone calls, pricing. I tell you what can come off your plate and what can't." },
        { num: "02", title: "Try it on your own material", desc: "Contractors can try it free on a real tender. For the other tools you see a sample built around your own jobs." },
        { num: "03", title: "I build it into how you work", desc: "If it's worth it, I set it up with your prices, processes and systems. The decision always stays yours." },
      ],
    },
    paths: {
      eyebrow: "Next Step",
      headA: "HOW DO WE",
      headB: "START?",
      sub: "Pick whatever suits you. All of them are free and none of them commit you to anything.",
      call: { tag: "Quickest", title: "15-minute call", desc: "Book a time and we'll talk through what would help your business.", btn: "Book a time →" },
      message: { title: "Send a message", desc: "If you'd rather write: email, Messenger or the form, whichever suits you.", btn: "Write to me →" },
      trial: { title: "Contractor? Free trial", desc: "Send a real tender and I'll show you what it finds. Confidential, no obligation.", btn: "Free trial →" },
    },
  },
};
