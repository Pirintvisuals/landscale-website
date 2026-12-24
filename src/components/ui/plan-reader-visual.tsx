"use client";

import Link from "next/link";
import { AnimatePresence, motion, MotionConfig, useAnimationFrame, useInView, useMotionValue, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check, CheckCheck, ChevronLeft, ChevronRight, FileSpreadsheet, FileText, Pause, Play, RotateCcw } from "lucide-react";
import { CALENDLY_URL } from "@/content/ui";
import { localize, type Locale } from "@/lib/i18n";

/*
 * Detailed walkthrough of Tervolvasó (Plan Reader) for its own page. The homepage gives the quick overview.
 * One clock drives everything: each step has a length and a number of beats, and elements appear beat by beat.
 * The floor plan stays mounted between steps and only its viewBox moves, so it reads as one camera move.
 *
 * Line counts (424 = 161 + 11 + 56 + 196) are from a real run on PDF plans of one family house, the same
 * house the program was developed on (say so wherever the counts are shown). Quantities are altered on purpose, so no client
 * figure is public. The slab area is the sum of the 11 indoor ROOMS, so the drawing adds up. No client, address or town is shown.
 */

const MATCH = 161, DIFFER = 11, ESTIMATE = 56, TOTAL = 424;
const OWN = MATCH + DIFFER + ESTIMATE;
const LEFT = TOTAL - OWN;

const GOLD = "#D4AF37";
const RED = "#D9675F";
const EASE = [0.65, 0, 0.35, 1] as const;
const CARD = { background: "rgba(245,241,232,0.035)", border: "1px solid rgba(245,241,232,0.08)" };

type Scene = "files" | "sheets" | "plan" | "elevation" | "rebar" | "lines" | "excel";
// Order matters: copy in CONTENT.steps follows it.
const STEPS: { scene: Scene; ms: number; beats: number; cam?: string }[] = [
  { scene: "files", ms: 3800, beats: 5 },
  { scene: "sheets", ms: 4200, beats: 3 },
  { scene: "plan", ms: 4200, beats: 3, cam: "236 196 172 116" }, // title block
  { scene: "plan", ms: 5200, beats: 3, cam: "14 4 362 258" }, // rooms
  { scene: "plan", ms: 4800, beats: 3, cam: "18 18 352 240" }, // openings
  { scene: "elevation", ms: 4600, beats: 3 },
  { scene: "rebar", ms: 4800, beats: 4 },
  { scene: "lines", ms: 5400, beats: 4 },
  { scene: "plan", ms: 5800, beats: 4, cam: "10 104 188 146" }, // the bike store
  { scene: "plan", ms: 5600, beats: 4, cam: "14 4 362 258" }, // estimate
  { scene: "lines", ms: 5000, beats: 3 },
  { scene: "excel", ms: 4800, beats: 4 },
];
const S = { mask: 2, rooms: 3, openings: 4, diff: 8, estimate: 9, approve: 10 };
const LAST = STEPS.length - 1;
// First step of each chapter: reading, measuring, comparing, result.
const CHAPTERS = [0, 3, 7, 10];
const beatAt = (step: number, ms: number) => {
  const { ms: total, beats } = STEPS[step];
  return Math.max(0, Math.min(beats, Math.floor((ms - 400) / ((total - 1500) / beats)) + 1));
};

type StepCopy = { tab: string; title: string; text: string; facts: [string, string][]; note?: string };
type Copy = {
  name: string; chapters: string[]; steps: StepCopy[];
  files: [string, string][]; optional: string; sheets: string[]; scaleOk: string;
  rooms: string[]; block: [string, string][];
  elevation: { brick: string; render: string; plinth: string };
  rebar: { head: string[]; rows: [string, string][]; sum: [string, string]; printed: [string, string] };
  estimate: string;
  lines: string; approve: string; approved: string;
  excel: { tabs: [string, string]; head: string[]; rows: [string, string, string, string][] };
  note: string;
  more: { live: string; call: string; short: string; home: string };
  play: string; pause: string; prev: string; next: string; replay: string;
};

