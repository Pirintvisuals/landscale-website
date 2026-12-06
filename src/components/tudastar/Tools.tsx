"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Check, Copy, Plus, RotateCcw, Trash2 } from "lucide-react";
import { Rich } from "@/components/tudastar/Rich";

/* ───────────────────────── shared bits ───────────────────────── */

function ToolFrame({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <section className="my-12 rounded-3xl border border-gold/35 bg-[#0F0F0F] overflow-hidden not-prose">
      <header className="px-6 md:px-8 pt-6 pb-5 border-b border-white/[0.06] bg-gold/[0.04]">
        <p className="font-grotesk text-[10px] font-bold uppercase tracking-[0.22em] text-gold mb-1.5">{label}</p>
        <h3 className="font-grotesk font-bold text-xl text-cream tracking-tight">{title}</h3>
      </header>
      <div className="p-6 md:p-8">{children}</div>
    </section>
  );
}

const inputCls =
  "w-full bg-[#0A0A0A] border border-white/[0.1] focus:border-gold/60 outline-none rounded-xl px-3.5 py-2.5 font-inter text-[15px] text-cream placeholder:text-cream/25 transition-colors";
const labelCls = "block font-grotesk text-[11px] font-semibold uppercase tracking-[0.14em] text-cream/50 mb-1.5";

function CopyButton({ text, label = "Másolás" }: { text: string; label?: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try { await navigator.clipboard.writeText(text); setOk(true); setTimeout(() => setOk(false), 1800); } catch { /* clipboard blocked */ }
      }}
      className="inline-flex items-center gap-2 bg-gold text-deep-black font-grotesk font-bold text-sm px-5 py-2.5 rounded-full hover:bg-bright-gold transition-colors"
    >
      {ok ? <Check size={15} strokeWidth={3} /> : <Copy size={15} />} {ok ? "Kimásolva" : label}
    </button>
  );
}

const huf = (n: number) => `${Math.round(n).toLocaleString("hu-HU")} Ft`;
const num = (s: string) => {
  const v = parseFloat(s.replace(/\s/g, "").replace(",", "."));
  return Number.isFinite(v) ? v : 0;
};

/* ───────────────────────── 1. Checklist ───────────────────────── */

