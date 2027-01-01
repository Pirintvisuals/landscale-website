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

/** A ready-made text (letter, offer template) with a copy button. Fill-in parts are in [brackets]. */
export function TemplateBlock({ title, text }: { title: string; text: string }) {
  return (
    <figure className="my-10 rounded-2xl border border-gold/30 bg-[#111111] overflow-hidden not-prose">
      <figcaption className="flex items-center justify-between gap-4 px-6 py-3 border-b border-white/[0.06] bg-gold/[0.04]">
        <span className="font-grotesk text-[11px] font-bold uppercase tracking-[0.2em] text-gold">Másolható sablon · {title}</span>
        <CopyButton text={text} />
      </figcaption>
      <pre className="font-inter text-cream/75 text-[14.5px] leading-relaxed whitespace-pre-wrap p-6">{text}</pre>
    </figure>
  );
}

/* ───────────────────────── 9. Egységár calculator ───────────────────────── */

type Mat = { name: string; qty: string; unit: string; price: string; loss: string };
const EXAMPLE_MATS: Mat[] = [
  { name: "Csempe", qty: "1", unit: "m²", price: "7 500", loss: "10" },
  { name: "Csemperagasztó", qty: "5", unit: "kg", price: "220", loss: "0" },
  { name: "Fugázó", qty: "0,4", unit: "kg", price: "1 500", loss: "0" },
  { name: "Kiegészítők (kereszt, élvédő, szilikon)", qty: "1", unit: "klt", price: "400", loss: "0" },
];