const CONTENT: Record<Locale, Copy> = {
  hu: {
    name: "Tervolvasó, lépésről lépésre",
    chapters: ["Beolvasás", "Mérés", "Összevetés", "Eredmény"],
    steps: [
      { tab: "Feltöltés", title: "Feltöltöd a tervcsomagot", text: "A tervlapokkal már indulhat, a műszaki leírás és a költségvetés mehet mellé. Jöhet PDF, DWG, DXF, IFC, Excel, vagy az egész mappa egy zipben.", facts: [["Tervlap", "17"], ["Műszaki leírás", "12 oldal"], ["Költségvetés", "opcionális"]] },
      { tab: "Lapok", title: "Besorolja a lapokat", text: "Felismeri, melyik lapon mi van, és mindegyiken ellenőrzi a méretarányt. Rossz méretaránnyal minden szám rossz lenne.", facts: [["Építészeti lap", "8 besorolva"], ["Ismétlődő lap", "kihagyva"], ["Méretarány", "ellenőrizve"]] },
      { tab: "Kitakarás", title: "Kitakarja a személyes adatokat", text: "Eltünteti a rajzról, kié a ház és hol épül. Innentől a kitakart rajzzal dolgozik.", facts: [["Megrendelő neve", "kitakarva"], ["Cím", "kitakarva"], ["Helyrajzi szám", "kitakarva"]] },
      { tab: "Helyiségek", title: "Kiméri a helyiségeket", text: "Kiolvassa a rajzra írt területeket, aztán a falak között maga is megméri őket, és a kettőt összeveti.", facts: [["Helyiségpecsét", "13 kiolvasva"], ["Helyiség", "11 kimérve"], ["Legnagyobb eltérés", "0,6%"]] },
      { tab: "Nyílások", title: "Megkeresi az ajtókat és ablakokat", text: "Minden kiírt nyílásméretet párosít egy ugyanolyan széles nyílással a falban, így kiderül, ha egy kimaradt vagy duplán szerepel.", facts: [["Külső nyílás", "12"], ["Belső nyílás", "12"], ["Összesen", "24"]] },
      { tab: "Homlokzat", title: "Kiméri a homlokzatokat", text: "Külön méri a burkolatot, a vakolatot és a lábazatot, és megkeresi rajtuk az alaprajz külső nyílásait.", facts: [["Homlokzat", "4"], ["Felületek", "külön kimérve"], ["Külső nyílás", "12 / 12 megvan"]] },
      { tab: "Vaslista", title: "Összeadja a vaslistákat", text: "A statikai lapokról átmérőnként összeadja a betonacélt, majd ellenőrzi a lapon szereplő összesítővel.", facts: [["Betonacél Ø10", "3,918 t"], ["Lapösszesítő", "3,918 t"], ["Eltérés", "nincs"]] },
      { tab: "Összevetés", title: "Összeveti a költségvetéssel", text: `Ha a költségvetést is feltöltötted, mind a ${TOTAL} tételén végigmegy. ${OWN} tételhez ad saját számot, a többit te töltöd ki.`, facts: [["Egyezik", `${MATCH}`], ["Eltér", `${DIFFER}`], ["Becslés", `${ESTIMATE}`], ["Te töltöd ki", `${LEFT}`]] },
      { tab: "Eltérés", title: "Megmutatja, mi maradt ki", text: "Padló hőszigetelés, aljzatbeton alá. A két szám különbsége pont egy helyiség: a kerékpártároló.", facts: [["Tervező", "41,60 m²"], ["Program", "48,85 m²"], ["Hiányzik", "7,25 m²"]], note: "Fix áras ajánlatnál ez a te hasznodból menne el." },
      { tab: "Becslés", title: "Ha becsül, leírja, hogyan", text: "Födémzsaluzás. A rajz nem ad pontos számot, ezért kiírja a képletet és a feltételezést. Ha te máshogy számolod, a te szabályod lesz a beállítás.", facts: [["Tervező", "188,60 m²"], ["Program", "186,35 m²"], ["Pontosság", "±10%"]] },
      { tab: "Jóváhagyás", title: "Átnézed és jóváhagyod", text: "Az egyezéseket egy gombbal elfogadod. Az idődet az eltérésekre és a becslésekre szánod, és minden tételnél te döntesz.", facts: [["Egy gombbal kész", `${MATCH}`], ["Átnézed", `${DIFFER + ESTIMATE}`], ["Te töltöd ki", `${LEFT}`]] },
      { tab: "Excel", title: "Excelben kapod meg", text: "A megszokott költségvetési formában, minden szám mellett a forrással. Az árazás nálad marad.", facts: [["Összevetés", "külön lapon"], ["Kérdések a tervezőnek", "külön lapon"], ["Forrás", "minden számnál"]] },
    ],
    files: [["Építészeti tervlapok.pdf", "8 lap"], ["Statikai terv, vaslisták.pdf", "5 lap"], ["Gépészeti terv.pdf", "4 lap"], ["Műszaki leírás.pdf", "12 oldal"], ["Költségvetés.xlsx", "424 tétel"]],
    optional: "opcionális",
    sheets: ["Helyszínrajz", "Alaprajz", "Alapozás", "Metszet", "Homlokzat", "Tetőterv", "Rétegrend", "Részletek"],
    scaleOk: "méretarány",
    rooms: ["Garázs", "Kerékpártároló", "Háztartási", "Nappali", "Konyha", "Fürdő", "Közlekedő", "Háló", "Szoba", "Előszoba", "Dolgozó", "Terasz", "Bejárat"],
    block: [["Megrendelő", "Minta Megrendelő"], ["Cím", "Mintaváros, Minta utca 1."], ["Hrsz.", "0000/0"], ["Rajz", "Földszinti alaprajz  M 1:100"]],
    elevation: { brick: "burkolat", render: "vakolat", plinth: "lábazat" },
    rebar: { head: ["Statikai lap", "Ø10 betonacél"], rows: [["Alapozás", "1,246 t"], ["Födém", "1,688 t"], ["Koszorúk, gerendák", "0,984 t"]], sum: ["A program összege", "3,918 t"], printed: ["A lapon szereplő összesítő", "3,918 t"] },
    estimate: "11 helyiség területe = 186,35 m²",
    lines: "a költségvetés tételei", approve: "Összes egyezés jóváhagyása", approved: "tétel jóváhagyva",
    excel: { tabs: ["Összevetés", "Kérdések"], head: ["Tétel", "Tervező", "Program", "Forrás"], rows: [["Betonacél Ø10", "3,918 t", "3,918 t", "vaslisták"], ["Sáv- és lemezalap", "46,10 m³", "46,32 m³", "alapozási terv"], ["Padló hőszigetelés", "41,60 m²", "48,85 m²", "helyiséglista"], ["Födémzsaluzás", "188,60 m²", "186,35 m²", "becslés, képlettel"]] },
    note: "A tételszámok egy valódi családi ház próbafutásából valók. A programot ugyanezen a házon fejlesztettem, más terveken az arány eltérhet. A rajz és a mennyiségek mintaadatok.",
    more: { live: "Az igazi programot élőben, egy hívásban mutatom meg.", call: "Hívás foglalása", short: "Elég egy gyors áttekintés?", home: "Irány a főoldal" },
    play: "Lejátszás", pause: "Megállítás", prev: "Előző lépés", next: "Következő lépés", replay: "Lejátszás elölről",
  },
  en: {
    name: "Plan Reader, step by step",
    chapters: ["Reading", "Measuring", "Comparing", "Result"],
    steps: [
      { tab: "Upload", title: "You upload the plan set", text: "The drawings are enough to start. Add the specification and the bill of quantities if you have them. PDF, DWG, DXF, IFC, Excel, or the whole folder in one zip.", facts: [["Drawing sheets", "17"], ["Specification", "12 pages"], ["Bill of quantities", "optional"]] },
      { tab: "Sheets", title: "It sorts the sheets", text: "It works out what each sheet shows and checks the scale on every one. With a wrong scale, every number would be wrong.", facts: [["Architectural sheets", "8 sorted"], ["Duplicate sheet", "left out"], ["Scale", "checked"]] },
      { tab: "Cover", title: "It covers personal data", text: "It removes whose house it is and where it's being built. From here on it works with the covered drawing.", facts: [["Client name", "covered"], ["Address", "covered"], ["Plot number", "covered"]] },
      { tab: "Rooms", title: "It measures the rooms", text: "It reads the areas printed on the drawing, then measures between the walls itself and compares the two.", facts: [["Room stamps", "13 read"], ["Rooms", "11 measured"], ["Largest difference", "0.6%"]] },
      { tab: "Openings", title: "It finds the doors and windows", text: "Every printed opening size is matched to a gap of the same width in a wall, which shows if one was missed or counted twice.", facts: [["External openings", "12"], ["Internal openings", "12"], ["Total", "24"]] },
      { tab: "Elevations", title: "It measures the elevations", text: "It measures cladding, render and plinth separately, and finds the plan's external openings on them.", facts: [["Elevations", "4"], ["Surfaces", "measured separately"], ["External openings", "12 / 12 found"]] },
      { tab: "Rebar", title: "It adds up the rebar", text: "It adds the reinforcement from the structural sheets by diameter, then checks it against the total printed on the sheet.", facts: [["Rebar Ø10", "3.918 t"], ["Sheet total", "3.918 t"], ["Difference", "none"]] },
      { tab: "Compare", title: "It compares every line", text: `If you uploaded the bill of quantities too, it goes through all ${TOTAL} lines. It gives its own number for ${OWN} of them, and you fill in the rest.`, facts: [["Match", `${MATCH}`], ["Differ", `${DIFFER}`], ["Estimated", `${ESTIMATE}`], ["You fill in", `${LEFT}`]] },
      { tab: "Difference", title: "It shows what was left out", text: "Floor insulation under the screed. The gap between the two numbers is exactly one room: the bike store.", facts: [["Designer", "41.60 m²"], ["Program", "48.85 m²"], ["Missing", "7.25 m²"]], note: "On a fixed-price bid, that comes out of your margin." },
      { tab: "Estimate", title: "If it estimates, it says how", text: "Slab formwork. The drawing gives no exact number, so it writes down the formula and the assumption. If you measure it differently, your rule becomes the setting.", facts: [["Designer", "188.60 m²"], ["Program", "186.35 m²"], ["Accuracy", "±10%"]] },
      { tab: "Approve", title: "You review and approve", text: "Accept the matches in one click. Spend your time on the differences and estimates, and decide on every line yourself.", facts: [["Done in one click", `${MATCH}`], ["You review", `${DIFFER + ESTIMATE}`], ["You fill in", `${LEFT}`]] },
      { tab: "Excel", title: "You get it in Excel", text: "In the usual cost-estimate layout, with the source next to every number. Pricing stays with you.", facts: [["Comparison", "own sheet"], ["Questions for the designer", "own sheet"], ["Source", "on every number"]] },
    ],
    files: [["Architectural drawings.pdf", "8 sheets"], ["Structural, rebar schedules.pdf", "5 sheets"], ["MEP drawings.pdf", "4 sheets"], ["Specification.pdf", "12 pages"], ["Bill of quantities.xlsx", "424 lines"]],
    optional: "optional",
    sheets: ["Site plan", "Floor plan", "Foundations", "Section", "Elevation", "Roof plan", "Build-ups", "Details"],
    scaleOk: "scale",
    rooms: ["Garage", "Bike store", "Utility", "Living room", "Kitchen", "Bathroom", "Hallway", "Bedroom", "Room", "Entrance", "Study", "Terrace", "Porch"],
    block: [["Client", "Sample Client"], ["Address", "1 Sample Street, Sampletown"], ["Plot", "0000/0"], ["Drawing", "Ground floor plan  1:100"]],
    elevation: { brick: "cladding", render: "render", plinth: "plinth" },
    rebar: { head: ["Structural sheet", "Rebar Ø10"], rows: [["Foundations", "1.246 t"], ["Slab", "1.688 t"], ["Ring beams, beams", "0.984 t"]], sum: ["The program's total", "3.918 t"], printed: ["Total printed on the sheet", "3.918 t"] },
    estimate: "Area of 11 rooms = 186.35 m²",
    lines: "lines in the bill of quantities", approve: "Approve all matches", approved: "lines approved",
    excel: { tabs: ["Comparison", "Questions"], head: ["Line", "Designer", "Program", "Source"], rows: [["Rebar Ø10", "3.918 t", "3.918 t", "rebar schedules"], ["Strip & slab footings", "46.10 m³", "46.32 m³", "foundation plan"], ["Floor insulation", "41.60 m²", "48.85 m²", "room schedule"], ["Slab formwork", "188.60 m²", "186.35 m²", "estimate + formula"]] },
    note: "The line counts come from a test run on a real family house. I developed the program on that same house, so the split may differ on other plans. The drawing and the quantities are sample data.",
    more: { live: "I show the real program live, on a call.", call: "Book a call", short: "Just want a quick overview?", home: "Go to the homepage" },
    play: "Play", pause: "Pause", prev: "Previous step", next: "Next step", replay: "Play from the start",
  },
};

