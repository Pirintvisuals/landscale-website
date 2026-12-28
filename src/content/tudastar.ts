/**
 * Tudástár: Hungarian-only articles for contractors (kivitelezők, költségvetés-készítők,
 * gyártók). Claude writes every article; Milán only approves. Rules:
 * - Only real numbers (from the anonymous test runs). Never name Garzon or any client.
 * - No invented stories, no invented clients.
 * - Every article opens with a "Röviden" box (tldr), keeps paragraphs short, and has at
 *   least one useful tool (checklist, generator, calculator, comparison table).
 * - Contractor articles end by pointing to /hu/kiiras-ellenorzes and /hu/ingyenes-proba.
 *
 * One file per article in src/content/articles/. Text supports inline links: [text](/path).
 */
import { kiirasEllenorzese } from "@/content/articles/kiiras-ellenorzese";
import { kerdeslevel } from "@/content/articles/kerdeslevel";
import { tervezoiKoltsegvetes } from "@/content/articles/tervezoi-koltsegvetes";
import { potmunka } from "@/content/articles/potmunka";
import { kotber } from "@/content/articles/kotber";
import { arazatlanKoltsegvetes } from "@/content/articles/arazatlan-koltsegvetes";
import { melyikAi } from "@/content/articles/melyik-ai";
import { rezsioradij } from "@/content/articles/rezsioradij";
import { arresHaszonkulcs } from "@/content/articles/arres-haszonkulcs";
import { arajanlatTartalma } from "@/content/articles/arajanlat-tartalma";
import { chatgptPromptok } from "@/content/articles/chatgpt-promptok";
import { helysziniFelmeres } from "@/content/articles/helyszini-felmeres";
import { tercVagyAi } from "@/content/articles/terc-vagy-ai";
import { aiMegbizhatosag } from "@/content/articles/ai-megbizhatosag";
import { egyszeruBejelentes } from "@/content/articles/egyszeru-bejelentes";
import { egysegarKalkulacio } from "@/content/articles/egysegar-kalkulacio";
import { mennyisegszamitas } from "@/content/articles/mennyisegszamitas-tervbol";
import { elsoKozbeszerzes } from "@/content/articles/elso-kozbeszerzes";
import { tervkuldes } from "@/content/articles/tervkuldes-emailben";
import { arkeres } from "@/content/articles/arkeres-alvallalkozotol";
import { utankovetes } from "@/content/articles/ajanlat-utankovetese";
import { forditottAfa } from "@/content/articles/forditott-afa";
import { atadasAtvetel } from "@/content/articles/atadas-atvetel";
import { tervolvasas } from "@/content/articles/tervolvasas-alapok";
import { tercEtalonLeallas } from "@/content/articles/terc-etalon-leallas";
import { aiBevezetese } from "@/content/articles/ai-bevezetese";
import { aiAdatvedelem } from "@/content/articles/ai-adatvedelem";
import { tervolvasoPontossag } from "@/content/articles/tervolvaso-pontossag";
import { arajanlatAiVal } from "@/content/articles/arajanlat-ai-val";
import { aiProgramok } from "@/content/articles/ai-programok-kivitelezoknek";
import { pdfDwgIfc } from "@/content/articles/pdf-dwg-ifc";
import { valtozasok2027 } from "@/content/articles/valtozasok-2027";
import { oradij2027 } from "@/content/articles/oradij-2027";
import { evkezdoLista2027 } from "@/content/articles/evkezdo-lista-2027";
import { wekerlePlusz } from "@/content/articles/wekerle-plusz";

export type Block =
  | { t: "p"; text: string }
  | { t: "h2"; text: string } // also listed in the table of contents
  | { t: "h3"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "tip"; text: string } // one-line takeaway, set large
  | { t: "steps"; items: { title: string; text: string }[] } // numbered cards
  | { t: "table"; head: string[]; rows: string[][]; caption?: string }
  | { t: "checklist"; id: string; title: string; items: string[] } // ticks saved in localStorage
  | { t: "tool"; tool: "letter" | "kotber" | "qty" | "potmunka" | "ai" | "rezsi" | "margin" | "egysegar" | "helyiseg" | "fajlnev" | "afa" }
  | { t: "prompts"; items: { title: string; text: string }[] } // copyable AI prompts
  | { t: "note"; title: string; text: string }
  | { t: "template"; title: string; text: string };