/** Unit price of one item: materials (with waste) + labour (norm hours × hourly rate) + tools, with profit. */
export function EgysegarCalc() {
  const [mats, setMats] = useState<Mat[]>(EXAMPLE_MATS);
  const [itemUnit, setItemUnit] = useState("m²");
  const [hours, setHours] = useState("1,1");
  const [rate, setRate] = useState("8 152");
  const [machine, setMachine] = useState("300");
  const [matProfit, setMatProfit] = useState("10");
  const [amount, setAmount] = useState("24");

  const r = useMemo(() => {
    const rows = mats.map((m) => num(m.qty) * (1 + num(m.loss) / 100) * num(m.price));
    const matCost = rows.reduce((a, b) => a + b, 0);
    const mat = matCost * (1 + num(matProfit) / 100);
    const labour = num(hours) * num(rate) + num(machine);
    const unit = mat + labour;
    return { rows, matCost, mat, labour, unit, total: unit * num(amount) };
  }, [mats, hours, rate, machine, matProfit, amount]);

  const upd = (i: number, k: keyof Mat, v: string) => setMats(mats.map((m, j) => (j === i ? { ...m, [k]: v } : m)));

  return (
    <ToolFrame label="Eszköz · egységár-kalkulátor" title="Miből jön ki egy tétel egységára?">
      <p className="font-grotesk text-[11px] font-semibold uppercase tracking-[0.14em] text-cream/50 mb-3">Anyagok 1 {itemUnit} tételhez</p>
      <div className="space-y-2.5 mb-3">
        <div className="hidden md:grid grid-cols-[1.6fr_0.7fr_0.6fr_0.9fr_0.7fr_0.9fr_auto] gap-2 font-inter text-[11px] text-cream/40 px-1">
          <span>Anyag</span><span>Mennyiség</span><span>Egység</span><span>Egységár (Ft)</span><span>Veszteség %</span><span className="text-right">Összesen</span><span className="w-8" />
        </div>
        {mats.map((m, i) => (
          <div key={i} className="grid grid-cols-2 md:grid-cols-[1.6fr_0.7fr_0.6fr_0.9fr_0.7fr_0.9fr_auto] gap-2 items-center rounded-xl md:rounded-none border md:border-0 border-white/[0.06] p-3 md:p-0">
            <input aria-label="Anyag" className={`${inputCls} col-span-2 md:col-span-1`} value={m.name} onChange={(e) => upd(i, "name", e.target.value)} />
            <input aria-label="Mennyiség" inputMode="decimal" className={inputCls} value={m.qty} onChange={(e) => upd(i, "qty", e.target.value)} />
            <input aria-label="Egység" className={inputCls} value={m.unit} onChange={(e) => upd(i, "unit", e.target.value)} />
            <input aria-label="Egységár" inputMode="decimal" className={inputCls} value={m.price} onChange={(e) => upd(i, "price", e.target.value)} />
            <input aria-label="Veszteség százalék" inputMode="decimal" className={inputCls} value={m.loss} onChange={(e) => upd(i, "loss", e.target.value)} />
            <span className="font-inter text-sm text-cream/80 tabular-nums md:text-right">{huf(r.rows[i] ?? 0)}</span>
            <button type="button" aria-label="Sor törlése" onClick={() => setMats(mats.filter((_, j) => j !== i))} className="w-8 h-8 flex items-center justify-center text-cream/40 hover:text-[#D9675F] transition-colors justify-self-end">
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>
      <button type="button" onClick={() => setMats([...mats, { name: "", qty: "1", unit: "db", price: "0", loss: "0" }])} className="inline-flex items-center gap-1.5 font-grotesk text-xs font-semibold text-gold/80 hover:text-gold mb-8">
        <Plus size={14} /> Anyag hozzáadása
      </button>

      <div className="grid sm:grid-cols-3 gap-4 mb-7">
        <NumField id="ea-unit" label="A tétel mértékegysége" v={itemUnit} set={setItemUnit} suffix="" />
        <NumField id="ea-hours" label={`Munkaidő / ${itemUnit}`} v={hours} set={setHours} suffix="óra" hint="Normából vagy a saját mért időidből" />
        <NumField id="ea-rate" label="Rezsióradíj" v={rate} set={setRate} suffix="Ft/óra" hint="Haszonnal együtt, lásd a rezsióradíj-kalkulátort" />
        <NumField id="ea-machine" label={`Gép, kopóanyag / ${itemUnit}`} v={machine} set={setMachine} suffix="Ft" />
        <NumField id="ea-mprofit" label="Haszon az anyagon" v={matProfit} set={setMatProfit} suffix="%" />
        <NumField id="ea-amount" label="Mennyiség a kiírásban" v={amount} set={setAmount} suffix={itemUnit} />
      </div>

      <div className="grid sm:grid-cols-3 gap-3">
        <div className="rounded-2xl border border-white/[0.08] bg-[#0A0A0A] p-5">
          <p className="font-inter text-xs text-cream/50 mb-1.5">Anyag egységár</p>
          <p className="font-grotesk font-bold text-xl text-cream tabular-nums">{huf(r.mat)}</p>
          <p className="font-inter text-[11px] text-cream/35 mt-1">önköltség: {huf(r.matCost)}</p>
        </div>
        <div className="rounded-2xl border border-white/[0.08] bg-[#0A0A0A] p-5">
          <p className="font-inter text-xs text-cream/50 mb-1.5">Díj egységár</p>
          <p className="font-grotesk font-bold text-xl text-cream tabular-nums">{huf(r.labour)}</p>
          <p className="font-inter text-[11px] text-cream/35 mt-1">munka + gép</p>
        </div>
        <div className="rounded-2xl border border-gold/40 bg-gold/[0.06] p-5">
          <p className="font-inter text-xs text-cream/50 mb-1.5">Egységár (nettó) / {itemUnit}</p>
          <p className="font-grotesk font-bold text-xl text-gold tabular-nums">{huf(r.unit)}</p>
          <p className="font-inter text-[11px] text-cream/45 mt-1">a tétel összesen: {huf(r.total)}</p>
        </div>
      </div>
      <p className="font-inter text-xs text-cream/35 mt-5">Példa számok, nem piaci árak. Írd át őket a saját beszerzési áraidra és mért munkaidőidre.</p>
    </ToolFrame>
  );
}

/* ───────────────────────── 10. Helyiség mennyiség calculator ───────────────────────── */

type Opening = { name: string; w: string; h: string; n: string; door: boolean };

/** Floor, wall, ceiling and skirting quantities of one room, with openings deducted above a threshold. */
export function HelyisegCalc() {
  const [len, setLen] = useState("2,40");
  const [wid, setWid] = useState("1,80");
  const [hgt, setHgt] = useState("2,60");
  const [min, setMin] = useState("0");
  const [loss, setLoss] = useState("10");
  const [ops, setOps] = useState<Opening[]>([
    { name: "Ajtó", w: "0,75", h: "2,05", n: "1", door: true },
    { name: "Ablak", w: "0,60", h: "0,60", n: "1", door: false },
  ]);

  const r = useMemo(() => {
    const L = num(len), W = num(wid), H = num(hgt);
    const floor = L * W;
    const perim = 2 * (L + W);
    const wallGross = perim * H;
    let deducted = 0, kept = 0, doorWidth = 0;
    for (const o of ops) {
      const a = num(o.w) * num(o.h);
      const n = num(o.n);
      if (a > num(min)) deducted += a * n; else kept += a * n;
      if (o.door) doorWidth += num(o.w) * n;
    }
    const wallNet = wallGross - deducted;
    return { floor, perim, wallGross, deducted, kept, wallNet, skirting: Math.max(perim - doorWidth, 0), order: wallNet * (1 + num(loss) / 100) };
  }, [len, wid, hgt, min, loss, ops]);

  const f2 = (n: number) => n.toLocaleString("hu-HU", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const upd = (i: number, k: keyof Opening, v: string | boolean) => setOps(ops.map((o, j) => (j === i ? { ...o, [k]: v } : o)));

  const out: { label: string; v: string; gold?: boolean }[] = [
    { label: "Padló / mennyezet", v: `${f2(r.floor)} m²` },
    { label: "Kerület", v: `${f2(r.perim)} fm` },
    { label: "Falfelület, bruttó", v: `${f2(r.wallGross)} m²` },
    { label: "Levont nyílások", v: `${f2(r.deducted)} m²` },
    { label: "Falfelület, nettó", v: `${f2(r.wallNet)} m²`, gold: true },
    { label: "Lábazat (ajtók nélkül)", v: `${f2(r.skirting)} fm` },
  ];

  return (
    <ToolFrame label="Eszköz · helyiség-kalkulátor" title="Egy helyiség mennyiségei a tervből">
      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <NumField id="hk-len" label="Hossz" v={len} set={setLen} suffix="m" />
        <NumField id="hk-wid" label="Szélesség" v={wid} set={setWid} suffix="m" />
        <NumField id="hk-hgt" label="Belmagasság" v={hgt} set={setHgt} suffix="m" hint="Burkolásnál a burkolás magassága" />
      </div>
      <p className="font-grotesk text-[11px] font-semibold uppercase tracking-[0.14em] text-cream/50 mb-3">Nyílászárók</p>
      <div className="space-y-2.5 mb-3">
        {ops.map((o, i) => (
          <div key={i} className="grid grid-cols-2 sm:grid-cols-[1.4fr_0.8fr_0.8fr_0.6fr_auto_auto] gap-2 items-center">
            <input aria-label="Megnevezés" className={`${inputCls} col-span-2 sm:col-span-1`} value={o.name} onChange={(e) => upd(i, "name", e.target.value)} />
            <input aria-label="Szélesség (m)" inputMode="decimal" className={inputCls} value={o.w} onChange={(e) => upd(i, "w", e.target.value)} placeholder="szél. m" />
            <input aria-label="Magasság (m)" inputMode="decimal" className={inputCls} value={o.h} onChange={(e) => upd(i, "h", e.target.value)} placeholder="mag. m" />
            <input aria-label="Darab" inputMode="decimal" className={inputCls} value={o.n} onChange={(e) => upd(i, "n", e.target.value)} placeholder="db" />
            <label className="flex items-center gap-1.5 font-inter text-xs text-cream/60 cursor-pointer">
              <input type="checkbox" checked={o.door} onChange={(e) => upd(i, "door", e.target.checked)} className="accent-[#D4AF37]" /> ajtó
            </label>
            <button type="button" aria-label="Sor törlése" onClick={() => setOps(ops.filter((_, j) => j !== i))} className="w-8 h-8 flex items-center justify-center text-cream/40 hover:text-[#D9675F] transition-colors">
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>
      <button type="button" onClick={() => setOps([...ops, { name: "Ablak", w: "", h: "", n: "1", door: false }])} className="inline-flex items-center gap-1.5 font-grotesk text-xs font-semibold text-gold/80 hover:text-gold mb-7">
        <Plus size={14} /> Nyílászáró hozzáadása
      </button>
      <div className="grid sm:grid-cols-2 gap-4 mb-7">
        <NumField id="hk-min" label="Csak ennél nagyobb nyílást vonok le" v={min} set={setMin} suffix="m²" hint="0 = mindent levonok. A szabályt a kiírás vagy a használt norma adja meg." />
        <NumField id="hk-loss" label="Veszteség a rendeléshez" v={loss} set={setLoss} suffix="%" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {out.map((o) => (
          <div key={o.label} className={`rounded-2xl border p-4 ${o.gold ? "border-gold/40 bg-gold/[0.06]" : "border-white/[0.08] bg-[#0A0A0A]"}`}>
            <p className="font-inter text-xs text-cream/50 mb-1">{o.label}</p>
            <p className={`font-grotesk font-bold text-lg tabular-nums ${o.gold ? "text-gold" : "text-cream"}`}>{o.v}</p>
          </div>
        ))}
      </div>
      <p className="font-inter text-sm text-cream/65 mt-5">
        → Falburkoláshoz rendelendő, {loss || 0}% veszteséggel: <strong className="text-cream">{f2(r.order)} m²</strong>
        {r.kept > 0 && <> · A {f2(r.kept)} m² kis nyílást nem vontad le, az benne van a falfelületben.</>}
      </p>
      <p className="font-inter text-xs text-cream/35 mt-3">Téglalap alakú helyiségre. Tört alaprajznál bontsd téglalapokra, és add össze.</p>
    </ToolFrame>
  );
}

/* ───────────────────────── 11. Fájlnév-készítő ───────────────────────── */

const SZAKAG = [
  { k: "E", label: "Építész" },
  { k: "T", label: "Tartószerkezet (statika)" },
  { k: "G", label: "Gépész" },
  { k: "V", label: "Villamos" },
  { k: "KV", label: "Költségvetés, kiírás" },
  { k: "SZ", label: "Szerződés, egyéb" },
];

/** No accents, no spaces, no characters that break on another computer or in an e-mail. */
function safeName(s: string) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9-]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
}

export function FajlnevKeszito() {
  const [project, setProject] = useState("Kovács ház");
  const [szakag, setSzakag] = useState("E");
  const [num, setNum] = useState("A-02");
  const [what, setWhat] = useState("Földszinti alaprajz");
  const [rev, setRev] = useState("2");
  const [date, setDate] = useState("2026-12-10");

  const name = [safeName(date), safeName(project), szakag, safeName(num), safeName(what), rev.trim() ? `R${safeName(rev)}` : ""].filter(Boolean).join("_") + ".pdf";

  return (
    <ToolFrame label="Eszköz · fájlnév-készítő" title="Fájlnév, amit a címzett is megért">
      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label className={labelCls} htmlFor="fn-date">Dátum</label>
          <input id="fn-date" className={inputCls} value={date} onChange={(e) => setDate(e.target.value)} placeholder="ÉÉÉÉ-HH-NN" />
        </div>
        <div>
          <label className={labelCls} htmlFor="fn-project">Projekt</label>
          <input id="fn-project" className={inputCls} value={project} onChange={(e) => setProject(e.target.value)} />
        </div>
        <div>
          <label className={labelCls} htmlFor="fn-szakag">Szakág</label>
          <select id="fn-szakag" className={inputCls} value={szakag} onChange={(e) => setSzakag(e.target.value)}>
            {SZAKAG.map((s) => <option key={s.k} value={s.k}>{s.k} · {s.label}</option>)}
          </select>
        </div>
        <div>
          <label className={labelCls} htmlFor="fn-num">Tervszám / lapszám</label>
          <input id="fn-num" className={inputCls} value={num} onChange={(e) => setNum(e.target.value)} />
        </div>
        <div>
          <label className={labelCls} htmlFor="fn-what">Mi van rajta</label>
          <input id="fn-what" className={inputCls} value={what} onChange={(e) => setWhat(e.target.value)} />
        </div>
        <div>
          <label className={labelCls} htmlFor="fn-rev">Változat (revízió)</label>
          <input id="fn-rev" className={inputCls} value={rev} onChange={(e) => setRev(e.target.value)} placeholder="pl. 2" />
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-gold/40 bg-gold/[0.06] p-4">
        <code className="flex-1 min-w-0 break-all font-inter text-[15px] text-gold">{name}</code>
        <CopyButton text={name} />
      </div>
      <p className="font-inter text-xs text-cream/35 mt-4">Ékezet és szóköz nélkül, mert azok más gépen, más levelezőben könnyen összekuszálódnak. A dátum elöl, így a fájlok maguktól időrendbe állnak.</p>
    </ToolFrame>
  );
}

/* ───────────────────────── 12. Fordított ÁFA eligazító ───────────────────────── */

export function AfaCheck() {
  const [both, setBoth] = useState<boolean | null>(null);
  const [kind, setKind] = useState<boolean | null>(null);
  const [permit, setPermit] = useState<boolean | null>(null);

  const result = useMemo(() => {
    if (both === false) return { tone: "cream", title: "Nem fordított adózás", text: "A belföldi fordított adózás csak akkor jöhet szóba, ha mindkét fél belföldön nyilvántartásba vett ÁFA-alany, és nem alanyi adómentes. Magánszemély megrendelőnek a számla normál ÁFÁ-val megy." };
    if (both && kind === false) return { tone: "cream", title: "Valószínűleg nem fordított adózás", text: "A NAV szerint a fordított adózás az ingatlan létrehozására, bővítésére, átalakítására, elbontására vagy rendeltetésének megváltoztatására irányuló munkákra vonatkozik. Az ingatlan állapotát nem változtató munka (például egy egyszerű javítás) jellemzően nem ilyen. Határesetben kérdezd a könyvelődet." };
    if (both && kind && permit === false) return { tone: "cream", title: "Valószínűleg nem fordított adózás", text: "Ha sem a munka, sem az egész beruházás nem építési engedély-, tudomásulvételi eljárás- vagy egyszerű bejelentés-köteles, a fordított adózás nem alkalmazható. A számla normál ÁFÁ-val megy." };
    if (both && kind && permit) return { tone: "gold", title: "Valószínűleg fordított adózás", text: "Mindhárom feltétel teljesül. A számlán nincs felszámított ÁFA, rajta kell lennie a „fordított adózás” szövegnek és a megrendelő adószámának. Kérd a megrendelő előzetes írásos nyilatkozatát arról, hogy a munka engedély- vagy bejelentés-köteles, és alvállalkozói láncban minden szinten külön vizsgáld." };
    return null;
  }, [both, kind, permit]);

  const Ask = ({ q, hint, v, set }: { q: string; hint?: string; v: boolean | null; set: (b: boolean) => void }) => (
    <div className="mb-5">
      <p className="font-inter text-[15px] text-cream/85 mb-1">{q}</p>
      {hint && <p className="font-inter text-xs text-cream/45 mb-2.5">{hint}</p>}
      <div className="flex gap-2 mt-2">
        {[true, false].map((b) => (
          <button key={String(b)} type="button" onClick={() => set(b)} aria-pressed={v === b}
            className={`rounded-full px-5 py-2 font-grotesk text-sm font-semibold border transition-colors ${v === b ? "bg-gold text-deep-black border-gold" : "border-white/15 text-cream/70 hover:border-gold/50"}`}>
            {b ? "Igen" : "Nem"}
          </button>
        ))}
      </div>
    </div>
  );

  const tone = result?.tone === "gold" ? "border-gold/45 bg-gold/[0.06]" : "border-white/15 bg-white/[0.03]";

  return (
    <ToolFrame label="Eszköz · 3 kérdés" title="Fordított ÁFA kell erre a számlára?">
      <Ask q="1. Te és a megrendelőd is belföldi ÁFA-alany, és egyikőtök sem alanyi adómentes?" hint="Magánszemély megrendelőnél: nem." v={both} set={(b) => { setBoth(b); setKind(null); setPermit(null); }} />
      {both && <Ask q="2. A munka ingatlan létrehozására, bővítésére, átalakítására, bontására vagy rendeltetésének megváltoztatására irányul?" hint="Építési-szerelési munka, ami az ingatlan állapotát megváltoztatja." v={kind} set={(b) => { setKind(b); setPermit(null); }} />}
      {both && kind && <Ask q="3. A munka (vagy az egész beruházás) építési engedélyhez, tudomásulvételi eljáráshoz vagy egyszerű bejelentéshez kötött?" hint="Ezt a megrendelő tudja: kérd tőle írásban." v={permit} set={setPermit} />}
      {result && (
        <div className={`rounded-2xl border p-5 mt-2 ${tone}`}>
          <p className="font-grotesk font-bold text-lg text-cream mb-1.5">{result.title}</p>
          <p className="font-inter text-sm text-cream/75 leading-relaxed">{result.text}</p>
        </div>
      )}
      <p className="font-inter text-xs text-cream/35 mt-5">Egyszerűsített eligazítás a NAV 2026/4. adózási kérdése alapján. Nem adótanácsadás: a számlázás előtt egyeztess a könyvelőddel.</p>
    </ToolFrame>
  );
}

/* ───────────────────────── 12. What do free quotes cost? ───────────────────────── */

export function AjanlatKoltseg() {
  const [count, setCount] = useState("6");
  const [hours, setHours] = useState("8");
  const [rate, setRate] = useState("8 000");
  const [won, setWon] = useState("25");
  const [profit, setProfit] = useState("500 000");

  const r = useMemo(() => {
    const quotes = Math.max(num(count), 0) * 12;
    const h = Math.max(num(hours), 0);
    const hourly = Math.max(num(rate), 0);
    const share = Math.min(Math.max(num(won), 0), 100) / 100;
    const total = quotes * h;
    const each = h * hourly;
    return {
      total, each, lost: total * (1 - share), money: total * hourly,
      perJob: share > 0 ? each / share : 0,
      breakEven: num(profit) > 0 ? (each / num(profit)) * 100 : 0,
      share: share * 100,
    };
  }, [count, hours, rate, won, profit]);

  const n = (v: number) => Math.round(v).toLocaleString("hu-HU");
  const loses = r.breakEven > 0 && r.share < r.breakEven;

  return (
    <ToolFrame label="Eszköz · ajánlatköltség-kalkulátor" title="Mennyibe kerülnek neked az ingyenes ajánlatok?">
      <div className="grid sm:grid-cols-2 gap-4 mb-7">
        <NumField id="ak-count" label="Ajánlat havonta" v={count} set={setCount} suffix="db" />
        <NumField id="ak-hours" label="Munkaóra / ajánlat" v={hours} set={setHours} suffix="óra" hint="Telefon, felmérés, út, mennyiség, árazás, levél" />
        <NumField id="ak-rate" label="Egy órád költsége" v={rate} set={setRate} suffix="Ft" hint="Bér, járulék, rezsi. Haszon nélkül" />
        <NumField id="ak-won" label="Hány százalékból lesz munka?" v={won} set={setWon} suffix="%" hint="Négyből egy = 25%" />
        <NumField id="ak-profit" label="Átlagos hasznod egy munkán" v={profit} set={setProfit} suffix="Ft" />
      </div>
      <div className="grid sm:grid-cols-3 gap-3">
        <div className="rounded-2xl border border-white/[0.08] bg-[#0A0A0A] p-5">
          <p className="font-inter text-xs text-cream/50 mb-1.5">Ajánlatadás évente</p>
          <p className="font-grotesk font-bold text-xl text-cream tabular-nums">{n(r.total)} óra</p>
          <p className="font-inter text-xs text-cream/40 mt-1">kb. {n(r.total / 8)} munkanap</p>
        </div>
        <div className="rounded-2xl border border-white/[0.08] bg-[#0A0A0A] p-5">
          <p className="font-inter text-xs text-cream/50 mb-1.5">Ebből elvesztett munkákra</p>
          <p className="font-grotesk font-bold text-xl text-[#D9675F] tabular-nums">{n(r.lost)} óra</p>
          <p className="font-inter text-xs text-cream/40 mt-1">kb. {n(r.lost / 8)} munkanap</p>
        </div>
        <div className="rounded-2xl border border-gold/40 bg-gold/[0.06] p-5">
          <p className="font-inter text-xs text-cream/50 mb-1.5">Éves költség</p>
          <p className="font-grotesk font-bold text-xl text-gold tabular-nums">{huf(r.money)}</p>
          <p className="font-inter text-xs text-cream/40 mt-1">{huf(r.each)} / ajánlat</p>
        </div>
      </div>
      <ul className="font-inter text-sm text-cream/70 leading-relaxed space-y-2.5 mt-6">
        {r.perJob > 0 && <li>→ Minden megnyert munkádra <strong className="text-cream">{huf(r.perJob)}</strong> ajánlatköltség jut. Ennek benne kell lennie az áradban.</li>}
        {r.breakEven > 0 && (
          <li>→ Legalább <strong className={loses ? "text-[#D9675F]" : "text-cream"}>{r.breakEven.toLocaleString("hu-HU", { maximumFractionDigits: 1 })}%</strong> nyerési arány kell, hogy az ajánlatadás ne vigye el a hasznot. {loses ? "Most ez alatt vagy: az ajánlatok többe kerülnek, mint amennyi hasznot hoznak." : "Most e fölött vagy."}</li>
        )}
        <li>→ Ha minden negyedik kérésre nem adsz teljes ajánlatot: <strong className="text-cream">{n(r.total * 0.25)} óra</strong> szabadul fel évente.</li>
        <li>→ Ha feleannyi idő alatt készül el egy ajánlat: <strong className="text-cream">{n(r.total * 0.5)} óra</strong>.</li>
      </ul>
      <p className="font-inter text-xs text-cream/35 mt-5">A beírt számok példák, nem átlagok: írd át a sajátodra. 12 hónappal és 8 órás munkanappal számol.</p>
    </ToolFrame>
  );
}

/* ───────────────────────── 14. Roof area from a floor plan ───────────────────────── */

type RoofKind = "nyereg" | "konty" | "felnyereg";
const ROOFS: { k: RoofKind; label: string }[] = [
  { k: "nyereg", label: "Nyeregtető" },
  { k: "konty", label: "Kontytető" },
  { k: "felnyereg", label: "Félnyeregtető" },
];

/** Roof surface = plan area ÷ cos(pitch). Sides are measured from eaves to eaves, overhang included. */
export function TetoCalc() {
  const [kind, setKind] = useState<RoofKind>("nyereg");
  const [len, setLen] = useState("11,20");
  const [wid, setWid] = useState("8,60");
  const [over, setOver] = useState("0,80");
  const [deg, setDeg] = useState("35");
  const [per, setPer] = useState("9,8");
  const [loss, setLoss] = useState("5");

  const r = useMemo(() => {
    const house = [Math.max(num(len), 0), Math.max(num(wid), 0)];
    const o = Math.max(num(over), 0);
    const pitch = num(deg);
    if (!house[0] || !house[1] || pitch < 0 || pitch > 75) return null;
    // On gable and mono-pitch roofs the direction matters (length = along the ridge); a hip ridge always follows the longer side.
    const [L, W] = (kind === "konty" ? [Math.max(...house), Math.min(...house)] : house).map((s) => s + 2 * o);
    const rad = (pitch * Math.PI) / 180;
    const plan = L * W;
    const area = plan / Math.cos(rad);
    const run = kind === "felnyereg" ? W : W / 2;
    const hip = (W / 2) * Math.sqrt(2 + Math.tan(rad) ** 2);
    return {
      plan, area, factor: 1 / Math.cos(rad), rafter: run / Math.cos(rad),
      ridge: kind === "konty" ? L - W : kind === "nyereg" ? L : 0,
      hips: kind === "konty" ? 4 * hip : 0,
      eaves: kind === "konty" ? 2 * (L + W) : kind === "nyereg" ? 2 * L : L,
      tiles: Math.ceil(area * Math.max(num(per), 0) * (1 + Math.max(num(loss), 0) / 100)),
    };
  }, [kind, len, wid, over, deg, per, loss]);

  const f = (n: number, d = 1) => n.toLocaleString("hu-HU", { minimumFractionDigits: d, maximumFractionDigits: d });

  return (
    <ToolFrame label="Eszköz · tetőfelület-kalkulátor" title="Tetőfelület az alaprajzból">
      <div className="flex flex-wrap gap-2 mb-6">
        {ROOFS.map((o) => (
          <button key={o.k} type="button" onClick={() => setKind(o.k)} aria-pressed={kind === o.k}
            className={`rounded-full px-5 py-2 font-grotesk text-sm font-semibold border transition-colors ${kind === o.k ? "bg-gold text-deep-black border-gold" : "border-white/15 text-cream/70 hover:border-gold/50"}`}>
            {o.label}
          </button>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 gap-4 mb-7">
        <NumField id="tf-len" label="Ház hossza" v={len} set={setLen} suffix="m" hint={kind === "konty" ? "Külső falsíktól falsíkig" : "A gerinccel párhuzamos oldal, falsíktól falsíkig"} />
        <NumField id="tf-wid" label="Ház szélessége" v={wid} set={setWid} suffix="m" hint={kind === "konty" ? "Külső falsíktól falsíkig" : "Az oromfal felőli oldal"} />
        <NumField id="tf-over" label="Túlnyúlás oldalanként" v={over} set={setOver} suffix="m" hint="Vízszintesen mérve, mind a négy oldalon ennyivel számol" />
        <NumField id="tf-deg" label="Hajlásszög" v={deg} set={setDeg} suffix="°" hint="A metszeten találod" />
        <NumField id="tf-per" label="Cserépszükséglet" v={per} set={setPer} suffix="db/m²" hint="A gyártó táblázatából, a hajlásszögedhez" />
        <NumField id="tf-loss" label="Vágás, törés, tartalék" v={loss} set={setLoss} suffix="%" />
      </div>
      {r ? (
        <>
          <div className="grid sm:grid-cols-3 gap-3">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0A0A0A] p-5">
              <p className="font-inter text-xs text-cream/50 mb-1.5">Alapterület eresszel</p>
              <p className="font-grotesk font-bold text-xl text-cream tabular-nums">{f(r.plan)} m²</p>
              <p className="font-inter text-xs text-cream/40 mt-1">szorzó: {f(r.factor, 3)}</p>
            </div>
            <div className="rounded-2xl border border-gold/40 bg-gold/[0.06] p-5">
              <p className="font-inter text-xs text-cream/50 mb-1.5">Tényleges tetőfelület</p>
              <p className="font-grotesk font-bold text-xl text-gold tabular-nums">{f(r.area)} m²</p>
              <p className="font-inter text-xs text-cream/40 mt-1">{f(r.area - r.plan)} m²-rel több az alaprajzinál</p>
            </div>
            <div className="rounded-2xl border border-white/[0.08] bg-[#0A0A0A] p-5">
              <p className="font-inter text-xs text-cream/50 mb-1.5">Alapcserép, tartalékkal</p>
              <p className="font-grotesk font-bold text-xl text-cream tabular-nums">{f(r.tiles, 0)} db</p>
            </div>
          </div>
          <ul className="font-inter text-sm text-cream/70 leading-relaxed space-y-2.5 mt-6">
            <li>→ Ferde hossz az eresztől a {kind === "felnyereg" ? "felső élig" : "gerincig"}: <strong className="text-cream">{f(r.rafter, 2)} m</strong></li>
            {r.ridge > 0 && <li>→ Gerinc: <strong className="text-cream">{f(r.ridge, 2)} fm</strong></li>}
            {r.hips > 0 && <li>→ Élgerinc, a négy összesen: <strong className="text-cream">{f(r.hips, 2)} fm</strong></li>}
            <li>→ Eresz, tehát ereszcsatorna: <strong className="text-cream">{f(r.eaves, 2)} fm</strong></li>
          </ul>
        </>
      ) : <p className="font-inter text-sm text-[#D9675F]">Adj meg hosszt, szélességet és 0–75° közötti hajlásszöget.</p>}
      <p className="font-inter text-xs text-cream/35 mt-5">Téglalap alaprajzra, minden oldalon azonos hajlásszögre. A beírt számok példák. A tetőablakot, kéményt nem vonja le, a szegély-, gerinc- és kúpcserepet nem számolja.</p>
    </ToolFrame>
  );
}

/* ───────────────────────── 15. Reinforcement steel weight ───────────────────────── */

/** Nominal mass in kg/m (7,85 kg/dm³). */
const BAR_KG: Record<string, number> = { "6": 0.222, "8": 0.395, "10": 0.617, "12": 0.888, "14": 1.21, "16": 1.58, "20": 2.47, "25": 3.85 };
type Bar = { name: string; d: string; len: string; n: string };

export function AcelCalc() {
  const [bars, setBars] = useState<Bar[]>([
    { name: "Hosszvas", d: "12", len: "40", n: "4" },
    { name: "Kengyel", d: "8", len: "1,50", n: "161" },
  ]);
  const [loss, setLoss] = useState("8");

  const r = useMemo(() => {
    const by: Record<string, { m: number; kg: number }> = {};
    let kg = 0;
    for (const b of bars) {
      const m = Math.max(num(b.len), 0) * Math.max(num(b.n), 0);
      const w = m * BAR_KG[b.d];
      by[b.d] = { m: (by[b.d]?.m ?? 0) + m, kg: (by[b.d]?.kg ?? 0) + w };
      kg += w;
    }
    return { by: Object.entries(by).sort((a, b) => Number(a[0]) - Number(b[0])), kg, order: kg * (1 + Math.max(num(loss), 0) / 100) };
  }, [bars, loss]);

  const f = (n: number) => n.toLocaleString("hu-HU", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const upd = (i: number, k: keyof Bar, v: string) => setBars(bars.map((b, j) => (j === i ? { ...b, [k]: v } : b)));

  return (
    <ToolFrame label="Eszköz · acélsúly-kalkulátor" title="Betonacél súlya a vaskimutatásból">
      <div className="space-y-4 sm:space-y-2.5 mb-3">
        <p className="sm:hidden font-inter text-xs text-cream/50">Soronként: átmérő, egy szál hossza (m), darab</p>
        <div className="hidden sm:grid grid-cols-[1.4fr_0.8fr_1fr_0.8fr_2rem] gap-2 font-inter text-xs text-cream/50">
          <span>Megnevezés</span><span>Átmérő</span><span>Egy szál hossza (m)</span><span>Darab</span><span />
        </div>
        {bars.map((b, i) => (
          <div key={i} className="grid grid-cols-[1.2fr_1fr_1fr_2rem] sm:grid-cols-[1.4fr_0.8fr_1fr_0.8fr_2rem] gap-2 items-center">
            <input aria-label="Megnevezés" className={`${inputCls} col-span-4 sm:col-span-1`} value={b.name} onChange={(e) => upd(i, "name", e.target.value)} />
            <select aria-label="Átmérő" className={`${inputCls} !px-2.5`} value={b.d} onChange={(e) => upd(i, "d", e.target.value)}>
              {Object.keys(BAR_KG).map((d) => <option key={d} value={d}>Ø{d}</option>)}
            </select>
            <input aria-label="Egy szál hossza méterben" inputMode="decimal" className={inputCls} value={b.len} onChange={(e) => upd(i, "len", e.target.value)} placeholder="m" />
            <input aria-label="Darab" inputMode="decimal" className={inputCls} value={b.n} onChange={(e) => upd(i, "n", e.target.value)} placeholder="db" />
            <button type="button" aria-label="Sor törlése" onClick={() => setBars(bars.filter((_, j) => j !== i))} className="w-8 h-8 flex items-center justify-center text-cream/40 hover:text-[#D9675F] transition-colors">
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>
      <button type="button" onClick={() => setBars([...bars, { name: "", d: "10", len: "", n: "1" }])} className="inline-flex items-center gap-1.5 font-grotesk text-xs font-semibold text-gold/80 hover:text-gold mb-7">
        <Plus size={14} /> Sor hozzáadása
      </button>
      <div className="grid sm:grid-cols-2 gap-4 mb-7">
        <NumField id="ac-loss" label="Ráhagyás a rendeléshez" v={loss} set={setLoss} suffix="%" hint="Vágási hulladék, és a toldás, ha a kimutatásban nincs benne" />
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        <div className="rounded-2xl border border-white/[0.08] bg-[#0A0A0A] p-5">
          <p className="font-inter text-xs text-cream/50 mb-1.5">Számított súly</p>
          <p className="font-grotesk font-bold text-xl text-cream tabular-nums">{f(r.kg)} kg</p>
        </div>
        <div className="rounded-2xl border border-gold/40 bg-gold/[0.06] p-5">
          <p className="font-inter text-xs text-cream/50 mb-1.5">Rendelendő, ráhagyással</p>
          <p className="font-grotesk font-bold text-xl text-gold tabular-nums">{f(r.order)} kg</p>
        </div>
      </div>
      <ul className="font-inter text-sm text-cream/70 leading-relaxed space-y-2 mt-6">
        {r.by.map(([d, v]) => <li key={d}>→ Ø{d}: {f(v.m)} m, <strong className="text-cream">{f(v.kg)} kg</strong></li>)}
      </ul>
      <p className="font-inter text-xs text-cream/35 mt-5">Névleges méterenkénti súllyal számol. A beírt számok példák, a vasalást mindig a statikus terve adja meg.</p>
    </ToolFrame>
  );
}
