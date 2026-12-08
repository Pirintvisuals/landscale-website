"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Search, X } from "lucide-react";

/** What the index page hands over per article: small fields only, no body text. */
export type SearchDoc = {
  slug: string;
  title: string;
  excerpt: string;
  keywords: string[];
  tldr: string[];
  headings: { text: string; id: string }[];
  faq: { q: string; a: string }[];
  readMinutes: number;
  tools: string[];
};

const EXAMPLES = ["Mennyi kötbér a szokásos?", "Hogyan számoljak óradíjat?", "Kiváltja az AI a TERC-et?", "Mit kérdezzek vissza a kiírásra?"];

// Words that carry no meaning in a question ("Hogyan számoljak…", "Mi az a…").
const STOP = new Set(
  "a az egy es is de meg nem hogy mi mit mire miert mikor hol hogyan kell lehet van vannak vagy ha akkor ez ezt azt nekem nekunk en te mennyi kit ki sze szerint -e e el ki be fel le ra tol ig nal nel ban ben bol rol ot at et kb pl stb".split(" "),
);

function norm(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}
// Words people type that the articles say differently.
const SYN: Record<string, string> = { milyen: "melyik", mesterseges: "ai", intelligencia: "ai" };
function tokens(s: string) {
  return norm(s).split(/[^a-z0-9]+/).filter((w) => w.length > 1 && !STOP.has(w)).map((w) => SYN[w] ?? w);
}

/**
 * Hungarian adds suffixes ("kötbért", "kötbérről"), so two words match when they share
 * a long enough start: at least 4 letters and most of the shorter word.
 */
function wordMatch(q: string, w: string) {
  if (q === w) return true;
  const min = Math.min(q.length, w.length);
  if (min < 3) return false;
  if (min === 3) return w.startsWith(q);
  let i = 0;
  while (i < min && q[i] === w[i]) i++;
  return i >= Math.max(4, Math.ceil(min * 0.75));
}

type Field = { text: string; weight: number; hit?: { label: string; href: string } };

function fieldsOf(d: SearchDoc): Field[] {
  const base = `/hu/tudastar/${d.slug}`;
  return [
    { text: d.title, weight: 6 },
    { text: d.keywords.join(" "), weight: 5 },
    ...d.faq.map((f) => ({ text: f.q, weight: 4, hit: { label: f.q, href: `${base}#gyik` } })),
    ...d.headings.map((h) => ({ text: h.text, weight: 3, hit: { label: h.text, href: `${base}#${h.id}` } })),
    { text: d.excerpt, weight: 2 },
    ...d.tldr.map((t) => ({ text: t, weight: 2 })),
    { text: d.tools.join(" "), weight: 2 },
    ...d.faq.map((f) => ({ text: f.a, weight: 1, hit: { label: f.q, href: `${base}#gyik` } })),
  ];
}

type Result = { doc: SearchDoc; score: number; hit?: { label: string; href: string } };

function search(docs: { doc: SearchDoc; fields: { words: string[]; f: Field }[] }[], query: string): Result[] {
  const qs = tokens(query);
  if (!qs.length) return [];
  const out: Result[] = [];
  for (const { doc, fields } of docs) {
    let score = 0;
    let matched = 0;
    let best: { s: number; hit?: Field["hit"] } = { s: 0 };
    for (const q of qs) {
      let top = 0;
      let count = 0;
      for (const { words, f } of fields) {
        if (!words.some((w) => wordMatch(q, w))) continue;
        count++;
        if (f.weight > top) top = f.weight;
      }
      // Tie-break: an article that keeps coming back to the word is more about it.
      if (top) { score += top + Math.min(count, 10) * 0.1; matched++; }
    }
    if (!matched) continue;
    // Reward articles that match all the words of the question, not just one.
    score *= matched / qs.length;
    // The section or FAQ question that matches the most query words is shown as the answer.
    for (const { words, f } of fields) {
      if (!f.hit) continue;
      const s = qs.filter((q) => words.some((w) => wordMatch(q, w))).length * f.weight;
      if (s > best.s) best = { s, hit: f.hit };
    }
    out.push({ doc, score, hit: best.hit });
  }
  return out.sort((a, b) => b.score - a.score).slice(0, 6);
}

