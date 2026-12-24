"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import type { Locale } from "@/lib/i18n";
import { localize } from "@/lib/i18n";
import { ARTICLES } from "@/content/tudastar";
import { TenderVisual } from "@/components/ui/tender-visual";
import { PlanReaderVisual } from "@/components/ui/plan-reader-visual";

const SPRING = [0.16, 1, 0.3, 1] as const;

type Tool = { name: string; title: string; lead: string; does: string[]; example: string };

const content: Record<Locale, {
  eyebrow: string; h1a: string; h1b: string; sub: string; ctaMain: string; ctaNote: string;
  defTitle: string; def: string;
  toolsTitleA: string; toolsTitleB: string; doesLabel: string; exampleLabel: string; tools: Tool[];
  stepsTitleA: string; stepsTitleB: string; steps: { step: string; title: string; desc: string }[];
  benefitsTitleA: string; benefitsTitleB: string; benefits: { title: string; desc: string }[];
  notTitle: string; not: string;
  forTitle: string; forList: string[];
  ctaTitleA: string; ctaTitleB: string; ctaSub: string; ctaBtn: string;
  faqTitle: string; faq: { q: string; a: string }[];
}> = {
  en: {
    eyebrow: "Tender Prep · tender review for contractors",
    h1a: "TENDER REVIEW, ",
    h1b: "BEFORE YOU PRICE.",
    sub: "Two tools that check drawings, bills of quantities and tender packages before you price, and show you every difference, gap and open question, each one traced back to its source.",
    ctaMain: "Free Trial on Your Own Documents →",
    ctaNote: "The demo runs on sample data. Try it free on your own tender: on a short call, or on an excerpt you email over, in full confidence.",
    defTitle: "What Is Plan & Tender Review?",
    def: "Before a contractor or manufacturer can price a job, someone has to go through the whole package: drawings, specifications, the bill of quantities and the contract terms. They count, measure and cross-check by hand, often for days. On a fixed-price bid, every missed or miscounted item comes straight out of the margin. Plan & Tender Review does that first pass. It reads the package, measures and counts, compares the sources with each other, and hands your estimator a checked first version in Excel, with the source and the confidence next to every number. Your estimator reviews the differences and approves. Pricing stays your call.",
    toolsTitleA: "Two Tools, ",
    toolsTitleB: "One Way of Working",
    doesLabel: "What it does",
    exampleLabel: "Tested on real documents",
    tools: [
      {
        name: "Plan Reader",
        title: "Quantities from the drawings, checked against the bill of quantities",
        lead: "For general contractors and estimators who price houses and apartment buildings from a full plan set.",
        does: [
          "Reads the architectural, structural and MEP drawings, the specification and, if you have it, the designer's bill of quantities",
          "Measures rooms, walls, openings, slabs, rebar schedules and MEP items",
          "If it gets the bill of quantities too, compares line by line: what matches, what differs, what may be missing",
          "Writes the sheet and the calculation next to every number, with a confidence level, and marks the spot on the drawing with a red frame",
          "Where the drawings don't say exactly, it estimates and writes down the formula and the assumption so you can check it",
          "Exports to Excel in the usual cost-estimate layout",
        ],
        example: "On a real family house it caught that the designer's bill of quantities had left out the floor insulation of one room entirely.",
      },
      {
        name: "Tender Prep",
        title: "A full tender package, reviewed and ready to price",
        lead: "For manufacturers and specialist subcontractors (joinery, windows and doors, kitchen technology) that answer complex requests for quotation, including public tenders.",
        does: [
          "Cross-checks the drawings, data sheets and item list, and shows where quantities or sizes don't agree",
          "Lists likely errors and missing data, ranked by probability, each with its source one click away",
          "Drafts the clarifying questions for the right recipient (main contractor, designer or a colleague), in other languages too",
          "Splits the items by which workshop makes them and which ones you buy in from suppliers",
          "Pulls out the contract terms that affect price and risk: deadlines, penalties, payment terms, guarantees",
          "Builds a first price draft from your own rates, in an Excel workbook you keep working in",
        ],
        example: "On a real 60-item public furniture tender it flagged a shelf depth written as 600 cm where the allowed range was 550–700 mm, plus a referenced attachment that was never included.",
      },
    ],
    stepsTitleA: "How It ",
    stepsTitleB: "Works",
    steps: [
      { step: "01", title: "Upload the folder", desc: "Drop in the whole package as it arrived: PDF drawings, specifications, Excel item lists, contract documents." },
      { step: "02", title: "It reads, measures and compares", desc: "Every sheet and every line is read and checked against the others. A typical package takes minutes, not days." },
      { step: "03", title: "Review the differences", desc: "You don't re-measure everything. You go through the flagged items and the uncertain ones, each with its source." },
      { step: "04", title: "Continue in Excel", desc: "Approved quantities, questions and the price draft land in a workbook in your usual format, ready to finish." },
    ],
    benefitsTitleA: "What You ",
    benefitsTitleB: "Get From It",
    benefits: [
      { title: "Fewer missed items", desc: "Gaps between the drawings and the bill of quantities come up before you price, not after you've signed." },
      { title: "Faster checking", desc: "Your estimator reviews the differences and the uncertain items instead of measuring the whole job again." },
      { title: "Every number traceable", desc: "Each quantity shows where it came from, which makes a bid or a variation claim much easier to defend." },
    ],
    notTitle: "What it doesn't do",
    not: "It doesn't replace your estimator, and it doesn't set your prices. It produces a checked first version that a person reviews and approves. Pricing stays your business.",
    forTitle: "Who it's for",
    forList: [
      "General contractors and building companies giving fixed-price or turnkey bids",
      "Estimators and pre-construction teams who calculate quantities from drawings",
      "Family-house and apartment builders with many drawings and many line items",
      "Manufacturers and specialist subcontractors who answer tenders with drawings and item lists",
    ],
    ctaTitleA: "LET'S RUN IT ON",
    ctaTitleB: "ONE OF YOUR JOBS",
    ctaSub: "Bring a past tender or plan set. I'll show you what the tool finds in it, and we'll see if it's worth it for you. Free, confidential, no obligation.",
    ctaBtn: "Start the Free Trial →",
    faqTitle: "Frequently Asked Questions",
    faq: [
      { q: "How long does a tender review take?", a: "Reading and cross-checking a typical package takes minutes. On a real 60-item tender it took 110 seconds. Your estimator then reviews only the flagged and uncertain items." },
      { q: "What files does it work with?", a: "PDF drawings, specifications, Excel item lists and contract documents. PDFs saved from the design software give the best results." },
      { q: "Does it replace my estimator?", a: "No. It gives a checked first version that a person reviews and approves. Pricing stays your decision." },
      { q: "Are my documents safe?", a: "I keep everything fully confidential, sign an NDA if you ask, and delete the files after the trial. The analysis runs on an AI provider's system (Google Gemini), so the content of the documents is sent there." },
      { q: "Does it work for public tenders?", a: "Yes. The 60-item test run was a public furniture tender, with drawings, data sheets and an item list." },
      { q: "How much does it cost?", a: "The trial is free. The price depends on the size and number of your jobs, so I give it after a short call." },
    ],
  },
  hu: {
    eyebrow: "Ajánlat-előkészítő · kiírás-ellenőrzés kivitelezőknek",
    h1a: "KIÍRÁS-ELLENŐRZÉS, ",
    h1b: "MIELŐTT BEÁRAZOD.",
    sub: "Két eszköz, amely árazás előtt átnézi a tervrajzokat, a költségvetést és az ajánlatkérést, és megmutat minden eltérést, hiányt és tisztázandó kérdést, mindegyiket a forrásával együtt.",
    ctaMain: "Ingyenes próba a saját anyagodon →",
    ctaNote: "A demó mintaadatokkal fut. A saját kiírásodon ingyen kipróbálhatod: egy rövid hívásban vagy egy elküldött részleten, teljes titoktartással.",
    defTitle: "Mi az a terv- és kiírás-ellenőrzés?",
    def: "Mielőtt egy kivitelező vagy gyártó árat adhatna, valakinek végig kell néznie a teljes csomagot: a tervrajzokat, a műszaki leírást, a költségvetést vagy tételjegyzéket és a szerződéses feltételeket. Kézzel számol, mér és vet össze, sokszor napokig. Fix áras ajánlatnál minden kimaradt vagy elszámolt tétel egyenesen a hasznot viszi el. A terv- és kiírás-ellenőrzés ezt az első kört végzi el. Beolvassa a csomagot, mér és számol, összeveti a forrásokat egymással, és egy ellenőrzött első változatot ad át Excelben, minden szám mellett a forrással és azzal, mennyire biztos benne. A kollégád átnézi az eltéréseket, és jóváhagyja. Az árazás a te döntésed marad.",
    toolsTitleA: "Két eszköz, ",
    toolsTitleB: "egy logika",
    doesLabel: "Mit csinál?",
    exampleLabel: "Valódi dokumentumokon kipróbálva",
    tools: [
      {
        name: "Tervolvasó",
        title: "Mennyiségek a tervrajzokból, összevetve a költségvetéssel",
        lead: "Generálkivitelezőknek és költségvetés-készítőknek, akik teljes tervcsomagból áraznak családi házat vagy társasházat.",
        does: [
          "Beolvassa az építészeti, statikai és gépészeti terveket, a műszaki leírást, és ha van, a tervező költségvetését",
          "Kiméri a helyiségeket, falakat, nyílászárókat, födémeket, a statikai vaslistákat és a gépészeti tételeket",
          "A TERC mérési szabályaihoz igazodva mér, és a tételekhez odaírja a TERC-tételszámot; ahol nem egyértelmű, jelzi, és te választasz",
          "Ha a költségvetést is megkapja, soronként összeveti vele: mi egyezik, mi tér el, és mi maradhatott ki",
          "Minden szám mellé odaírja, melyik tervlapról és milyen számítással jön, mennyire biztos benne, és a rajzon piros kerettel meg is mutatja",
          "Ahol a terv nem ad pontos adatot, ott becsül, és leírja a képletet meg a feltételezést, hogy ellenőrizhető legyen",
          "Az eredményt Excelben adja ki, a megszokott költségvetési formában",
        ],
        example: "Egy valódi családi háznál kiszúrta, hogy a tervezői költségvetésből teljesen kimaradt az egyik helyiség padlószigetelése.",
      },
      {
        name: "Ajánlat-előkészítő",
        title: "Egy teljes ajánlatkérés, átnézve és árazásra készen",
        lead: "Gyártó és szakági cégeknek (bútor, nyílászáró, konyhatechnológia), amelyek rendszeresen kapnak összetett ajánlatkérést, közbeszerzésen is.",
        does: [
          "Összeveti a tervrajzot, a műszaki lapokat és a tételjegyzéket, és megmutatja, hol tér el a darabszám vagy a méret",
          "Kigyűjti a lehetséges hibákat és hiányzó adatokat valószínűség szerint sorba rendezve, mindegyiknél az eredeti forrással, egy kattintásra",
          "Megírja a tisztázó kérdéseket a megfelelő címzettnek (generálkivitelező, tervező vagy belső kolléga), akár idegen nyelven is",
          "Szétosztja a tételeket aszerint, hogy melyik üzem gyártja őket, és mit kell beszállítótól megrendelni",
          "Kigyűjti a szerződésből az árat és a kockázatot érintő feltételeket: határidő, kötbér, fizetési feltételek, jótállás",
          "Első árvázlatot készít a cég saját árai alapján, egy Excel-munkafüzetben, amiben a munka folytatható",
        ],
        example: "Egy valódi, 60 tételes bútor-közbeszerzésnél kiszúrta, hogy egy polc mélysége 600 cm-ként szerepel, miközben a megengedett sáv 550–700 mm, és azt is, hogy egy hivatkozott melléklet hiányzik a kiírásból.",
      },
    ],
    stepsTitleA: "Hogyan ",
    stepsTitleB: "működik?",
    steps: [
      { step: "01", title: "Feltöltöd a mappát", desc: "A teljes csomag úgy, ahogy megérkezett: PDF-tervlapok, műszaki leírások, Excel-tételjegyzékek, szerződéses dokumentumok." },
      { step: "02", title: "Beolvas, mér és összevet", desc: "Minden tervlapot és minden sort beolvas, és összeveti a többivel. Egy átlagos csomag percek alatt megvan, nem napok alatt." },
      { step: "03", title: "Átnézed az eltéréseket", desc: "Nem kell mindent újramérni. Csak a megjelölt és a bizonytalan tételeket nézed át, mindegyiket a forrásával." },
      { step: "04", title: "Excelben folytatod", desc: "A jóváhagyott mennyiségek, a kérdések és az árvázlat a megszokott formátumú munkafüzetbe kerülnek, befejezésre készen." },
    ],
    benefitsTitleA: "Mire jó ",
    benefitsTitleB: "a gyakorlatban?",
    benefits: [
      { title: "Kevesebb kimaradt tétel", desc: "A tervrajz és a költségvetés közötti hiányok még árazás előtt előkerülnek, nem a szerződés aláírása után." },
      { title: "Gyorsabb ellenőrzés", desc: "A szakembernek nem kell mindent újramérnie, elég az eltéréseket és a bizonytalan tételeket átnéznie." },
      { title: "Visszakereshető számok", desc: "Minden mennyiségről látszik, honnan jött, így sokkal könnyebb megvédeni egy ajánlatot vagy egy pótmunkát." },
    ],
    notTitle: "Mit nem csinál?",
    not: "Nem helyettesíti a szakembert, és nem árazza be helyetted a munkát. Egy ellenőrzött első változatot ad, amit ember néz át és hagy jóvá. Az árazás a cég saját dolga marad.",
    forTitle: "Kinek szól?",
    forList: [
      "Generálkivitelezőknek és építőipari cégeknek, akik kulcsrakész vagy fix áras ajánlatot adnak",
      "Költségvetés-készítőknek és műszaki előkészítőknek, akik tervekből számolnak mennyiséget",
      "Családiház- és társasházépítőknek, ahol sok a terv és sok a tétel",
      "Gyártó és szakági cégeknek, amelyek tervrajzos, tételjegyzékes ajánlatkérésekre adnak árat",
    ],
    ctaTitleA: "PRÓBÁLJUK KI",
    ctaTitleB: "AZ EGYIK MUNKÁDON",
    ctaSub: "Hozz egy korábbi ajánlatkérést vagy tervcsomagot. Megmutatom, mit talál benne az eszköz, és együtt eldöntjük, megéri-e neked. Ingyenes, bizalmas, kötelezettség nélkül.",
    ctaBtn: "Indulhat az ingyenes próba →",
    faqTitle: "Gyakori kérdések",
    faq: [
      { q: "Mennyi idő alatt nézi át a kiírást?", a: "Egy átlagos ajánlatkérés beolvasása és összevetése perceken belül megvan, egy valódi, 60 tételes kiírásnál 110 másodperc volt. Utána a kollégád csak a megjelölt és a bizonytalan tételeket nézi át." },
      { q: "Milyen fájlokkal dolgozik?", a: "PDF tervlapokkal, műszaki leírásokkal, Excel tételjegyzékekkel és szerződéses dokumentumokkal. A legjobb eredményt a tervezőprogramból mentett PDF adja." },
      { q: "Helyettesíti a költségvetés-készítőt?", a: "Nem. Egy ellenőrzött első változatot ad, amit ember néz át és hagy jóvá. Az árazás a te döntésed marad." },
      { q: "Biztonságban van az anyagom?", a: "Teljes titoktartást vállalok, kérésre titoktartási nyilatkozatot is aláírok, a próba után pedig törlöm a fájlokat. Az elemzést egy AI-szolgáltató (Google Gemini) rendszere végzi, ehhez az anyag tartalma hozzá kerül." },
      { q: "Közbeszerzésnél is használható?", a: "Igen. A 60 tételes tesztfuttatás is egy bútor-közbeszerzés volt, tervrajzokkal, műszaki lapokkal és tételjegyzékkel." },
      { q: "Mennyibe kerül?", a: "A próba ingyenes. Az ár a munkáid méretétől és számától függ, ezért egy rövid hívás után mondom meg." },
    ],
  },
};