/** Tickable checklist. Ticks are saved in this browser (localStorage), per checklist id. */
export function Checklist({ id, title, items }: { id: string; title: string; items: string[] }) {
  const key = `landscale-checklist:${id}`;
  const [done, setDone] = useState<boolean[]>(() => items.map(() => false));

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) ?? "null");
      if (Array.isArray(saved) && saved.length === items.length) setDone(saved.map(Boolean));
    } catch { /* ignore */ }
  }, [key, items.length]);

  const save = (next: boolean[]) => {
    setDone(next);
    try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* ignore */ }
  };
  const count = done.filter(Boolean).length;

  return (
    <ToolFrame label="Ellenőrzőlista · pipáld ki" title={title}>
      <div className="flex items-center gap-4 mb-6">
        <div className="flex-1 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
          <div className="h-full bg-gold transition-all duration-500" style={{ width: `${(count / items.length) * 100}%` }} />
        </div>
        <span className="font-grotesk font-bold text-sm text-gold tabular-nums">{count}/{items.length}</span>
      </div>
      <ul className="space-y-2.5">
        {items.map((item, i) => (
          <li key={item}>
            <label className={`flex items-start gap-3.5 rounded-xl border px-4 py-3.5 cursor-pointer transition-colors ${done[i] ? "border-gold/30 bg-gold/[0.05]" : "border-white/[0.07] hover:border-gold/30"}`}>
              <input type="checkbox" className="sr-only" checked={done[i]} onChange={() => save(done.map((v, j) => (j === i ? !v : v)))} />
              <span className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center flex-shrink-0 transition-colors ${done[i] ? "bg-gold border-gold" : "border-cream/30"}`} aria-hidden="true">
                {done[i] && <Check size={13} strokeWidth={3.5} className="text-deep-black" />}
              </span>
              <span className={`font-inter text-[15px] leading-relaxed ${done[i] ? "text-cream/45 line-through decoration-gold/40" : "text-cream/85"}`}><Rich text={item} /></span>
            </label>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center justify-between gap-3 mt-5">
        <p className="font-inter text-xs text-cream/40">{count === items.length ? "Kész, mehet az árazás." : "A pipák ebben a böngészőben megmaradnak."}</p>
        <button type="button" onClick={() => save(items.map(() => false))} className="inline-flex items-center gap-1.5 font-grotesk text-xs font-semibold text-cream/50 hover:text-gold transition-colors">
          <RotateCcw size={13} /> Újrakezdés
        </button>
      </div>
    </ToolFrame>
  );
}

/* ───────────────────────── 2. Question letter builder ───────────────────────── */

type Q = { ref: string; text: string };

const Q_PRESETS: { label: string; q: Q }[] = [
  { label: "Elírt mértékegység", q: { ref: "Tételjegyzék, __. tétel", text: "A tételben __ cm szerepel, a műszaki leírás szerint a megengedett érték __ mm. Kérjük, erősítsék meg a helyes értéket." } },
  { label: "Hiányzó melléklet", q: { ref: "Műszaki leírás, __. oldal", text: "A szöveg hivatkozik a __. számú mellékletre, amely nem szerepel a kiadott dokumentumok között. Kérjük, küldjék meg." } },
  { label: "Eltérő darabszám", q: { ref: "Tervrajz __ / Tételjegyzék __. tétel", text: "A tervrajzon __ db, a tételjegyzékben __ db szerepel. Kérjük, jelöljék meg, melyik mennyiség az irányadó." } },
  { label: "Hiányzó adat", q: { ref: "Tételjegyzék, __. tétel", text: "A tétel nem adja meg a(z) __ (pl. felületkezelés, anyagminőség). Kérjük, adják meg a kért értéket." } },
  { label: "Mi tartozik a tételbe?", q: { ref: "Tételjegyzék, __. tétel", text: "Kérjük, erősítsék meg, hogy a tétel tartalmazza-e a szállítást, a beépítést és a bontást, vagy ezeket külön kell árazni." } },
];

export function LetterBuilder() {
  const [project, setProject] = useState("");
  const [to, setTo] = useState("");
  const [sender, setSender] = useState("");
  const [qs, setQs] = useState<Q[]>([Q_PRESETS[0].q, Q_PRESETS[2].q]);

  const letter = useMemo(() => {
    const p = project.trim() || "[projekt / eljárás neve]";
    const lines = qs
      .filter((q) => q.text.trim())
      .map((q, i) => `${i + 1}. ${q.ref.trim() ? `[${q.ref.trim()}] – ` : ""}${q.text.trim()}`);
    return [
      `Tárgy: Kiegészítő tájékoztatás kérése – ${p}`,
      "",
      `Tisztelt ${to.trim() || "Ajánlatkérő"}!`,
      "",
      `A(z) ${p} ajánlatkérési dokumentációjának átnézése során az alábbi pontok tisztázását kérjük, hogy megalapozott ajánlatot tudjunk adni.`,
      "",
      ...lines.flatMap((l) => [l, ""]),
      "Válaszukat előre is köszönjük.",
      "",
      "Üdvözlettel:",
      sender.trim() || "[név, cég, elérhetőség]",
    ].join("\n");
  }, [project, to, sender, qs]);

  const setQ = (i: number, patch: Partial<Q>) => setQs((all) => all.map((q, j) => (j === i ? { ...q, ...patch } : q)));

  return (
    <ToolFrame label="Eszköz · kérdéslevél-készítő" title="Rakd össze a saját kérdéslevelidet">
      <div className="grid sm:grid-cols-3 gap-4 mb-7">
        <div><label className={labelCls} htmlFor="lb-project">Projekt / eljárás</label><input id="lb-project" className={inputCls} value={project} onChange={(e) => setProject(e.target.value)} placeholder="pl. Iskola bútorzat 2027" /></div>
        <div><label className={labelCls} htmlFor="lb-to">Címzett</label><input id="lb-to" className={inputCls} value={to} onChange={(e) => setTo(e.target.value)} placeholder="Ajánlatkérő" /></div>
        <div><label className={labelCls} htmlFor="lb-sender">Aláírás</label><input id="lb-sender" className={inputCls} value={sender} onChange={(e) => setSender(e.target.value)} placeholder="Név, cég, telefon" /></div>
      </div>

      <p className={labelCls}>Kérdések</p>
      <div className="space-y-3 mb-4">
        {qs.map((q, i) => (
          <div key={i} className="rounded-2xl border border-white/[0.08] p-4 bg-[#0A0A0A]">
            <div className="flex items-center gap-3 mb-2.5">
              <span className="font-grotesk font-bold text-gold text-sm w-6">{i + 1}.</span>
              <input className={`${inputCls} py-2 text-sm`} value={q.ref} onChange={(e) => setQ(i, { ref: e.target.value })} placeholder="Hol? pl. Tételjegyzék, 23. tétel" aria-label={`${i + 1}. kérdés helye`} />
              <button type="button" onClick={() => setQs((all) => all.filter((_, j) => j !== i))} className="p-2 text-cream/35 hover:text-[#D9675F] transition-colors" aria-label={`${i + 1}. kérdés törlése`}><Trash2 size={16} /></button>
            </div>
            <textarea className={`${inputCls} text-sm min-h-[72px] resize-y`} value={q.text} onChange={(e) => setQ(i, { text: e.target.value })} placeholder="Mi az ellentmondás, és mit kérsz?" aria-label={`${i + 1}. kérdés szövege`} />
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 mb-8">
        <span className="font-inter text-xs text-cream/40 self-center mr-1">Új kérdés:</span>
        {Q_PRESETS.map((p) => (
          <button key={p.label} type="button" onClick={() => setQs((all) => [...all, { ...p.q }])}
            className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 text-gold/85 hover:bg-gold/10 font-grotesk text-xs font-semibold px-3.5 py-1.5 transition-colors">
            <Plus size={12} /> {p.label}
          </button>
        ))}
        <button type="button" onClick={() => setQs((all) => [...all, { ref: "", text: "" }])}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 text-cream/60 hover:border-gold/40 font-grotesk text-xs font-semibold px-3.5 py-1.5 transition-colors">
          <Plus size={12} /> Üres
        </button>
      </div>

      <p className={labelCls}>A kész levél</p>
      <pre className="font-inter text-[14px] text-cream/80 leading-relaxed whitespace-pre-wrap rounded-2xl border border-white/[0.08] bg-[#0A0A0A] p-5 mb-4 max-h-[420px] overflow-auto">{letter}</pre>
      <div className="flex flex-wrap items-center gap-4">
        <CopyButton text={letter} label="Levél másolása" />
        <p className="font-inter text-xs text-cream/40">A __ helyekre írd be a saját számaidat. Semmit nem küldünk el, minden a böngésződben marad.</p>
      </div>
    </ToolFrame>
  );
}

/* ───────────────────────── 3. Kötbér calculator ───────────────────────── */

export function KotberCalc() {
  const [fee, setFee] = useState("40 000 000");
  const [base, setBase] = useState("");
  const [rate, setRate] = useState("0,5");
  const [cap, setCap] = useState("15");
  const [days, setDays] = useState("20");
  const [margin, setMargin] = useState("10");

  const r = useMemo(() => {
    const f = num(fee);
    const b = base.trim() ? num(base) : f;
    const daily = (b * num(rate)) / 100;
    const capAmt = num(cap) > 0 ? (b * num(cap)) / 100 : Infinity;
    const total = Math.min(daily * num(days), capAmt);
    const profit = (f * num(margin)) / 100;
    return {
      daily,
      total,
      capped: daily * num(days) > capAmt,
      capDays: daily > 0 && capAmt !== Infinity ? Math.ceil(capAmt / daily) : null,
      profitDays: daily > 0 && profit > 0 ? Math.ceil(profit / daily) : null,
      shareOfProfit: profit > 0 ? (total / profit) * 100 : null,
    };
  }, [fee, base, rate, cap, days, margin]);

  const field = (id: string, label: string, v: string, set: (s: string) => void, suffix: string, hint?: string) => (
    <div>
      <label className={labelCls} htmlFor={id}>{label}</label>
      <div className="relative">
        <input id={id} inputMode="decimal" className={`${inputCls} pr-14`} value={v} onChange={(e) => set(e.target.value)} placeholder={hint} />
        <span className="absolute right-3.5 top-1/2 -translate-y-1/2 font-inter text-xs text-cream/40">{suffix}</span>
      </div>
    </div>
  );

  return (
    <ToolFrame label="Eszköz · kötbér-kalkulátor" title="Mennyibe kerül egy csúszás?">
      <div className="grid sm:grid-cols-2 gap-4 mb-7">
        {field("kc-fee", "Nettó vállalkozói díj", fee, setFee, "Ft")}
        {field("kc-base", "Kötbér alapja (ha más)", base, setBase, "Ft", "üres = a teljes díj")}
        {field("kc-rate", "Napi kötbér", rate, setRate, "%/nap")}
        {field("kc-cap", "Felső határ", cap, setCap, "%", "0 = nincs")}
        {field("kc-days", "Késés", days, setDays, "nap")}
        {field("kc-margin", "A te hasznod a munkán", margin, setMargin, "%")}
      </div>
      <div className="grid sm:grid-cols-3 gap-3">
        <div className="rounded-2xl border border-white/[0.08] bg-[#0A0A0A] p-5">
          <p className="font-inter text-xs text-cream/50 mb-1.5">Naponta</p>
          <p className="font-grotesk font-bold text-xl text-cream tabular-nums">{huf(r.daily)}</p>
        </div>
        <div className="rounded-2xl border border-gold/40 bg-gold/[0.06] p-5">
          <p className="font-inter text-xs text-cream/50 mb-1.5">Összesen {num(days)} nap után{r.capped ? " (plafon)" : ""}</p>
          <p className="font-grotesk font-bold text-xl text-gold tabular-nums">{huf(r.total)}</p>
        </div>
        <div className={`rounded-2xl border p-5 ${r.shareOfProfit !== null && r.shareOfProfit >= 100 ? "border-[#D9675F]/50 bg-[#D9675F]/[0.07]" : "border-white/[0.08] bg-[#0A0A0A]"}`}>
          <p className="font-inter text-xs text-cream/50 mb-1.5">A hasznodból ennyit visz el</p>
          <p className={`font-grotesk font-bold text-xl tabular-nums ${r.shareOfProfit !== null && r.shareOfProfit >= 100 ? "text-[#D9675F]" : "text-cream"}`}>
            {r.shareOfProfit === null ? "–" : `${Math.round(r.shareOfProfit)}%`}
          </p>
        </div>
      </div>
      <ul className="mt-5 space-y-1.5 font-inter text-sm text-cream/65">
        {r.profitDays !== null && <li>→ <strong className="text-cream">{r.profitDays} nap</strong> késés után a kötbér eléri a teljes hasznodat.</li>}
        {r.capDays !== null && <li>→ A felső határt <strong className="text-cream">{r.capDays} nap</strong> után éri el.</li>}
        {r.capDays === null && num(cap) === 0 && <li className="text-[#D9675F]">→ Nincs felső határ: a kötbér a késéssel korlát nélkül nő.</li>}
      </ul>
      <p className="font-inter text-xs text-cream/35 mt-5">Egyszerűsített számítás tájékoztatásul. A pontos kötbért a szerződés szövege határozza meg.</p>
    </ToolFrame>
  );
}

/* ───────────────────────── 4. Quantity comparison ───────────────────────── */

type Row = { item: string; unit: string; budget: string; plan: string };

const EXAMPLE_ROWS: Row[] = [
  { item: "Padlóburkolat, nappali", unit: "m²", budget: "38,5", plan: "38,9" },
  { item: "Padlószigetelés, kamra", unit: "m²", budget: "", plan: "6,2" },
  { item: "Belső ajtó 90×210", unit: "db", budget: "7", plan: "8" },
];

export function QtyCompare() {
  const [rows, setRows] = useState<Row[]>(EXAMPLE_ROWS);
  const [tol, setTol] = useState("2");

  const status = (r: Row) => {
    const b = num(r.budget), p = num(r.plan);
    if (!r.plan.trim() && !r.budget.trim()) return { key: "empty" as const, diff: 0, pct: 0 };
    if (b === 0 && p > 0) return { key: "missing" as const, diff: p, pct: 100 };
    const diff = p - b;
    const pct = b ? (diff / b) * 100 : 0;
    return { key: Math.abs(pct) <= num(tol) ? ("ok" as const) : ("diff" as const), diff, pct };
  };
  const BADGE = {
    ok: { t: "Egyezik", c: "text-gold border-gold/40 bg-gold/[0.07]" },
    diff: { t: "Eltér", c: "text-cream border-cream/30 bg-cream/[0.06]" },
    missing: { t: "Hiányzik", c: "text-[#D9675F] border-[#D9675F]/45 bg-[#D9675F]/[0.08]" },
    empty: { t: "–", c: "text-cream/30 border-white/10" },
  };
  const setRow = (i: number, patch: Partial<Row>) => setRows((all) => all.map((r, j) => (j === i ? { ...r, ...patch } : r)));

  const tsv = useMemo(() => {
    const head = ["Tétel", "Egység", "Költségvetés", "Terv", "Eltérés", "Állapot"].join("\t");
    return [head, ...rows.map((r) => {
      const s = status(r);
      return [r.item, r.unit, r.budget, r.plan, s.key === "empty" ? "" : s.diff.toLocaleString("hu-HU", { maximumFractionDigits: 2 }), BADGE[s.key].t].join("\t");
    })].join("\n");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rows, tol]);

  const cell = "bg-transparent border-b border-white/[0.08] focus:border-gold/60 outline-none px-1 py-1.5 font-inter text-sm text-cream w-full";

  return (
    <ToolFrame label="Eszköz · mennyiség-összevetés" title="Költségvetés vagy terv: hol tér el?">
      <p className="font-inter text-sm text-cream/55 mb-5">Írd be a tételt, a költségvetés mennyiségét és a tervből mért mennyiséget. A példa sorokat írd át vagy töröld.</p>
      <div className="overflow-x-auto -mx-2">
        <table className="w-full min-w-[620px] text-left">
          <thead>
            <tr className="font-grotesk text-[10px] uppercase tracking-[0.14em] text-cream/45">
              <th className="px-2 pb-2 font-semibold w-[34%]">Tétel</th>
              <th className="px-2 pb-2 font-semibold w-[9%]">Egys.</th>
              <th className="px-2 pb-2 font-semibold w-[14%]">Költségv.</th>
              <th className="px-2 pb-2 font-semibold w-[14%]">Terv</th>
              <th className="px-2 pb-2 font-semibold w-[13%]">Eltérés</th>
              <th className="px-2 pb-2 font-semibold">Állapot</th>
              <th className="w-8" />
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => {
              const s = status(r);
              return (
                <tr key={i}>
                  <td className="px-2"><input className={cell} value={r.item} onChange={(e) => setRow(i, { item: e.target.value })} aria-label="Tétel" /></td>
                  <td className="px-2"><input className={cell} value={r.unit} onChange={(e) => setRow(i, { unit: e.target.value })} aria-label="Egység" /></td>
                  <td className="px-2"><input className={cell} inputMode="decimal" value={r.budget} onChange={(e) => setRow(i, { budget: e.target.value })} aria-label="Mennyiség a költségvetésben" /></td>
                  <td className="px-2"><input className={cell} inputMode="decimal" value={r.plan} onChange={(e) => setRow(i, { plan: e.target.value })} aria-label="Mennyiség a tervből" /></td>
                  <td className="px-2 font-inter text-sm tabular-nums text-cream/75">
                    {s.key === "empty" ? "" : `${s.diff > 0 ? "+" : ""}${s.diff.toLocaleString("hu-HU", { maximumFractionDigits: 2 })}`}
                    {s.key === "diff" && <span className="text-cream/40 text-xs"> ({Math.round(s.pct)}%)</span>}
                  </td>
                  <td className="px-2 py-2"><span className={`inline-block rounded-full border px-2.5 py-0.5 font-grotesk text-[11px] font-bold ${BADGE[s.key].c}`}>{BADGE[s.key].t}</span></td>
                  <td><button type="button" onClick={() => setRows((all) => all.filter((_, j) => j !== i))} className="p-1.5 text-cream/30 hover:text-[#D9675F]" aria-label="Sor törlése"><Trash2 size={14} /></button></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center gap-4 mt-5">
        <button type="button" onClick={() => setRows((all) => [...all, { item: "", unit: "", budget: "", plan: "" }])}
          className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 text-gold font-grotesk text-sm font-semibold px-4 py-2 hover:bg-gold/10 transition-colors">
          <Plus size={14} /> Új sor
        </button>
        <CopyButton text={tsv} label="Másolás Excelbe" />
        <label className="flex items-center gap-2 font-inter text-xs text-cream/50 ml-auto">
          Tűrés
          <input className="w-12 bg-[#0A0A0A] border border-white/[0.1] rounded-lg px-2 py-1 text-cream text-xs" inputMode="decimal" value={tol} onChange={(e) => setTol(e.target.value)} aria-label="Tűrés százalékban" />
          %
        </label>
      </div>
    </ToolFrame>
  );
}

/* ───────────────────────── 5. Pótmunka vagy többletmunka? ───────────────────────── */

export function PotmunkaCheck() {
  const [onPlan, setOnPlan] = useState<boolean | null>(null);
  const [inBudget, setInBudget] = useState<boolean | null>(null);
  const [askedLater, setAskedLater] = useState<boolean | null>(null);

  const result = useMemo(() => {
    if (onPlan === true && inBudget === true) return { tone: "gold", title: "Ez a szerződéses munka része", text: "Szerepelt a dokumentációban és az árban is. Ezt a vállalási ár fedezi, külön díj nem jár érte." };
    if (onPlan === true && inBudget === false) return { tone: "red", title: "Valószínűleg többletmunka", text: "Benne volt a szerződés tárgyában, de kimaradt az árból (Ptk. 6:244. § (1)). Átalánydíjnál főszabály szerint nem jár érte külön díj. Jelezd írásban azonnal, nézd meg a dokumentumok elsőbbségi sorrendjét, és kérdezz jogászt." };
    if (onPlan === false && askedLater === true) return { tone: "gold", title: "Valószínűleg pótmunka", text: "A megrendelő a szerződés után kérte (Ptk. 6:244. § (2)). Az ellenértékét főszabály szerint ő fizeti. Rögzítsd írásban a megrendelést és az árat, mielőtt elkezded." };
    if (onPlan === false && askedLater === false) return { tone: "cream", title: "Nem egyértelmű", text: "Nem volt a dokumentációban, és senki nem rendelte meg külön. Ilyen lehet például egy előre nem látható körülmény, amire a Ptk. 6:245. §-a külön szabályt ad. Itt mindenképp kérdezz jogászt, és dokumentálj mindent." };
    return null;
  }, [onPlan, inBudget, askedLater]);

  const Ask = ({ q, v, set }: { q: string; v: boolean | null; set: (b: boolean) => void }) => (
    <div className="mb-5">
      <p className="font-inter text-[15px] text-cream/85 mb-2.5">{q}</p>
      <div className="flex gap-2">
        {[true, false].map((b) => (
          <button key={String(b)} type="button" onClick={() => set(b)} aria-pressed={v === b}
            className={`rounded-full px-5 py-2 font-grotesk text-sm font-semibold border transition-colors ${v === b ? "bg-gold text-deep-black border-gold" : "border-white/15 text-cream/70 hover:border-gold/50"}`}>
            {b ? "Igen" : "Nem"}
          </button>
        ))}
      </div>
    </div>
  );

  const tone = result?.tone === "red" ? "border-[#D9675F]/50 bg-[#D9675F]/[0.07]" : result?.tone === "gold" ? "border-gold/45 bg-gold/[0.06]" : "border-white/15 bg-white/[0.03]";

  return (
    <ToolFrame label="Eszköz · 3 kérdés" title="Pótmunka vagy többletmunka?">
      <Ask q="1. Szerepelt a munka a terveken vagy a műszaki leírásban, amikor árat adtál?" v={onPlan} set={(b) => { setOnPlan(b); setInBudget(null); setAskedLater(null); }} />
      {onPlan === true && <Ask q="2. Benne volt a beárazott költségvetésben, a teljes mennyiséggel?" v={inBudget} set={setInBudget} />}
      {onPlan === false && <Ask q="2. A megrendelő a szerződéskötés után kérte (például tervmódosítás miatt)?" v={askedLater} set={setAskedLater} />}
      {result && (
        <div className={`rounded-2xl border p-5 mt-2 ${tone}`}>
          <p className="font-grotesk font-bold text-lg text-cream mb-1.5">{result.title}</p>
          <p className="font-inter text-sm text-cream/75 leading-relaxed">{result.text}</p>
        </div>
      )}
      <p className="font-inter text-xs text-cream/35 mt-5">Egyszerűsített eligazítás, nem jogi tanács.</p>
    </ToolFrame>
  );
}

/* ───────────────────────── 6. AI picker ───────────────────────── */

type Use = "write" | "docs" | "google" | "excel" | "images" | "agent";
type Budget = "0" | "low" | "mid" | "high";

const USES: { k: Use; label: string }[] = [
  { k: "write", label: "E-mailek, levelek, ajánlatszövegek" },
  { k: "docs", label: "Hosszú kiírások, szerződések átnézése" },
  { k: "google", label: "Gmailben, Google Drive-ban dolgozom" },
  { k: "excel", label: "Táblázatok, számolás, Excel" },
  { k: "images", label: "Fotók, tervek, képek értelmezése" },
  { k: "agent", label: "Asszisztens, ami több lépést magától elvégez" },
];
const BUDGETS: { k: Budget; label: string }[] = [
  { k: "0", label: "0 Ft" },
  { k: "low", label: "kb. 2–4 ezer Ft" },
  { k: "mid", label: "kb. 7–10 ezer Ft" },
  { k: "high", label: "40 ezer Ft felett" },
];

function pickAi(use: Use, budget: Budget, team: boolean) {
  const g = use === "google";
  const heavy = use === "docs" || use === "agent";
  let pick: { name: string; price: string; why: string };
  if (budget === "0") {
    pick = g
      ? { name: "Gemini (ingyenes)", price: "0 Ft", why: "Ha eleve Google-fiókkal dolgozol, ez a legkényelmesebb kezdés. A napi keret szűkebb, de kipróbálásra bőven elég." }
      : { name: "ChatGPT (ingyenes)", price: "0 Ft", why: "A legismertebb, a legtöbb leírás és példa erre készül. Rövid levelekre és kérdésekre elég, hosszabb munkánál hamar eléred a korlátot." };
  } else if (budget === "low") {
    pick = g
      ? { name: "Google AI Plus", price: "1 890 Ft/hó", why: "Olcsó belépő a Gemini fizetős részébe, a Google-alkalmazásaidban is segít." }
      : { name: "ChatGPT Go", price: "8 $/hó", why: "Több üzenet és fájlfeltöltés, mint ingyen, a ChatGPT minden alapfunkciójával." };
  } else if (budget === "mid") {
    pick = heavy
      ? { name: "Claude Pro", price: "20 $/hó (éves fizetéssel kb. 17 $)", why: "Hosszú dokumentumoknál és összetett, több lépéses munkánál szerintem ez a legerősebb. Fájlokat, táblázatokat is elkészít, és rá tudod kötni a levelezésedre, naptáradra." }
      : g
        ? { name: "Google AI Pro", price: "8 790 Ft/hó", why: "A Gemini erősebb modelljei, és a Gmailben, Docsban, Táblázatokban is ott van. Tárhely is jár hozzá." }
        : { name: "ChatGPT Plus", price: "20 $/hó", why: "Mindenes: jól ír, képeket elemez és készít, Excelt értelmez, és hanggal is lehet vele beszélni." };
  } else {
    pick = heavy
      ? { name: "Claude Max", price: "100 $/hó-tól", why: "Ha naponta sokat dolgoztatod, és ténylegesen munkát adsz át neki (dokumentumok, ajánlatok, ismétlődő feladatok), a Max a Pro többszörös keretét adja." }
      : g
        ? { name: "Google AI Ultra", price: "35 990 Ft/hó-tól", why: "A Google legerősebb modelljei a legnagyobb kerettel. Csak akkor éri meg, ha tényleg egész nap használod." }
        : { name: "ChatGPT Pro", price: "100 $/hó-tól", why: "Nagyobb keret és a legerősebb modellek. A legtöbb cégnek a Plus is elég, ezt akkor válaszd, ha a Plus keretét rendszeresen kifutod." };
  }
  const teamNote = team
    ? "Csapatban nézd az üzleti csomagokat (ChatGPT Business, Claude Team: kb. 25 $/fő/hó havi fizetéssel). Ezeknél alapból nem tanítanak a céges adataidon, és közös a számlázás."
    : null;
  return { ...pick, teamNote };
}

export function AiPicker() {
  const [use, setUse] = useState<Use | null>(null);
  const [budget, setBudget] = useState<Budget | null>(null);
  const [team, setTeam] = useState<boolean | null>(null);
  const r = use && budget && team !== null ? pickAi(use, budget, team) : null;

  const chip = (active: boolean) =>
    `rounded-full px-4 py-2 font-inter text-sm border text-left transition-colors ${active ? "bg-gold text-deep-black border-gold font-semibold" : "border-white/15 text-cream/75 hover:border-gold/50"}`;

  return (
    <ToolFrame label="Eszköz · AI-választó" title="Melyik AI-t érdemes választanod?">
      <p className={labelCls}>1. Mire használnád leginkább?</p>
      <div className="flex flex-wrap gap-2 mb-6">
        {USES.map((u) => <button key={u.k} type="button" aria-pressed={use === u.k} onClick={() => setUse(u.k)} className={chip(use === u.k)}>{u.label}</button>)}
      </div>
      <p className={labelCls}>2. Mennyit költenél rá havonta?</p>
      <div className="flex flex-wrap gap-2 mb-6">
        {BUDGETS.map((b) => <button key={b.k} type="button" aria-pressed={budget === b.k} onClick={() => setBudget(b.k)} className={chip(budget === b.k)}>{b.label}</button>)}
      </div>
      <p className={labelCls}>3. Egyedül használnád, vagy a csapat is?</p>
      <div className="flex flex-wrap gap-2 mb-2">
        <button type="button" aria-pressed={team === false} onClick={() => setTeam(false)} className={chip(team === false)}>Egyedül</button>
        <button type="button" aria-pressed={team === true} onClick={() => setTeam(true)} className={chip(team === true)}>Csapatban</button>
      </div>
      {r ? (
        <div className="rounded-2xl border border-gold/45 bg-gold/[0.06] p-6 mt-6">
          <p className="font-grotesk text-[10px] font-bold uppercase tracking-[0.2em] text-gold mb-2">Az én javaslatom</p>
          <p className="font-grotesk font-bold text-2xl text-cream mb-1">{r.name}</p>
          <p className="font-grotesk text-sm text-gold mb-3">{r.price}</p>
          <p className="font-inter text-[15px] text-cream/80 leading-relaxed">{r.why}</p>
          {r.teamNote && <p className="font-inter text-sm text-cream/65 leading-relaxed mt-3 pt-3 border-t border-white/[0.08]">{r.teamNote}</p>}
        </div>
      ) : (
        <p className="font-inter text-sm text-cream/40 mt-6">Válaszolj a három kérdésre, és megmutatom, mivel kezdenék a helyedben.</p>
      )}
      <p className="font-inter text-xs text-cream/35 mt-5">Árak 2026 decemberében, a szolgáltatók oldalai szerint. Változhatnak, a dollárban számlázott csomagokra ÁFA jöhet.</p>
    </ToolFrame>
  );
}

/* ───────────────────────── 7. Rezsióradíj calculator ───────────────────────── */

function NumField({ id, label, v, set, suffix, hint }: { id: string; label: string; v: string; set: (s: string) => void; suffix: string; hint?: string }) {
  return (
    <div>
      <label className={labelCls} htmlFor={id}>{label}</label>
      <div className="relative">
        <input id={id} inputMode="decimal" className={`${inputCls} pr-16`} value={v} onChange={(e) => set(e.target.value)} />
        <span className="absolute right-3.5 top-1/2 -translate-y-1/2 font-inter text-xs text-cream/40">{suffix}</span>
      </div>
      {hint && <p className="font-inter text-[11px] text-cream/35 mt-1">{hint}</p>}
    </div>
  );
}

export function RezsiCalc() {
  const [wage, setWage] = useState("550 000");
  const [tax, setTax] = useState("13");
  const [people, setPeople] = useState("3");
  const [overhead, setOverhead] = useState("900 000");
  const [hours, setHours] = useState("130");
  const [profit, setProfit] = useState("15");

  const r = useMemo(() => {
    const p = Math.max(num(people), 0);
    const labour = num(wage) * (1 + num(tax) / 100) * p;
    const total = labour + num(overhead);
    const billable = num(hours) * p;
    const cost = billable > 0 ? total / billable : 0;
    const naive = p > 0 ? total / (168 * p) : 0;
    return { total, billable, cost, rate: cost * (1 + num(profit) / 100), naive, gap: cost - naive };
  }, [wage, tax, people, overhead, hours, profit]);

  return (
    <ToolFrame label="Eszköz · rezsióradíj-kalkulátor" title="Mennyi legyen az óradíjad?">
      <div className="grid sm:grid-cols-2 gap-4 mb-7">
        <NumField id="rz-wage" label="Bruttó bér / fő / hó" v={wage} set={setWage} suffix="Ft" />
        <NumField id="rz-tax" label="Munkáltatói járulék" v={tax} set={setTax} suffix="%" hint="Szocho, nézd meg az aktuális mértéket" />
        <NumField id="rz-people" label="Szakemberek száma" v={people} set={setPeople} suffix="fő" />
        <NumField id="rz-overhead" label="Egyéb havi költség" v={overhead} set={setOverhead} suffix="Ft" hint="Autó, üzemanyag, szerszám, iroda, könyvelő, biztosítás" />
        <NumField id="rz-hours" label="Kiszámlázható óra / fő / hó" v={hours} set={setHours} suffix="óra" hint="Nem 168: szabadság, betegség, utazás, felmérés nélkül" />
        <NumField id="rz-profit" label="Haszon" v={profit} set={setProfit} suffix="%" />
      </div>
      <div className="grid sm:grid-cols-3 gap-3">
        <div className="rounded-2xl border border-white/[0.08] bg-[#0A0A0A] p-5">
          <p className="font-inter text-xs text-cream/50 mb-1.5">Havi összköltség</p>
          <p className="font-grotesk font-bold text-xl text-cream tabular-nums">{huf(r.total)}</p>
        </div>
        <div className="rounded-2xl border border-white/[0.08] bg-[#0A0A0A] p-5">
          <p className="font-inter text-xs text-cream/50 mb-1.5">Önköltség óránként</p>
          <p className="font-grotesk font-bold text-xl text-cream tabular-nums">{huf(r.cost)}</p>
        </div>
        <div className="rounded-2xl border border-gold/40 bg-gold/[0.06] p-5">
          <p className="font-inter text-xs text-cream/50 mb-1.5">Rezsióradíj haszonnal (nettó)</p>
          <p className="font-grotesk font-bold text-xl text-gold tabular-nums">{huf(r.rate)}</p>
        </div>
      </div>
      {r.gap > 0 && (
        <p className="font-inter text-sm text-cream/65 mt-5">
          → Ha 168 órával számolnál, az önköltséged <strong className="text-cream">{huf(r.naive)}</strong> jönne ki, óránként <strong className="text-[#D9675F]">{huf(r.gap)}</strong>-tal kevesebb a valósnál. Ennyit fizetnél rá minden órára.
        </p>
      )}
      <p className="font-inter text-xs text-cream/35 mt-5">Egyszerűsített számítás. Az anyag ára és az anyag után számolt haszon nincs benne.</p>
    </ToolFrame>
  );
}

/* ───────────────────────── 8. Árrés vs haszonkulcs ───────────────────────── */

export function MarginCalc() {
  const [cost, setCost] = useState("1 000 000");
  const [markup, setMarkup] = useState("25");
  const [target, setTarget] = useState("20");

  const r = useMemo(() => {
    const c = num(cost), m = num(markup) / 100, t = num(target) / 100;
    const price = c * (1 + m);
    return {
      price,
      profit: price - c,
      margin: price > 0 ? ((price - c) / price) * 100 : 0,
      neededMarkup: t < 1 ? (t / (1 - t)) * 100 : null,
      targetPrice: t < 1 ? c / (1 - t) : null,
    };
  }, [cost, markup, target]);

  const pct = (n: number) => `${n.toLocaleString("hu-HU", { maximumFractionDigits: 1 })}%`;

  return (
    <ToolFrame label="Eszköz · árrés-kalkulátor" title="Haszonkulcsból árrés, árrésből ár">
      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <NumField id="mg-cost" label="Önköltség" v={cost} set={setCost} suffix="Ft" />
        <NumField id="mg-markup" label="Haszonkulcs (költségre)" v={markup} set={setMarkup} suffix="%" />
      </div>
      <div className="grid sm:grid-cols-3 gap-3 mb-8">
        <div className="rounded-2xl border border-white/[0.08] bg-[#0A0A0A] p-5">
          <p className="font-inter text-xs text-cream/50 mb-1.5">Eladási ár (nettó)</p>
          <p className="font-grotesk font-bold text-xl text-cream tabular-nums">{huf(r.price)}</p>
        </div>
        <div className="rounded-2xl border border-white/[0.08] bg-[#0A0A0A] p-5">
          <p className="font-inter text-xs text-cream/50 mb-1.5">Haszon</p>
          <p className="font-grotesk font-bold text-xl text-cream tabular-nums">{huf(r.profit)}</p>
        </div>
        <div className="rounded-2xl border border-gold/40 bg-gold/[0.06] p-5">
          <p className="font-inter text-xs text-cream/50 mb-1.5">Árrés (az árból)</p>
          <p className="font-grotesk font-bold text-xl text-gold tabular-nums">{pct(r.margin)}</p>
        </div>
      </div>
      <div className="rounded-2xl border border-white/[0.08] p-5">
        <p className="font-grotesk font-bold text-cream mb-3">Fordítva: mekkora haszonkulcs kell egy adott árréshez?</p>
        <div className="grid sm:grid-cols-[1fr_2fr] gap-4 items-end">
          <NumField id="mg-target" label="Kívánt árrés" v={target} set={setTarget} suffix="%" />
          <p className="font-inter text-sm text-cream/70 pb-3">
            {r.neededMarkup === null ? "Az árrés nem lehet 100% vagy több." : <>Ehhez <strong className="text-gold">{pct(r.neededMarkup)}</strong> haszonkulcs kell, az ár <strong className="text-cream">{huf(r.targetPrice ?? 0)}</strong>.</>}
          </p>
        </div>
      </div>
    </ToolFrame>
  );
}

/* ───────────────────────── 9. Copyable prompts ───────────────────────── */

export function PromptList({ items }: { items: { title: string; text: string }[] }) {
  return (
    <div className="my-10 grid gap-3 not-prose">
      {items.map((p, i) => (
        <div key={p.title} className="rounded-2xl border border-white/[0.08] bg-[#111111] p-5">
          <div className="flex items-start justify-between gap-4 mb-3">
            <p className="font-grotesk font-bold text-cream text-[17px] leading-snug"><span className="text-gold mr-2">{i + 1}.</span>{p.title}</p>
            <CopyButton text={p.text} />
          </div>
          <pre className="font-inter text-[14px] text-cream/70 leading-relaxed whitespace-pre-wrap rounded-xl bg-[#0A0A0A] border border-white/[0.06] p-4">{p.text}</pre>
        </div>
      ))}
    </div>
  );
}