/** auto: runs through to the end. step: plays the chosen step, then waits. paused: clock stopped. */
type Mode = "auto" | "step" | "paused";

export function PlanReaderVisual({ lang = "en" }: { lang?: Locale }) {
  const c = CONTENT[lang];
  const [{ step, beat }, setPosState] = useState({ step: 0, beat: 0 });
  // The frame loop can run once more before React re-renders, so it reads the position from here, not from state.
  const pos = useRef({ step: 0, beat: 0 });
  const [mode, setMode] = useState<Mode>("auto");
  const [ended, setEnded] = useState(false);
  const elapsed = useRef(0);
  const lastFrame = useRef(0);
  const progress = useMotionValue(0);
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root, { amount: 0.35 });
  const reduced = useReducedMotion();

  const setPos = (next: { step: number; beat: number }) => {
    pos.current = next;
    setPosState(next);
  };
  const show = (next: number, finished = false) => {
    elapsed.current = finished ? STEPS[next].ms : 0;
    progress.set(finished ? 1 : 0);
    setEnded(false);
    setPos({ step: next, beat: finished ? STEPS[next].beats : 0 });
  };

  // Reduced motion: no autoplay, every step opens finished.
  useEffect(() => {
    if (!reduced) return;
    setMode("paused");
    elapsed.current = STEPS[0].ms;
    progress.set(1);
    setPos({ step: 0, beat: STEPS[0].beats });
  }, [reduced, progress]);

  // Real time between frames: framer caps its own delta, which made the demo crawl on slow screens.
  useAnimationFrame((now) => {
    const delta = now - lastFrame.current;
    lastFrame.current = now;
    if (mode === "paused" || !inView) return;
    const { step, beat } = pos.current;
    const { ms } = STEPS[step];
    if (elapsed.current >= ms) {
      if (mode === "auto" && step < LAST) show(step + 1);
      else { setMode("paused"); setEnded(step === LAST); }
      return;
    }
    elapsed.current = Math.min(ms, elapsed.current + Math.min(delta, 1000));
    progress.set(elapsed.current / ms);
    const b = beatAt(step, elapsed.current);
    if (b !== beat) setPos({ step, beat: b });
  });

  const goTo = (next: number) => {
    setMode(reduced ? "paused" : "step");
    show(next, !!reduced);
  };
  const toggle = () => {
    if (mode === "auto") return setMode("paused");
    if (ended || (step === LAST && elapsed.current >= STEPS[LAST].ms)) show(0);
    setMode("auto");
  };

  const s = c.steps[step];
  const { scene, cam } = STEPS[step];
  const chapter = CHAPTERS.filter((first) => first <= step).length - 1;
  const PlayIcon = mode === "auto" ? Pause : ended ? RotateCcw : Play;
  const playLabel = mode === "auto" ? c.pause : ended ? c.replay : c.play;

  return (
    <MotionConfig reducedMotion="user">
      <div ref={root} role="group" aria-label={c.name}>
        <div className="rounded-2xl border border-white/[0.08] bg-[#0D0D0D] overflow-hidden shadow-[0_0_80px_rgba(212,175,55,0.07)]">

          {/* Steps */}
          <div className="grid grid-cols-12 gap-1 lg:gap-1.5 px-4 sm:px-6 pt-3">
            {c.steps.map((item, i) => (
              <button key={item.tab} type="button" onClick={() => goTo(i)} aria-label={`${i + 1}. ${item.tab}`} aria-current={i === step ? "step" : undefined}
                className="group text-left py-3 min-w-0">
                <span className="block h-1 rounded-full bg-white/[0.09] group-hover:bg-white/20 overflow-hidden transition-colors">
                  {i === step
                    ? <motion.span className="block h-full rounded-full bg-gold origin-left" style={{ scaleX: progress }} />
                    : <span className={`block h-full rounded-full bg-gold transition-opacity duration-500 ${i < step ? "opacity-60" : "opacity-0"}`} />}
                </span>
                <span className={`hidden lg:block font-inter text-xs mt-2 truncate transition-colors duration-500 ${i === step ? "text-gold" : "text-cream/50 group-hover:text-cream/80"}`}>{item.tab}</span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.75fr_1fr] gap-4 lg:gap-6 px-4 sm:px-6 pb-4">
            {/* Picture */}
            <div aria-hidden className="relative h-[270px] sm:h-[400px] lg:h-[480px] rounded-xl overflow-hidden"
              style={{ ...CARD, backgroundImage: "linear-gradient(rgba(212,175,55,0.045) 1px,transparent 1px),linear-gradient(90deg,rgba(212,175,55,0.045) 1px,transparent 1px)", backgroundSize: "24px 24px" }}>
              <AnimatePresence initial={false}>
                <motion.div key={scene} className="absolute inset-0 p-3 sm:p-6"
                  initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.02 }} transition={{ duration: 0.45, ease: EASE }}>
                  {scene === "files" && <FilesScene c={c} beat={beat} />}
                  {scene === "sheets" && <SheetsScene c={c} beat={beat} />}
                  {scene === "plan" && <PlanScene c={c} step={step} beat={beat} cam={cam!} />}
                  {scene === "elevation" && <ElevationScene c={c} beat={beat} />}
                  {scene === "rebar" && <RebarScene c={c} beat={beat} />}
                  {scene === "lines" && <LinesScene c={c} beat={beat} approving={step === S.approve} />}
                  {scene === "excel" && <ExcelScene c={c} beat={beat} />}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Explanation */}
            <div className="relative h-[330px] sm:h-[270px] lg:h-[480px]">
              <AnimatePresence initial={false}>
                <motion.div key={step} className="absolute inset-0 flex flex-col lg:justify-center"
                  initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.4, delay: 0.12, ease: EASE } }} exit={{ opacity: 0, y: -10, transition: { duration: 0.18 } }}>
                  <p className="font-inter text-xs text-gold/90 mb-2">{c.chapters[chapter]} · {step + 1} / {STEPS.length}</p>
                  <h3 className="font-grotesk font-bold text-xl lg:text-[28px] text-cream leading-tight tracking-tight mb-2 lg:mb-4">{s.title}</h3>
                  <p className="font-inter text-sm lg:text-base text-cream/70 leading-relaxed mb-3 lg:mb-6">{s.text}</p>
                  <dl>
                    {s.facts.map(([label, value], i) => (
                      <Reveal key={label} on={beat > i} className="flex items-baseline justify-between gap-4 py-1.5 lg:py-2.5 border-t border-white/[0.07]">
                        <dt className="font-inter text-[13px] lg:text-sm text-cream/60 flex items-center gap-2">
                          {scene === "lines" && s.facts.length === 4 && <Swatch kind={i} />}{label}
                        </dt>
                        <dd className="font-grotesk font-bold text-sm lg:text-lg whitespace-nowrap" style={{ color: step === S.diff && i === 2 ? RED : "#F5F1E8" }}>{value}</dd>
                      </Reveal>
                    ))}
                  </dl>
                  {s.note && <Reveal on={beat > 3} className="font-inter text-[13px] lg:text-sm text-cream/85 leading-snug mt-2 lg:mt-4 pl-3 border-l-2 border-[#D9675F]">{s.note}</Reveal>}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 border-t border-white/[0.07]">
            <button type="button" onClick={() => goTo(Math.max(0, step - 1))} disabled={step === 0} aria-label={c.prev}
              className="h-11 px-3 sm:px-4 rounded-full flex items-center gap-1.5 font-inter text-sm text-cream/80 border border-white/15 hover:border-gold/50 hover:text-gold transition-colors disabled:opacity-30 disabled:pointer-events-none">
              <ChevronLeft size={17} /><span className="hidden sm:inline">{c.prev}</span>
            </button>
            <button type="button" onClick={toggle} className="h-11 px-5 rounded-full flex items-center gap-2 font-inter text-sm text-gold border border-gold/40 hover:bg-gold/10 transition-colors">
              <PlayIcon size={16} />{playLabel}
            </button>
            <button type="button" onClick={() => goTo(Math.min(LAST, step + 1))} disabled={step === LAST} aria-label={c.next}
              className="h-11 px-3 sm:px-4 rounded-full flex items-center gap-1.5 font-inter text-sm text-cream/80 border border-white/15 hover:border-gold/50 hover:text-gold transition-colors disabled:opacity-30 disabled:pointer-events-none">
              <span className="hidden sm:inline">{c.next}</span><ChevronRight size={17} />
            </button>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-x-10 gap-y-2 mt-5 font-inter text-sm text-cream/70">
          <p>{c.more.live}{" "}
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="inline-block py-2 whitespace-nowrap font-semibold text-gold underline underline-offset-4 decoration-gold/40 hover:decoration-gold transition-colors">{c.more.call}</a>
          </p>
          <p>{c.more.short}{" "}
            <Link href={localize("/", lang)} className="inline-block py-2 whitespace-nowrap text-cream underline underline-offset-4 decoration-cream/30 hover:text-gold hover:decoration-gold transition-colors">{c.more.home}</Link>
          </p>
        </div>
        <p className="font-inter text-xs text-cream/50 leading-relaxed mt-3 max-w-3xl">{c.note}</p>
      </div>
    </MotionConfig>
  );
}