export type Article = {
  slug: string;
  title: string; // H1
  metaTitle: string; // <title>, under ~60 chars before " | Landscale"
  description: string; // meta description, ~150 chars
  excerpt: string; // card text on the index
  keywords: string[];
  published: string; // YYYY-MM-DD
  updated: string;
  readMinutes: number;
  tldr: string[]; // "Röviden" box, 3–4 lines
  featured?: boolean; // shown as the big card at the top of /hu/tudastar
  body: Block[];
  faq: { q: string; a: string }[];
};

export const AUTHOR = { name: "Pirint Milán", url: "https://www.landscale.agency/hu/about" };

export const ARTICLES: Article[] = [
  kiirasEllenorzese,
  kerdeslevel,
  tervezoiKoltsegvetes,
  potmunka,
  kotber,
  arazatlanKoltsegvetes,
  melyikAi,
  rezsioradij,
  arresHaszonkulcs,
  arajanlatTartalma,
  chatgptPromptok,
  helysziniFelmeres,
  tercVagyAi,
  aiMegbizhatosag,
  egyszeruBejelentes,
  egysegarKalkulacio,
  mennyisegszamitas,
  elsoKozbeszerzes,
  tervkuldes,
  arkeres,
  utankovetes,
  forditottAfa,
  atadasAtvetel,
  tervolvasas,
  tercEtalonLeallas,
  aiBevezetese,
  aiAdatvedelem,
  arajanlatAiVal,
  tervolvasoPontossag,
  aiProgramok,
  pdfDwgIfc,
  valtozasok2027,
  oradij2027,
  evkezdoLista2027,
  wekerlePlusz,
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

const fold = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

/** Word stems (first 5 letters of words of 4+ letters) from an article's keywords and title. */
function stems(a: Article): Set<string> {
  const words = fold([a.title, ...a.keywords].join(" ")).match(/[a-z0-9]{4,}/g) ?? [];
  return new Set(words.map((w) => w.slice(0, 5)));
}

/** True if article a links to article b anywhere in its body. */
function linksTo(a: Article, b: Article): boolean {
  return JSON.stringify(a.body).includes(`/hu/tudastar/${b.slug}`);
}

/**
 * The n articles most related to `a`: shared keyword stems, plus a bonus when
 * the two already link to each other. Ties go to the newer article, so fresh
 * articles get linked from older, already-indexed ones.
 */
export function relatedArticles(a: Article, n = 3): Article[] {
  const mine = stems(a);
  return ARTICLES.filter((x) => x.slug !== a.slug)
    .map((x) => {
      let score = 0;
      stems(x).forEach((s) => { if (mine.has(s)) score += 1; });
      if (linksTo(a, x) || linksTo(x, a)) score += 3;
      return { x, score };
    })
    .sort((p, q) => q.score - p.score || q.x.published.localeCompare(p.x.published))
    .slice(0, n)
    .map((p) => p.x);
}

const TOOL_LABELS: Record<string, string> = {
  letter: "Kérdéslevél-készítő",
  kotber: "Kötbér-kalkulátor",
  qty: "Mennyiség-összevető",
  potmunka: "3 kérdéses eligazító",
  ai: "AI-választó",
  rezsi: "Rezsióradíj-kalkulátor",
  margin: "Árrés-kalkulátor",
  egysegar: "Egységár-kalkulátor",
  helyiseg: "Helyiség-kalkulátor",
  fajlnev: "Fájlnév-készítő",
  afa: "Fordított ÁFA eligazító",
};

/** Short labels of the tools in an article, for the cards on the index. */
export function articleTools(a: Article): string[] {
  const out: string[] = [];
  for (const b of a.body) {
    const label = b.t === "tool" ? TOOL_LABELS[b.tool] : b.t === "checklist" ? "Ellenőrzőlista" : b.t === "prompts" ? "Másolható promptok" : b.t === "template" ? "Másolható sablon" : null;
    if (label && !out.includes(label)) out.push(label);
  }
  return out;
}

/** Anchor id for an H2, e.g. "Mit nézz meg árazás előtt?" → "mit-nezz-meg-arazas-elott". */
export function headingId(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