/**
 * Tervolvasó gets its own page (/hu/tervolvaso) for the "quantities from plans" searches.
 * Same layout, its own hero, definition, FAQ and demo; the tools section shows it first.
 */
const planContent: Record<Locale, Pick<typeof content["hu"], "eyebrow" | "h1a" | "h1b" | "sub" | "defTitle" | "def" | "faq" | "ctaNote">> = {
  hu: {
    eyebrow: "Tervolvasó · mennyiségek a tervből",
    h1a: "MENNYISÉGEK A TERVBŐL, ",
    h1b: "FORRÁSSAL.",
    sub: "Beolvassa az építészeti, statikai és gépészeti terveket, a TERC mérési szabályaihoz igazodva kiméri a mennyiségeket. Ha van tervezői költségvetésed, soronként összeveti vele. A tételek mellett ott a TERC-tételszám, a tervlap és a számítás.",
    ctaNote: "A demó mintaadatokkal fut. A saját tervcsomagodon ingyen kipróbálhatod: egy rövid hívásban vagy egy elküldött részleten, teljes titoktartással.",
    defTitle: "Mi az a Tervolvasó?",
    def: "Fix áras ajánlatnál a tervezői költségvetés mennyiségei az alapod, de ezek sem tévedhetetlenek. Ha valami kimaradt vagy kevesebb, mint a terven, a különbözetet te fizeted. A Tervolvasó kiméri a mennyiségeket a tervből (helyiségek, falak, nyílászárók, födémek, vaslisták, gépészeti tételek), és soronként összeveti a költségvetéssel: mi egyezik, mi tér el, mi hiányzik. A méréshez a TERC szabályait veszi alapul, és a tételekhez TERC-tételszámot is ír. A költségvetés feltöltése opcionális: nélküle családi háznál a tervekből állít össze egy árazatlan tétellistát. Minden szám mellé odaírja a tervlapot és a számítást, a rajzon meg is jelöli, az eredményt pedig Excelben adja ki. A döntés a költségvetés-készítőé marad.",
    faq: [
      { q: "TERC-cel dolgozom. Illeszkedik hozzá?", a: "Igen. A mennyiségeket a TERC mérési szabályaihoz igazodva méri, a tételekhez TERC-tételszámot ír, és TERC-importhoz előkészített Excelt is tud adni. Ahol a tételszám vagy az anyag nem egyértelmű, jelzi, és te választod ki. Az árazás továbbra is a TERC-ben, nálad történik. Az eszköz független a TERC Kft.-től." },
      { q: "Milyen fájlokat tölthetek fel?", a: "Építészeti, statikai és gépészeti tervlapokat PDF-ben, DWG-ben, DXF-ben vagy IFC-ben, a műszaki leírást PDF-ben, a költségvetést Excelben. Az egész mappát egy zipben is küldheted. A legjobb eredményt a tervezőprogramból mentett PDF és a DWG adja." },
      { q: "Kell hozzá költségvetés?", a: "Nem, a költségvetés opcionális. Ha feltöltöd, soronként összeveti a tervvel. Nélküle családi háznál a tervekből állít össze egy árazatlan tétellistát, a kimért mennyiségekkel." },
      { q: "Honnan tudom, hogy jó a szám?", a: "Minden mennyiség mellett ott a tervlap és a számítás, a rajzon pedig piros kerettel megjelölve. Ahol becsülni kell, leírja a képletet és a feltételezést." },
      { q: "Mit talált eddig?", a: "Egy valódi családi ház tervezői költségvetéséből kiszúrta, hogy teljesen kimaradt az egyik helyiség padlószigetelése." },
      { q: "Helyettesíti a költségvetés-készítőt?", a: "Nem. Egy ellenőrzött első változatot ad, a kolléga az eltéréseket és a bizonytalan tételeket nézi át." },
      { q: "Milyen formában kapom meg?", a: "Excelben, a megszokott költségvetési formában, eltérésekkel és forrásokkal." },
      { q: "Mennyibe kerül?", a: "A próba ingyenes. Az ár a munkáid méretétől és számától függ, ezért egy rövid hívás után mondom meg." },
    ],
  },
  en: {
    eyebrow: "Plan Reader · quantities from drawings",
    h1a: "QUANTITIES FROM THE DRAWINGS, ",
    h1b: "WITH SOURCES.",
    sub: "It reads the architectural, structural and MEP drawings and measures the quantities. If you have the designer's bill of quantities, it compares the two line by line. Every number shows its sheet and its calculation.",
    ctaNote: "The demo runs on sample data. Try it free on your own plan set: on a short call, or on an excerpt you email over, in full confidence.",
    defTitle: "What Is Plan Reader?",
    def: "On a fixed-price bid the designer's bill of quantities is your basis, but it isn't infallible. If something is missing or lower than on the drawings, you pay the difference. Plan Reader measures the quantities from the drawings (rooms, walls, openings, slabs, rebar schedules, MEP items) and compares them line by line with the bill of quantities: what matches, what differs, what's missing. Uploading the bill of quantities is optional: without it, for a family house, it builds an unpriced item list from the drawings. Every number shows its sheet and calculation, it's marked on the drawing, and the result comes out in Excel. The decision stays with your estimator.",
    faq: [
      { q: "What files can I upload?", a: "Architectural, structural and MEP drawings as PDF, DWG, DXF or IFC, the specification as PDF, and the bill of quantities in Excel. You can also send the whole folder as one zip. PDFs saved from the design software and DWGs give the best results." },
      { q: "Do I need a bill of quantities?", a: "No, it's optional. If you upload it, every line is compared with the drawings. Without it, for a family house, it builds an unpriced item list from the drawings, with the measured quantities." },
      { q: "How do I know a number is right?", a: "Every quantity shows its sheet and calculation and is marked on the drawing. Where it has to estimate, it writes down the formula and the assumption." },
      { q: "What has it found so far?", a: "On a real family house it caught that the designer's bill of quantities had left out one room's floor insulation entirely." },
      { q: "Does it replace my estimator?", a: "No. It gives a checked first version; your estimator reviews the differences and the uncertain items." },
      { q: "What format do I get?", a: "Excel, in the usual cost-estimate layout, with differences and sources." },
      { q: "How much does it cost?", a: "The trial is free. The price depends on the size and number of your jobs, so I give it after a short call." },
    ],
  },
};