function Reveal({ on, className, children }: { on: boolean; className?: string; children: ReactNode }) {
  return (
    <motion.div className={className} initial={false} animate={{ opacity: on ? 1 : 0, y: on ? 0 : 10 }} transition={{ duration: 0.4, ease: EASE }}>
      {children}
    </motion.div>
  );
}

const SWATCHES = [
  { background: GOLD },
  { background: RED },
  { background: "transparent", border: "1.5px solid #E8CF7A" },
  { background: "rgba(245,241,232,0.18)" },
];
const Swatch = ({ kind }: { kind: number }) => <span className="w-2.5 h-2.5 rounded-[3px] flex-shrink-0" style={SWATCHES[kind]} />;

/* ---------- Scenes ---------- */

function FilesScene({ c, beat }: { c: Copy; beat: number }) {
  return (
    <div className="h-full max-w-xl mx-auto flex flex-col justify-center gap-2 sm:gap-3">
      {c.files.map(([name, meta], i) => (
        <motion.div key={name} initial={false} animate={{ opacity: beat > i ? 1 : 0, y: beat > i ? 0 : -26 }} transition={{ duration: 0.52, ease: EASE }}
          className="rounded-lg px-3 sm:px-4 py-2 sm:py-3.5 flex items-center gap-3 bg-[#141414] border border-white/10">
          {name.endsWith(".xlsx") ? <FileSpreadsheet size={18} className="text-cream/70 flex-shrink-0" /> : <FileText size={18} className="text-gold/80 flex-shrink-0" />}
          <span className="font-inter text-[13px] sm:text-[15px] text-cream/85 flex-1 truncate">{name}</span>
          {name.endsWith(".xlsx") && <span className="font-inter text-[11px] sm:text-xs text-gold border border-gold/40 rounded-full px-2 py-0.5 whitespace-nowrap">{c.optional}</span>}
          <span className={`font-inter text-xs sm:text-[13px] text-cream/60 whitespace-nowrap ${name.endsWith(".xlsx") ? "hidden sm:inline" : ""}`}>{meta}</span>
        </motion.div>
      ))}
    </div>
  );
}