/** Search box for /hu/tudastar. With an empty box it shows the normal article list (children). */
export function TudastarSearch({ docs, children }: { docs: SearchDoc[]; children: ReactNode }) {
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const prepared = useMemo(
    () => docs.map((doc) => ({ doc, fields: fieldsOf(doc).map((f) => ({ f, words: tokens(f.text) })) })),
    [docs],
  );
  const results = useMemo(() => search(prepared, q), [prepared, q]);

  // ?q= in the link opens the page with a search already typed in (shareable).
  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("q");
    if (p) setQ(p);
  }, []);
  useEffect(() => {
    const url = new URL(window.location.href);
    if (q.trim()) url.searchParams.set("q", q); else url.searchParams.delete("q");
    window.history.replaceState(null, "", url);
  }, [q]);

  const active = q.trim().length > 0;

  return (
    <>
      <div className="mb-12">
        <label htmlFor="tudastar-kereso" className="sr-only">Keresés a Tudástárban</label>
        <div className="relative max-w-3xl">
          <Search size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-gold pointer-events-none" aria-hidden="true" />
          <input
            ref={input}
            id="tudastar-kereso"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Írd be a kérdésed, pl. mennyi kötbér a szokásos?"
            autoComplete="off"
            className="w-full rounded-full border border-gold/35 focus:border-gold bg-[#111111] pl-14 pr-14 py-4 md:py-5 font-inter text-base md:text-lg text-cream placeholder:text-cream/35 outline-none transition-colors [&::-webkit-search-cancel-button]:hidden"
          />
          {active && (
            <button
              type="button"
              onClick={() => { setQ(""); input.current?.focus(); }}
              aria-label="Keresés törlése"
              className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center text-cream/60 hover:text-gold transition-colors"
            >
              <X size={18} />
            </button>
          )}
        </div>
        {!active && (
          <div className="flex flex-wrap items-center gap-2 mt-4">
            <span className="font-inter text-xs text-cream/40 mr-1">Például:</span>
            {EXAMPLES.map((e) => (
              <button key={e} type="button" onClick={() => setQ(e)} className="font-inter text-xs text-cream/65 border border-white/[0.1] hover:border-gold/50 hover:text-gold rounded-full px-3 py-1.5 transition-colors">
                {e}
              </button>
            ))}
          </div>
        )}
      </div>

      {!active ? (
        children
      ) : (
        <div aria-live="polite">
          <p className="font-inter text-sm text-cream/50 mb-6">
            {results.length ? `${results.length} cikk válaszol erre` : "Erre még nincs cikkünk."}
          </p>
          {results.length ? (
            <ul className="grid gap-4">
              {results.map(({ doc, hit }) => (
                <li key={doc.slug}>
                  <Link href={hit?.href ?? `/hu/tudastar/${doc.slug}`} className="group block rounded-3xl border border-white/[0.07] hover:border-gold/45 bg-[#111111] p-6 md:p-7 transition-colors">
                    <h2 className="font-grotesk font-bold text-xl text-cream group-hover:text-gold transition-colors mb-2 leading-snug">{doc.title}</h2>
                    {hit && (
                      <p className="font-inter text-sm text-gold/85 mb-2">
                        <span className="text-cream/45">Erre válaszol: </span>{hit.label}
                      </p>
                    )}
                    <p className="font-inter text-sm text-text-muted leading-relaxed mb-3">{doc.excerpt}</p>
                    <span className="font-grotesk font-semibold text-sm text-gold/60 group-hover:text-gold transition-colors">
                      {doc.readMinutes} perc olvasás{doc.tools.length ? ` · Eszköz: ${doc.tools.join(" · ")}` : ""} →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-3xl border border-gold/30 bg-gold/[0.05] p-7 max-w-3xl">
              <p className="font-inter text-cream/80 leading-relaxed">
                Próbáld más szavakkal, vagy írd meg nekem a kérdést, és lehet, hogy abból lesz a következő cikk.{" "}
                <Link href="/hu/contact" className="text-gold underline underline-offset-4 hover:text-bright-gold">Kérdezz tőlem</Link>
              </p>
            </div>
          )}
        </div>
      )}
    </>
  );
}