/** What can go into a Tervolvasó run. Formats: UPLOAD_EXT in the program's portal/web.py; "no BoQ" = its S12 item list (family houses). */
const uploads: Record<Locale, { titleA: string; titleB: string; lead: string; optional: string; items: { name: string; desc: string; formats: string; optional?: boolean }[]; tip: string }> = {
  hu: {
    titleA: "Mit ",
    titleB: "tölthetsz fel?",
    lead: "A tervlapokkal már indulhat. A többi segít, ha kéznél van.",
    optional: "Opcionális",
    items: [
      { name: "Tervlapok", desc: "Építészeti, statikai és gépészeti tervek.", formats: "PDF, DWG, DXF, IFC" },
      { name: "Műszaki leírás", desc: "Rétegrendek, anyagok, gépészeti leírás.", formats: "PDF", optional: true },
      { name: "Költségvetés", desc: "Ha feltöltöd, soronként összeveti a tervvel. Nélküle családi háznál a tervekből állít össze egy árazatlan tétellistát.", formats: "Excel (XLS, XLSX)", optional: true },
    ],
    tip: "Az egész mappát is feltöltheted egyben, zipben. Ha van DWG, küldd azt is: több mennyiséget tud belőle kiszámolni.",
  },
  en: {
    titleA: "What You ",
    titleB: "Can Upload",
    lead: "The drawings are enough to start. The rest helps if you have it.",
    optional: "Optional",
    items: [
      { name: "Drawings", desc: "Architectural, structural and MEP sheets.", formats: "PDF, DWG, DXF, IFC" },
      { name: "Specification", desc: "Build-ups, materials, MEP description.", formats: "PDF", optional: true },
      { name: "Bill of quantities", desc: "Upload it and every line is compared with the drawings. Without it, for a family house, it builds an unpriced item list from the drawings.", formats: "Excel (XLS, XLSX)", optional: true },
    ],
    tip: "You can upload the whole folder as one zip. If you have the DWG, send that too: it can work out more quantities from it.",
  },
};