// Tiny line drawings, one per sheet type, in the order of Copy.sheets.
const SHEET_ART = [
  "M6 8H54V32H6Z M20 14H38V26H20Z M6 36H54",
  "M8 6H52V34H8Z M26 6V34 M26 20H52 M38 20V34",
  "M8 8H52V32H8Z M13 13H47V27H13Z M30 13V27",
  "M8 34V18L30 6L52 18V34Z M8 24H52 M30 24V34",
  "M8 34V18H52V34Z M4 18L30 5L56 18 M14 23H22V29H14Z M34 23H44V34",
  "M8 7H52V33H8Z M8 7L20 20H40L52 7 M8 33L20 20 M52 33L40 20",
  "M10 9H50 M10 14H50 M10 21H50 M10 25H50 M10 32H50",
  "M8 8H26V20H8Z M34 8H52V20H34Z M8 26H26V34H8Z M34 26H52V34H34Z",
];

function SheetsScene({ c, beat }: { c: Copy; beat: number }) {
  return (
    <div className="h-full grid grid-cols-4 content-center gap-2 sm:gap-4">
      {c.sheets.map((name, i) => (
        <motion.div key={name} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.1 + i * 0.06, ease: EASE }}
          className="rounded-lg p-1.5 sm:p-3 bg-[#141414] border border-white/10">
          <svg viewBox="0 0 60 40" className="w-full block">
            <motion.path d={SHEET_ART[i]} fill="none" stroke={GOLD} strokeOpacity={0.75} strokeWidth="0.9"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.04, delay: 0.2 + i * 0.06, ease: "easeInOut" }} />
          </svg>
          <motion.p initial={false} animate={{ opacity: beat > 0 ? 1 : 0 }} transition={{ duration: 0.33, delay: i * 0.05 }}
            className="font-inter text-[10.5px] sm:text-[13px] text-cream/85 mt-1.5 truncate">{name}</motion.p>
          <motion.p initial={false} animate={{ opacity: beat > 2 ? 1 : 0 }} transition={{ duration: 0.33, delay: i * 0.05 }}
            className="font-inter text-[11px] text-gold flex items-center gap-1"><Check size={12} strokeWidth={3} className="flex-shrink-0" /><span className="hidden sm:inline truncate">{c.scaleOk}</span></motion.p>
        </motion.div>
      ))}
    </div>
  );
}

