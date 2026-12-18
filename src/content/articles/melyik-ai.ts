import type { Article } from "@/content/tudastar";

/**
 * Prices checked in December 2026 on the providers' pages and recent reports.
 * Update the table, the tldr and the AiPicker (src/components/tudastar/Tools.tsx) together.
 */
export const melyikAi: Article = {
  slug: "melyik-ai-kivitelezonek",
  title: "Melyik AI-t használja egy kivitelező? ChatGPT, Gemini és Claude, árakkal",
  metaTitle: "Melyik AI-t válaszd? ChatGPT, Gemini, Claude árakkal",
  description: "Ingyenes vagy fizetős AI? Mennyibe kerül havonta a ChatGPT, a Gemini és a Claude, melyik miben jobb, és egy választó, ami megmondja, mivel érdemes kezdened.",
  excerpt: "Ingyen vagy havi díjért? ChatGPT, Gemini vagy Claude? Árak, erősségek kivitelezői szemmel, és egy választó, ami megmondja, mivel kezdj.",
  keywords: ["melyik AI-t használjam", "ChatGPT vagy Gemini", "Claude AI ár", "ChatGPT Plus ár forint", "AI kivitelezőknek", "mesterséges intelligencia építőipar"],
  published: "2026-12-06",
  updated: "2026-12-18",
  readMinutes: 6,
  featured: true,
  tldr: [
    "Kipróbálásra az ingyenes verziók is elegek. Napi munkához a havi kb. 20 dolláros (vagy 8 790 Ft-os) csomag a reális.",
    "ChatGPT: a legjobb mindenes. Gemini: ha Gmailben és Google Drive-ban dolgozol.",
    "Claude: szerintem a legfejlettebb, és a legtöbbet tudja. Már nem csak válaszol, hanem munkát végez el. Viszont többet kell rá figyelni.",
    "Lent egy választó: három kérdés, és megmondom, mivel kezdenék a helyedben.",
  ],
  body: [
    { t: "p", text: "Egy kivitelezőnek nem az a kérdés, hogy „kell-e AI”. Hanem az, hogy melyik, és mennyit érdemes fizetni érte." },
    { t: "p", text: "Ez a cikk erre ad egyenes választ. Nem technikai összehasonlítás, hanem az, amit egy cégvezetőnek tudnia kell." },

    { t: "h2", text: "Ingyenes vagy fizetős?" },
    { t: "p", text: "Mindhárom szolgáltatásnak van ingyenes verziója. Rövid levelekre, egy-egy kérdésre elég." },
    { t: "p", text: "A korlát ott jön elő, ahol a munka kezdődik: hosszú dokumentum, sok feltöltött fájl, napi rendszeres használat. Ilyenkor hamar eléred a keretet, vagy gyengébb modellt kapsz." },
    { t: "tip", text: "Ha hetente többször használod munkára, a fizetős csomag megéri. Egy megspórolt óra többet ér, mint a havi díj." },

    { t: "h2", text: "Mennyibe kerül havonta?" },
    { t: "table", head: ["", "Ingyen", "Belépő", "Napi munkához", "Nagy használat"], rows: [
      ["ChatGPT", "Van", "Go: 8 $", "Plus: 20 $", "Pro: 100 $-tól"],
      ["Gemini", "Van", "AI Plus: 1 890 Ft", "AI Pro: 8 790 Ft", "AI Ultra: 35 990 Ft-tól"],
      ["Claude", "Van", "–", "Pro: 20 $ (évesen kb. 17 $)", "Max: 100 $ vagy 200 $"],
      ["Csapatoknak", "–", "–", "ChatGPT Business, Claude Team: kb. 25 $/fő", "–"],
    ], caption: "Havi árak 2026 decemberében, a szolgáltatók oldalai szerint. Változhatnak. A dollárban számlázott csomagokra ÁFA jöhet." },
    { t: "p", text: "A legtöbb kivitelezőnek a „Napi munkához” oszlop a jó választás. A „Nagy használat” csomagok akkor érik meg, ha valaki egész nap dolgoztatja." },

    { t: "h2", text: "ChatGPT vagy Gemini?" },
    { t: "p", text: "A kettő nagyjából egy szinten van. A különbség inkább abban van, hol dolgozol." },
    { t: "table", head: ["Mire kell?", "ChatGPT", "Gemini"], rows: [
      ["Levelek, ajánlatszövegek", "Nagyon jó, természetes stílus", "Jó"],
      ["Gmail, Google Drive, Docs", "Összeköthető, de külön lépés", "Be van építve, ott dolgozik, ahol te"],
      ["Fotó, terv, kép értelmezése", "Erős, képet is készít", "Erős"],
      ["Excel, számolás", "Jól elemez feltöltött táblázatot", "A Google Táblázatokban erős"],
      ["Friss információ a netről", "Jó", "Jó, a Google keresőjére épül"],
      ["Kezdőknek", "A legkönnyebb, a legtöbb leírás erre készül", "Könnyű, ha Google-fiókod van"],
    ] },
    { t: "tip", text: "Ha a céged Gmailen és Google Drive-on fut, a Gemini. Minden más esetben a ChatGPT a biztos kezdés." },

    { t: "h2", text: "És a Claude?" },
    { t: "p", text: "Szerintem a Claude ma a legfejlettebb a három közül, és ez az, amelyik a legtöbbet tudja." },
    { t: "p", text: "A különbség nem az, hogy okosabban válaszol. Hanem az, hogy a segítőkész csevegőből egy valódi asszisztens lesz, ami szinte bármiben segít." },
    { t: "ul", items: [
      "Hosszú dokumentumokat (kiírás, szerződés, műszaki leírás) egyben elolvas, és végig fejben tartja.",
      "Nem csak tanácsot ad: kész Excel-táblát, Word-dokumentumot, prezentációt készít.",
      "Rá lehet kötni a levelezésedre, a naptáradra, a fájljaidra, és ott végez el feladatokat.",
      "Több lépésből álló munkát is végigvisz, nem csak egy-egy kérdésre felel.",
    ] },
    { t: "p", text: "Az ára: nehezebb használni. Többet kell beállítani, jobban át kell gondolni, mit adsz a kezébe, és jobban figyelni kell arra, amit csinál." },
    { t: "tip", text: "Egy asszisztensnek is meg kell mondani, mit csináljon, és ellenőrizni kell a munkáját. Ez itt sincs másképp." },

    { t: "h2", text: "Melyik fizetős AI a legjobb?" },
    { t: "p", text: "Nincs egy „legjobb”, de egy kivitelezőnek egyenes válasz is adható. Mindhárom napi munkához szánt csomagja nagyjából 20 dollár (vagy 8 790 Ft) havonta, tehát nem az ár dönt, hanem az, mire használod." },
    { t: "table", head: ["Fizetős csomag", "Kinek a legjobb?", "Gyenge pontja"], rows: [
      ["ChatGPT Plus", "Aki most kezd, és egy mindenest akar: levél, ajánlatszöveg, fotó, táblázat", "Hosszú, sok fájlos munkánál hamarabb elveszti a fonalat"],
      ["Gemini AI Pro", "Akinek a cége Gmailen és Google Drive-on fut", "A Google-on kívül kevésbé kényelmes"],
      ["Claude Pro", "Aki hosszú kiírásokat, szerződéseket dolgoz fel, és kész dokumentumot vár", "Több beállítást és több figyelmet kér"],
    ] },
    { t: "tip", text: "Ha egyet kell választanod: kezdőként a ChatGPT Plus, Google-os cégnél a Gemini AI Pro, kiírásokhoz és hosszú dokumentumokhoz a Claude Pro." },

    { t: "h2", text: "Válaszd ki a tiédet" },
    { t: "tool", tool: "ai" },

    { t: "h2", text: "Mire figyelj, bármelyiket választod?" },
    { t: "checklist", id: "ai-hasznalat", title: "AI a cégben, biztonságosan", items: [
      "Az eredményt mindig ellenőrzöm, mielőtt továbbküldöm vagy árazok belőle.",
      "Számokat, méreteket, jogszabályokat külön visszanézek az eredeti dokumentumban.",
      "Megnéztem a beállításokban, hogy a beszélgetéseimet használhatják-e a modell tanítására, és kikapcsoltam, ha kell.",
      "Csapatban üzleti csomagot használunk (ott alapból nem tanítanak a céges adatokon).",
      "Ügyfél személyes adatait csak akkor töltöm fel, ha erre megvan a jogalapom.",
    ] },

    { t: "p", text: "Mi történik azzal, amit feltöltesz, és hogyan kapcsold ki, hogy tanuljon belőle: [Feltölthetem a tervet a ChatGPT-be?](/hu/tudastar/ai-adatvedelem-feltoltes). Ha még csak most kezdenéd: [AI egy kivitelező cégnél: hol kezdd?](/hu/tudastar/ai-bevezetese-kivitelezo-cegnel)" },

    { t: "h2", text: "Ha ebben is segítség kell" },
    { t: "p", text: "Ha szeretnéd, hogy a cégedben az AI ne csak egy csevegőablak legyen, hanem tényleg levegyen rólad munkát, abban is tudok segíteni." },
    { t: "p", text: "Megnézem, hol megy el nálatok a legtöbb idő, kiválasztjuk a megfelelő eszközt, és beállítom úgy, hogy a csapatod is tudja használni." },
    { t: "note", title: "Beszéljünk 15 percet", text: "Írj, vagy foglalj egy rövid hívást, és átnézzük, mire használnád. [Kapcsolat](/hu/contact). Ha kivitelező vagy, a kiírás-ellenőrzést is [kipróbálhatod ingyen a saját anyagodon](/hu/ingyenes-proba)." },
  ],
  faq: [
    { q: "Elég az ingyenes ChatGPT egy kivitelezőnek?", a: "Kipróbálásra és rövid feladatokra igen. Rendszeres munkához (hosszú dokumentumok, sok fájl, napi használat) hamar eléred a korlátot, ott a havi kb. 20 dolláros Plus a reális." },
    { q: "Mennyibe kerül a ChatGPT Plus forintban?", a: "A ChatGPT Plus havi 20 dollár, dollárban számlázzák, és ÁFA jöhet rá. A Google Gemini AI Pro csomagja Magyarországon havi 8 790 Ft." },
    { q: "Melyik a legjobb AI dokumentumok átnézésére?", a: "Szerintem a Claude, mert hosszú dokumentumokat egyben tud kezelni, és kész táblázatot, dokumentumot is készít. Cserébe nehezebb használni, mint a ChatGPT-t." },
    { q: "Tanítanak az adataimon?", a: "Az üzleti csomagoknál (ChatGPT Business, Claude Team) alapból nem. A magánszemélyeknek szóló csomagoknál nézd meg a beállításokat, ott általában ki lehet kapcsolni." },
  ],
};