export default function TenderReviewPage({ lang, tool = "tender" }: { lang: Locale; tool?: "tender" | "plans" }) {
  const base = content[lang];
  const plans = tool === "plans";
  const up = uploads[lang];
  const c = plans ? { ...base, ...planContent[lang], tools: [base.tools[0], base.tools[1]] } : { ...base, tools: [base.tools[1], base.tools[0]] };
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-24 bg-[#0A0A0A] overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06]" style={{ background: "radial-gradient(ellipse at 30% 60%, #D4AF37 0%, transparent 55%)" }} />
        <div className={`relative z-10 max-w-[1400px] mx-auto px-6 sm:px-8 md:px-16 ${plans ? "" : "grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-center"}`}>
          <div className={plans ? "grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-x-16 items-end mb-12 lg:mb-14" : ""}>
            <div className={`overflow-hidden mb-8 ${plans ? "lg:mb-0" : ""}`}>
              <motion.h1 initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.2, ease: SPRING }} className="font-grotesk font-bold text-[clamp(40px,6vw,88px)] text-cream leading-[0.95] tracking-[-0.03em] max-w-4xl">
                {c.h1a}
                <span className="text-gradient-gold">{c.h1b}</span>
              </motion.h1>
            </div>
            <div>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5, ease: SPRING }} className="font-cormorant text-xl md:text-2xl text-cream/50 font-light italic leading-relaxed max-w-xl mb-10">
              {c.sub}
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.65, ease: SPRING }}>
              <Link href={localize("/free-trial", lang)} className="inline-flex items-center gap-2 bg-gold text-deep-black font-grotesk font-bold text-sm px-8 py-4 btn-shine hover:bg-bright-gold transition-all duration-300 hover:shadow-button-hover hover:-translate-y-0.5">
                {c.ctaMain}
              </Link>
              <p className="font-inter text-xs text-text-muted mt-4">{c.ctaNote}</p>
            </motion.div>
            </div>
          </div>
          <motion.div initial={{ opacity: 0, ...(plans ? { y: 30 } : { x: 40 }) }} animate={{ opacity: 1, x: 0, y: 0 }} transition={{ duration: 1, delay: 0.5, ease: SPRING }}
            className={plans ? "" : "w-full h-[620px] lg:h-[570px] bg-white/[0.025] border border-white/[0.07] rounded-2xl overflow-hidden shadow-[0_0_80px_rgba(212,175,55,0.07)] flex flex-col"}>
            {plans ? <PlanReaderVisual lang={lang} /> : <TenderVisual lang={lang} />}
          </motion.div>
        </div>
      </section>

      {/* Definition */}
      <section className="py-16 bg-[#080808] border-t border-white/[0.04]">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 md:px-16">
          <Reveal>
            <h2 className="font-grotesk font-bold text-[clamp(28px,3.4vw,46px)] uppercase text-cream leading-[1.08] tracking-[-0.02em] mb-6">{c.defTitle}</h2>
            <p className="font-inter text-cream/65 text-base md:text-lg leading-relaxed max-w-3xl">{c.def}</p>
          </Reveal>
        </div>
      </section>

      {/* What can be uploaded (Tervolvasó only) */}
      {plans && (
        <section className="py-20 bg-[#0A0A0A] border-t border-white/[0.04]">
          <div className="max-w-[1400px] mx-auto px-6 sm:px-8 md:px-16">
            <Reveal className="mb-10">
              <h2 className="font-grotesk font-bold text-[clamp(32px,4vw,56px)] text-cream tracking-[-0.02em]">
                {up.titleA}<span className="text-gradient-gold">{up.titleB}</span>
              </h2>
              <p className="font-inter text-cream/65 text-base md:text-lg leading-relaxed mt-4">{up.lead}</p>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {up.items.map((item, i) => (
                <Reveal key={item.name} delay={i * 0.1}>
                  <div className="bg-[#111111] border border-white/[0.08] rounded-2xl p-6 md:p-7 h-full flex flex-col">
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <h3 className="font-grotesk font-bold text-lg md:text-xl text-cream tracking-tight">{item.name}</h3>
                      {item.optional && <span className="font-inter text-xs text-gold border border-gold/40 rounded-full px-2.5 py-0.5 whitespace-nowrap">{up.optional}</span>}
                    </div>
                    <p className="font-inter text-cream/65 text-sm leading-relaxed mb-5">{item.desc}</p>
                    <p className="font-grotesk font-bold text-sm text-cream mt-auto">{item.formats}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="font-inter text-cream/65 text-sm leading-relaxed mt-6 max-w-3xl">{up.tip}</p>
          </div>
        </section>
      )}

      {/* The two tools */}
      <section className="py-24 bg-[#0D0D0D]">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 md:px-16">
          <Reveal className="mb-14">
            <h2 className="font-grotesk font-bold text-[clamp(32px,4vw,56px)] text-cream tracking-[-0.02em]">
              {c.toolsTitleA}<span className="text-gradient-gold">{c.toolsTitleB}</span>
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {c.tools.map((tool, i) => (
              <Reveal key={tool.name} delay={i * 0.1}>
                <div className="relative bg-[#111111] border border-gold/25 rounded-3xl p-7 md:p-9 h-full flex flex-col overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
                  <span className="font-grotesk text-[11px] font-bold uppercase tracking-[0.2em] text-gold">{String(i + 1).padStart(2, "0")} · {tool.name}</span>
                  <h3 className="font-grotesk font-bold text-xl md:text-2xl text-cream mt-3 mb-3 tracking-tight">{tool.title}</h3>
                  <p className="font-inter text-text-muted text-sm leading-relaxed mb-6">{tool.lead}</p>
                  <p className="font-grotesk text-[10px] font-bold uppercase tracking-[0.2em] text-cream/40 mb-3">{c.doesLabel}</p>
                  <ul className="space-y-2.5 mb-7">
                    {tool.does.map((d) => (
                      <li key={d} className="flex items-start gap-3 font-inter text-sm text-cream/70 leading-relaxed">
                        <span className="w-1 h-1 rounded-full bg-gold flex-shrink-0 mt-2" />{d}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto rounded-2xl border border-gold/20 bg-gold/[0.05] p-5">
                    <p className="font-grotesk text-[10px] font-bold uppercase tracking-[0.2em] text-gold mb-2">{c.exampleLabel}</p>
                    <p className="font-cormorant text-lg text-cream/80 italic leading-snug">{tool.example}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-[#0A0A0A]">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 md:px-16">
          <Reveal className="mb-16">
            <h2 className="font-grotesk font-bold text-[clamp(32px,4vw,56px)] text-cream tracking-[-0.02em]">
              {c.stepsTitleA}<span className="text-gradient-gold">{c.stepsTitleB}</span>
            </h2>
          </Reveal>
          {c.steps.map((item, i) => (
            <Reveal key={item.step} delay={i * 0.1}>
              <div className="flex gap-8 md:gap-16 items-start py-10 border-b border-white/[0.06] group">
                <div className="font-grotesk font-bold text-[56px] leading-none text-white/[0.08] group-hover:text-gold/15 transition-colors duration-500 flex-shrink-0 w-20">{item.step}</div>
                <div className="pt-2">
                  <h3 className="font-grotesk font-bold text-xl md:text-2xl text-cream mb-3 group-hover:text-gold transition-colors duration-300">{item.title}</h3>
                  <p className="font-inter text-text-muted text-base leading-relaxed max-w-xl">{item.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Benefits + limits + audience */}
      <section className="py-24 bg-[#0D0D0D]">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 md:px-16">
          <Reveal className="mb-14">
            <h2 className="font-grotesk font-bold text-[clamp(32px,4vw,56px)] text-cream tracking-[-0.02em]">
              {c.benefitsTitleA}<span className="text-gradient-gold">{c.benefitsTitleB}</span>
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
            {c.benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.08}>
                <div className="bg-[#0A0A0A] border border-white/[0.06] hover:border-gold/40 rounded-2xl p-8 h-full transition-colors duration-300">
                  <h3 className="font-grotesk font-bold text-lg text-cream mb-3">{b.title}</h3>
                  <p className="font-inter text-text-muted text-sm leading-relaxed">{b.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <Reveal>
              <div className="rounded-2xl border border-white/[0.08] p-8 h-full">
                <p className="font-grotesk text-[11px] font-bold uppercase tracking-[0.2em] text-gold mb-4">{c.notTitle}</p>
                <p className="font-inter text-cream/70 text-base leading-relaxed">{c.not}</p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-white/[0.08] p-8 h-full">
                <p className="font-grotesk text-[11px] font-bold uppercase tracking-[0.2em] text-gold mb-4">{c.forTitle}</p>
                <ul className="space-y-3">
                  {c.forList.map((f) => (
                    <li key={f} className="flex items-start gap-3 font-inter text-sm text-cream/70 leading-relaxed">
                      <span className="w-1 h-1 rounded-full bg-gold flex-shrink-0 mt-2" />{f}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ (also FAQPage schema) */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }) }} />
      <section className="py-24 bg-[#080808] border-t border-white/[0.04]">
        <div className="max-w-[1000px] mx-auto px-6 sm:px-8 md:px-16">
          <Reveal className="mb-10">
            <h2 className="font-grotesk font-bold text-[clamp(32px,4vw,56px)] text-cream tracking-[-0.02em]">{c.faqTitle}</h2>
          </Reveal>
          <div className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
            {c.faq.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex items-center justify-between gap-6 cursor-pointer list-none font-grotesk font-semibold text-lg text-cream group-open:text-gold transition-colors">
                  {f.q}
                  <span className="text-gold/60 text-2xl leading-none transition-transform duration-200 group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="font-inter text-text-muted text-base leading-relaxed mt-4 max-w-3xl">{f.a}</p>
              </details>
            ))}
          </div>
          {lang === "hu" && (
            <div className="mt-12">
              <p className="font-grotesk text-[11px] font-bold uppercase tracking-[0.2em] text-cream/40 mb-4">A Tudástárból</p>
              <ul className="space-y-3">
                {ARTICLES.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/hu/tudastar/${a.slug}`} className="font-inter text-base text-cream/75 hover:text-gold underline decoration-gold/30 underline-offset-4">{a.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-[#0A0A0A] text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ background: "radial-gradient(ellipse at center, #D4AF37 0%, transparent 60%)" }} />
        <div className="relative z-10 max-w-2xl mx-auto px-8">
          <Reveal>
            <h2 className="font-grotesk font-bold text-[clamp(36px,5vw,64px)] text-cream leading-[0.95] tracking-[-0.03em] mb-6">
              {c.ctaTitleA}<br /><span className="text-gradient-gold">{c.ctaTitleB}</span>
            </h2>
            <p className="font-cormorant text-xl text-cream/50 font-light italic leading-relaxed mb-10">{c.ctaSub}</p>
            <Link href={localize("/free-trial", lang)} className="inline-flex items-center gap-3 bg-gold text-deep-black font-grotesk font-bold text-base px-10 py-5 btn-shine hover:bg-bright-gold transition-all duration-300 hover:shadow-button-hover hover:-translate-y-1">
              {c.ctaBtn}
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