// [x, y, width, height, printed area]. 365 square units = 1 m². The last two are outdoors: read, not measured.
const ROOMS: [number, number, number, number, number][] = [
  [24, 36, 110, 138, 41.6], [24, 174, 43, 62, 7.25], [67, 174, 67, 62, 11.4], [134, 36, 110, 90, 27.1],
  [244, 36, 70, 90, 17.3], [314, 36, 50, 90, 12.3], [134, 126, 230, 24, 15.1], [134, 150, 80, 86, 18.9],
  [214, 150, 64, 86, 15.1], [278, 150, 44, 86, 10.4], [322, 150, 42, 86, 9.9],
  [134, 10, 110, 26, 7.8], [278, 236, 44, 20, 2.4],
];
const INDOOR = 11;
const GARAGE = 0, BIKE = 1;
// [x, y, length, vertical]: 12 external, then 12 internal.
const OPENINGS: [number, number, number, boolean][] = [
  [24, 70, 60, true], [34, 236, 16, false], [85, 236, 24, false], [148, 36, 34, false], [196, 36, 34, false], [262, 36, 30, false],
  [364, 64, 20, true], [156, 236, 34, false], [230, 236, 30, false], [291, 236, 20, false], [332, 236, 22, false], [364, 178, 28, true],
  [38, 174, 14, false], [94, 174, 14, false], [134, 131, 14, true], [180, 126, 18, false], [270, 126, 14, false], [332, 126, 13, false],
  [244, 64, 34, true], [166, 150, 14, false], [238, 150, 14, false], [292, 150, 16, false], [322, 184, 14, true], [337, 150, 13, false],
];
const EXTERNAL = 12;
const INNER_WALLS = "M134 36V236 M24 174H134 M67 174V236 M134 126H364 M134 150H364 M244 36V126 M314 36V126 M214 150V236 M278 150V236 M322 150V236";

function PlanScene({ c, step, beat, cam }: { c: Copy; step: number; beat: number; cam: string }) {
  const area = (v: number) => `${v.toFixed(v === 41.6 || v === 7.25 ? 2 : 1).replace(".", c === CONTENT.hu ? "," : ".")} m²`;
  const soft = { duration: 0.52, ease: EASE };
  const masked = step > S.mask || (step === S.mask && beat > 0);
  const measuring = step === S.rooms && beat > 1;
  const diff = step === S.diff;
  const fill = (i: number) => {
    if (i >= INDOOR) return 0;
    if (diff) return i === GARAGE && beat > 0 ? 0.2 : 0;
    if (step === S.estimate) return beat > 1 ? 0.22 : 0;
    return measuring ? 0.16 : 0;
  };
  return (
    <div className="relative h-full">
      <motion.svg className="w-full h-full block" preserveAspectRatio="xMidYMid meet"
        initial={{ viewBox: cam }} animate={{ viewBox: cam }} transition={{ duration: 1.04, ease: EASE }}>
        {/* sheet frame */}
        <rect x="8" y="4" width="392" height="306" fill="none" stroke="rgba(245,241,232,0.14)" strokeWidth="0.8" />

        {ROOMS.slice(0, INDOOR).map(([x, y, w, h], i) => (
          <motion.rect key={i} x={x} y={y} width={w} height={h} fill={GOLD} initial={false} animate={{ fillOpacity: fill(i) }}
            transition={{ ...soft, delay: measuring || step === S.estimate ? i * 0.08 : 0 }} />
        ))}

        {/* walls */}
        <path d={INNER_WALLS} fill="none" stroke="rgba(245,241,232,0.6)" strokeWidth="1.8" />
        <rect x="24" y="36" width="340" height="200" fill="none" stroke="rgba(245,241,232,0.75)" strokeWidth="3.4" />
        {ROOMS.slice(INDOOR).map(([x, y, w, h]) => <rect key={y} x={x} y={y} width={w} height={h} fill="none" stroke="rgba(245,241,232,0.35)" strokeWidth="0.8" strokeDasharray="3 2.5" />)}

        {/* openings: gaps in the walls, marked when matched */}
        {OPENINGS.map(([x, y, len, vertical], i) => {
          const found = step === S.openings && beat > (i < EXTERNAL ? 0 : 1);
          const end = vertical ? { x2: x, y2: y + len } : { x2: x + len, y2: y };
          return (
            <g key={i}>
              <line x1={x} y1={y} {...end} stroke="#0F0F0F" strokeWidth="4.2" />
              <line x1={x} y1={y} {...end} stroke="rgba(245,241,232,0.45)" strokeWidth="0.7" />
              <motion.line x1={x} y1={y} {...end} stroke={GOLD} strokeWidth="4" initial={false} animate={{ opacity: found ? 1 : 0 }} transition={{ duration: 0.33, delay: found ? (i % EXTERNAL) * 0.06 : 0 }} />
            </g>
          );
        })}

        {/* room stamps */}
        {ROOMS.map(([x, y, w, h, a], i) => {
          const isDiffRoom = diff && (i === GARAGE || i === BIKE);
          const quiet = (diff && !isDiffRoom) || step === S.openings;
          const read = step !== S.rooms || beat > 0;
          const flat = h < 30;
          const size = i === BIKE ? 5.4 : flat || w < 46 ? 6.6 : 8;
          const cx = x + w / 2, cy = y + h / 2;
          return (
            <motion.g key={i} initial={false} animate={{ opacity: quiet ? 0.3 : read ? 1 : 0.25 }} transition={{ duration: 0.39, delay: step === S.rooms ? i * 0.05 : 0 }}
              fontFamily="Inter, sans-serif" textAnchor="middle">
              {!diff && <text className="sm:hidden" x={cx} y={cy + 4} fontSize={w < 46 ? 10 : 12.5} fill={GOLD}>{area(a).replace(" m²", "")}</text>}
              <g className={diff ? undefined : "hidden sm:inline"}>
              {flat && w > 60
                ? <text x={cx} y={cy + 2.4} fontSize={size} fill="rgba(245,241,232,0.8)">{c.rooms[i]} <tspan fill={GOLD}>{area(a)}</tspan></text>
                : <>
                  <text x={cx} y={cy - 1} fontSize={size} fill="rgba(245,241,232,0.88)">{c.rooms[i]}</text>
                  <text x={cx} y={cy + size + 0.5} fontSize={size} fill={diff && i === BIKE ? RED : GOLD}>{area(a)}</text>
                </>}
              </g>
            </motion.g>
          );
        })}

        {/* the room that was left out */}
        <motion.rect x="26.5" y="176" width="39" height="57.5" rx="1" fill={RED} stroke={RED} strokeWidth="1.8" initial={false}
          animate={{ pathLength: diff && beat > 2 ? 1 : 0, strokeOpacity: diff && beat > 2 ? 1 : 0, fillOpacity: diff && beat > 2 ? 0.14 : 0 }} transition={{ duration: 0.72, ease: EASE }} />

        {/* title block */}
        <motion.g fontFamily="Inter, sans-serif" fontSize="6" initial={false} animate={{ opacity: step === S.mask ? 1 : 0 }} transition={soft}>
          <rect x="248" y="262" width="148" height="44" fill="#111" stroke="rgba(245,241,232,0.35)" strokeWidth="0.7" />
          {c.block.map(([label, value], i) => (
            <g key={label}>
              {i > 0 && <line x1="248" x2="396" y1={262 + i * 11} y2={262 + i * 11} stroke="rgba(245,241,232,0.2)" strokeWidth="0.5" />}
              <text x="252" y={269.6 + i * 11} fill="rgba(245,241,232,0.55)">{label}</text>
              <text x="292" y={269.6 + i * 11} fill="rgba(245,241,232,0.9)">{value}</text>
              {i < 3 && <motion.rect x="290" y={263.6 + i * 11} height="7.8" fill={GOLD} initial={false}
                animate={{ width: masked && (step > S.mask || beat > i) ? 102 : 0 }} transition={{ duration: 0.59, ease: EASE }} />}
            </g>
          ))}
        </motion.g>
      </motion.svg>

      <motion.p initial={false} animate={{ opacity: step === S.estimate && beat > 2 ? 1 : 0, y: step === S.estimate && beat > 2 ? 0 : 10 }} transition={soft}
        className="absolute bottom-0 inset-x-0 mx-auto w-fit max-w-full rounded-lg px-3 py-2 bg-[#141414] border border-gold/40 font-inter text-xs sm:text-sm text-cream/90 text-center">{c.estimate}</motion.p>
    </div>
  );
}

// Openings on the front elevation line up with the plan's lower wall.
const FRONT: [number, number, number, number][] = [[34, 156, 18, 54], [85, 160, 24, 26], [156, 156, 34, 30], [230, 156, 30, 30], [291, 154, 20, 56], [332, 160, 22, 26]];

function ElevationScene({ c, beat }: { c: Copy; beat: number }) {
  const draw = (delay: number) => ({ initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: 0.91, delay, ease: "easeInOut" as const } });
  const tint = (on: boolean, delay: number, o: number) => ({ initial: { fillOpacity: 0 }, animate: { fillOpacity: on ? o : 0 }, transition: { duration: 0.52, delay, ease: EASE } });
  const label = (x: number, y: number, text: string, delay: number) => (
    <motion.text x={x} y={y} fontSize="9" fontFamily="Inter, sans-serif" textAnchor="middle" fill="#F5F1E8" initial={{ opacity: 0 }} animate={{ opacity: beat > 1 ? 0.9 : 0 }} transition={{ duration: 0.39, delay }}>{text}</motion.text>
  );
  return (
    <svg viewBox="4 40 380 190" className="w-full h-full block" fill="none" stroke="rgba(245,241,232,0.7)" strokeWidth="1.6">
      <motion.rect x="24" y="132" width="110" height="78" fill={GOLD} stroke="none" {...tint(beat > 1, 0, 0.3)} />
      <motion.rect x="134" y="132" width="230" height="78" fill="#F5F1E8" stroke="none" {...tint(beat > 1, 0.3, 0.12)} />
      <motion.rect x="24" y="210" width="340" height="10" fill={GOLD} stroke="none" {...tint(beat > 1, 0.6, 0.6)} />
      <motion.path d="M24 220V132H364V220Z M24 210H364 M134 132V210" {...draw(0.1)} />
      <motion.path d="M14 132L70 64H318L374 132Z" {...draw(0.4)} />
      <motion.path d="M4 220H384" strokeWidth="0.9" {...draw(0)} />
      {FRONT.map(([x, y, w, h], i) => (
        <g key={x}>
          <rect x={x} y={y} width={w} height={h} fill="#121212" strokeWidth="1" />
          <motion.rect x={x} y={y} width={w} height={h} stroke={GOLD} strokeWidth="2.4" initial={{ opacity: 0 }} animate={{ opacity: beat > 2 ? 1 : 0 }} transition={{ duration: 0.33, delay: i * 0.08 }} />
        </g>
      ))}
      <g stroke="none">
        {label(79, 147, c.elevation.brick, 0.2)}
        {label(249, 147, c.elevation.render, 0.5)}
        {label(194, 229, c.elevation.plinth, 0.8)}
      </g>
    </svg>
  );
}

function RebarScene({ c, beat }: { c: Copy; beat: number }) {
  const row = "flex items-center justify-between gap-4 px-3 sm:px-5 py-2 sm:py-3.5 font-inter text-[13px] sm:text-[15px]";
  return (
    <div className="h-full max-w-xl mx-auto flex flex-col justify-center">
      <div className="rounded-xl overflow-hidden bg-[#141414] border border-white/10">
        <div className={`${row} text-cream/60 bg-white/[0.03]`}><span>{c.rebar.head[0]}</span><span>{c.rebar.head[1]}</span></div>
        {c.rebar.rows.map(([name, t], i) => (
          <motion.div key={name} initial={false} animate={{ opacity: beat > 0 ? 1 : 0.15 }} transition={{ duration: 0.39, delay: i * 0.2 }} className={`${row} border-t border-white/[0.07] text-cream/85`}>
            <span>{name}</span><span className="tabular-nums">{t}</span>
          </motion.div>
        ))}
        <motion.div initial={false} animate={{ opacity: beat > 1 ? 1 : 0 }} transition={{ duration: 0.45 }} className={`${row} border-t border-gold/50 text-gold font-bold`}>
          <span>{c.rebar.sum[0]}</span><span className="tabular-nums">{c.rebar.sum[1]}</span>
        </motion.div>
      </div>
      <Reveal on={beat > 2} className={`${row} mt-3 rounded-xl bg-gold/[0.08] border border-gold/40 text-cream/90`}>
        <span>{c.rebar.printed[0]}</span>
        <span className="flex items-center gap-2 tabular-nums whitespace-nowrap">{c.rebar.printed[1]}<Check size={17} strokeWidth={3} className="text-gold" /></span>
      </Reveal>
    </div>
  );
}

// Which of the 424 lines is what: 0 match, 1 differ, 2 estimate, 3 left to the user. Scattered by a fixed step (coprime with 424).
const KINDS = Array.from({ length: TOTAL }, (_, i) => {
  const n = (i * 167) % TOTAL;
  return n < MATCH ? 0 : n < MATCH + DIFFER ? 1 : n < OWN ? 2 : 3;
});
const COLS = 32;

/** One square per line of the bill of quantities. CSS transitions, so 424 squares stay cheap. */
function LinesScene({ c, beat, approving }: { c: Copy; beat: number; approving: boolean }) {
  const look = (kind: number) => {
    const known = approving || beat > 0;
    if (!known) return { fill: "rgba(245,241,232,0.07)", stroke: "transparent", opacity: 1 };
    return {
      fill: [GOLD, RED, "transparent", "rgba(245,241,232,0.16)"][kind],
      stroke: kind === 2 ? "#E8CF7A" : "transparent",
      opacity: approving && beat > 1 ? (kind === 0 ? 0.35 : 1) : 1,
    };
  };
  const approved = approving && beat > 0;
  return (
    <div className="h-full flex flex-col justify-center gap-3 sm:gap-5">
      <div className="flex items-center justify-between gap-3 min-h-[40px]">
        <p className="font-inter text-[13px] sm:text-[15px] text-cream/70"><span className="font-grotesk font-bold text-lg sm:text-2xl text-cream mr-2">{approved ? MATCH : TOTAL}</span>{approved ? c.approved : c.lines}</p>
        {approving && (
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1, scale: approved ? [1, 0.94, 1] : 1 }} transition={{ duration: 0.33 }}
            className="rounded-lg px-3 py-2 flex items-center gap-1.5 font-grotesk font-bold text-xs sm:text-sm transition-colors duration-500"
            style={approved ? { background: GOLD, color: "#0A0A0A" } : { background: "rgba(212,175,55,0.12)", color: GOLD }}>
            <CheckCheck size={16} className="flex-shrink-0" />{c.approve}
          </motion.span>
        )}
      </div>
      <svg viewBox="0 0 382 166" className="w-full block min-h-0">
        {KINDS.map((kind, i) => (
          <rect key={i} x={(i % COLS) * 12 + 0.75} y={Math.floor(i / COLS) * 12 + 0.75} width="8.5" height="8.5" rx="2" strokeWidth="1.3"
            style={{ ...look(kind), transition: "fill .6s ease, stroke .6s ease, opacity .8s ease", transitionDelay: approving ? "0ms" : `${i * 6}ms` }} />
        ))}
      </svg>
    </div>
  );
}

function ExcelScene({ c, beat }: { c: Copy; beat: number }) {
  const cols = "grid grid-cols-[1.35fr_1fr_1fr] sm:grid-cols-[1.4fr_1fr_1fr_1.2fr] gap-2 px-3 sm:px-5 items-center";
  return (
    <div className="h-full flex flex-col justify-center">
      <div className="rounded-xl overflow-hidden bg-[#141414] border border-white/10">
        <div className={`${cols} py-2 sm:py-3 bg-white/[0.04] font-inter text-xs sm:text-[13px] text-cream/60`}>
          {c.excel.head.map((h, i) => <span key={h} className={i === 3 ? "hidden sm:block" : ""}>{h}</span>)}
        </div>
        {c.excel.rows.map(([item, theirs, ours, source], i) => (
          <motion.div key={item} initial={false} animate={{ opacity: beat > i ? 1 : 0, x: beat > i ? 0 : -14 }} transition={{ duration: 0.45, ease: EASE }}
            className={`${cols} py-2.5 sm:py-4 border-t border-white/[0.07] font-inter text-xs sm:text-[15px] text-cream/85`}>
            <span className="leading-tight">{item}</span>
            <span className="text-cream/65 whitespace-nowrap">{theirs}</span>
            <span className="font-semibold whitespace-nowrap" style={{ color: i === 2 ? RED : i === 3 ? "#E8CF7A" : "#F5F1E8" }}>{ours}</span>
            <span className="hidden sm:block text-[13px] text-cream/60">{source}</span>
          </motion.div>
        ))}
        <div className="flex gap-1 px-3 sm:px-5 pt-1 border-t border-white/[0.07] bg-white/[0.02]">
          {c.excel.tabs.map((t, i) => <span key={t} className={`font-inter text-xs px-3 py-2 ${i === 0 ? "text-gold border-t-2 border-gold" : "text-cream/60"}`}>{t}</span>)}
        </div>
      </div>
    </div>
  );
}
