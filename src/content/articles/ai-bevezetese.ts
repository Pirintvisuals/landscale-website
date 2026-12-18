import type { Article } from "@/content/tudastar";

/**
 * Pillar article for the AI cluster: every other AI article should link here.
 * Prices only from melyik-ai.ts (provider pages, Dec 2026). No Landscale prices (site rule);
 * the ROI example is explicitly hypothetical and points to the rezsióradíj calculator.
 */
export const aiBevezetese: Article = {
  slug: "ai-bevezetese-kivitelezo-cegnel",
  title: "AI egy kivitelező cégnél: hol kezdd, mennyibe kerül, és mi éri meg?",
  metaTitle: "AI bevezetése egy kivitelező cégnél: hol kezdd?",
  description: "Mire jó az AI egy építőipari cégnél, és mire nem? Három szint a havi előfizetéstől a beépített eszközig, költségek, egy 30 napos kezdés, és a leggyakoribb hibák.",
  excerpt: "Mire jó az AI egy kivitelezőnél, mennyibe kerül, és hogyan kezdd el úgy, hogy egy hónap múlva tényleg kevesebb munkád legyen.",
  keywords: ["AI bevezetése cégnél", "mesterséges intelligencia építőipar", "AI kisvállalkozás", "hogyan kezdjem el az AI-t", "AI építőipari cég", "AI kivitelező"],
  published: "2026-12-18",
  updated: "2026-12-18",
  readMinutes: 7,
  tldr: [
    "Az AI egy kivitelezőnél az olvasásban, a szövegírásban és az ellenőrzésben erős. Az árazás, a helyszín és a döntés a tiéd marad.",
    "Három szint van: egy havi előfizetés (kb. 20 dollár), ismétlődő feladatok sablonnal, és a cég folyamatába beépített eszköz.",
    "Egy feladattal kezdj, ne tízzel. Az első hónap célja, hogy egy dolog biztosan gyorsabb legyen.",
    "Ne tölts fel személyes adatot és bizalmas anyagot, amíg nem tudod, mi történik vele.",
  ],
  body: [
    { t: "p", text: "A legtöbb cégvezető ugyanott akad el: hallja, hogy „AI-t kellene használni”, kipróbálja a ChatGPT-t egy-két kérdésre, aztán visszatér a régi módszerhez. Nem azért, mert az AI rossz, hanem mert nem derült ki, melyik munkán spórol időt." },
    { t: "p", text: "Ez a cikk erre ad egy egyszerű tervet. Nem technikai leírás, hanem az, amit egy kivitelező cég vezetőjének tudnia kell, mielőtt pénzt vagy időt tesz bele." },

    { t: "h2", text: "Mire jó az AI egy kivitelezőnél, és mire nem?" },
    { t: "table", head: ["Munka", "AI segít?", "Mire figyelj"], rows: [
      ["Kiírás, műszaki leírás, szerződés végigolvasása", "Igen, nagyon", "Kérj forrást: oldalszám, tételszám"],
      ["Hiányzó tételek, ellentmondások keresése", "Igen", "Ellenőrizd, amit talál. [Mennyire lehet megbízni benne?](/hu/tudastar/ai-megbizhatosag-koltsegvetes-ellenorzes)"],
      ["Levelek, kérdéslevél, ajánlat kísérőszövege", "Igen", "Olvasd át, mielőtt elküldöd"],
      ["Mennyiségek ellenőrzése tervből", "Részben", "A mérés felelőssége a tiéd"],
      ["Ügyfelek gyakori kérdései, első árbecslés a weboldalon", "Igen, beépített eszközzel", "A te áraiddal és szabályaiddal kell működnie"],
      ["Egységárak, árazás", "Nem", "Az AI nem ismeri a te költségeidet. Erre a saját számaid vagy egy normagyűjtemény való"],
      ["Helyszíni felmérés, műszaki döntés", "Nem", "Ez a szakmád, és a felelősség is"],
    ] },
    { t: "tip", text: "Ökölszabály: ha egy munka olvasás, írás vagy összevetés, az AI gyorsít rajta. Ha döntés vagy felelősség, nem." },

    { t: "h2", text: "A három szint" },
    { t: "steps", items: [
      { title: "1. Egy előfizetés, egy feladat", text: "ChatGPT, Gemini vagy Claude, havi kb. 20 dollárért (a Gemini 8 790 Ft). Egyetlen ismétlődő feladatra használod, például a kiírások első átnézésére. Melyiket válaszd: [Melyik AI-t használja egy kivitelező?](/hu/tudastar/melyik-ai-kivitelezonek)" },
      { title: "2. Ismétlődő munka sablonnal", text: "Ugyanazt a feladatot mindig ugyanazzal a jól megírt utasítással (prompttal) végzed, így az eredmény kiszámítható. Kész sablonok: [10 másolható prompt kivitelezőknek](/hu/tudastar/chatgpt-promptok-kivitelezoknek)." },
      { title: "3. Beépített eszköz", text: "Az AI a te folyamatodban dolgozik: a weboldaladon árbecslést ad az ügyfélnek, vagy a kiírásból összegyűjti a tételeket és a kérdéses pontokat. Itt már nem neked kell bemásolni és feltölteni, hanem az eszköz végzi." },
    ] },
    { t: "p", text: "A legtöbb cégnek az 1. és 2. szint már sokat hoz. A 3. szint akkor éri meg, ha egy munka sokszor, ugyanúgy ismétlődik: sok hasonló ajánlatkérés, sok kiírás, sok telefonhívás." },

    { t: "h2", text: "Mennyibe kerül?" },
    { t: "table", head: ["Szint", "Költség", "Időbefektetés"], rows: [
      ["1. Előfizetés", "Havi kb. 20 $ vagy 8 790 Ft / fő", "1-2 óra kipróbálás"],
      ["2. Sablonok", "Ugyanaz az előfizetés", "Pár óra, amíg a sablonok összeállnak"],
      ["3. Beépített eszköz", "Egyedi: beállítási díj és havidíj, a feladattól függően", "Pár hét, mire a te áraidra és szabályaidra áll"],
    ], caption: "Az előfizetési árak 2026 decemberében, a szolgáltatók oldalai szerint. Változhatnak, és a dollárban számlázott csomagokra ÁFA jöhet." },
    { t: "tip", text: "Beépített eszköznél mindig kérj írásos ajánlatot, és kérdezd meg, ki állítja be a te áraidra, és mi történik, ha változnak." },

    { t: "h2", text: "Megéri? Egy egyszerű számítás" },
    { t: "p", text: "Ne a technológiát nézd, hanem az órákat. Írd fel egy hétig, mennyi időt töltesz olyan munkával, ami olvasás, írás vagy összevetés: kiírások átnézése, levelek, árajánlat-szövegek, ugyanazokra a kérdésekre válaszolás." },
    { t: "p", text: "Egy példa, kitalált számokkal: ha az AI hetente 3 órát spórol, és a te órád 10 000 Ft-ot ér, az havonta nagyjából 120 000 Ft. Ehhez képest egy havi 20 dolláros előfizetés elhanyagolható. A saját órádat így számold ki: [rezsióradíj-kalkulátor](/hu/tudastar/rezsioradij-kiszamitasa)." },
    { t: "tip", text: "Ha egy feladaton egy hónap után sem spórolsz időt, hagyd abba, és próbálj egy másikat. Nem minden munka való AI-ra." },

    { t: "h2", text: "Hol kezdd? Az első 30 nap" },
    { t: "ol", items: [
      "1. hét: válassz egy eszközt és egyetlen feladatot. A legjobb jelölt az, amit hetente többször csinálsz, és utálsz.",
      "2. hét: csináld meg ugyanazt a feladatot AI-jal és nélküle is, és mérd az időt.",
      "3. hét: írd meg a saját sablonodat (promptodat), ami bevált. Mentsd el, hogy mindig ugyanazt használd.",
      "4. hét: döntsd el: megtartod, bővíted egy második feladattal, vagy elengeded.",
    ] },

    { t: "h2", text: "A leggyakoribb hibák" },
    { t: "ul", items: [
      "Mindent egyszerre akarni. Tíz feladatból egy sem lesz rutin.",
      "Ellenőrzés nélkül továbbküldeni, amit az AI írt. Magabiztosan is tud tévedni.",
      "Árat kérni tőle. Nem ismeri a te költségeidet, és kitalál egy számot.",
      "Ügyféladatot, szerződést feltölteni úgy, hogy nem tudod, mi történik vele. Erről bővebben: [Feltölthetem a tervet a ChatGPT-be?](/hu/tudastar/ai-adatvedelem-feltoltes)",
      "Egyetlen rossz válasz után feladni. Egy jobb utasítás sokszor megoldja.",
    ] },

    { t: "checklist", id: "ai-bevezetes", title: "AI a cégben, az első hónap", items: [
      "Kiválasztottam egy eszközt és egyetlen feladatot.",
      "Megnéztem, mi történik a feltöltött anyagaimmal, és beállítottam az adatvédelmet.",
      "Megmértem, mennyi idő a feladat AI-jal és nélküle.",
      "Elmentettem a bevált utasítást, hogy mindig ugyanazt használjam.",
      "Mindent ellenőrzök, mielőtt továbbküldöm.",
      "Egy hónap után döntöttem: megtartom, bővítem vagy elengedem.",
    ] },

    { t: "p", text: "Ha az árajánlatokkal kezdenéd: [Árajánlat AI-val: mit csinál meg jól, és hol ront el?](/hu/tudastar/arajanlat-ai-val)" },

    { t: "note", title: "Ha a 3. szint érdekel", text: "Az Ajánlat-előkészítő a kiírásból összegyűjti a tételeket, a mennyiségeket és a kérdéses pontokat, forrással. [Így működik](/hu/kiiras-ellenorzes), vagy [próbáld ki a saját kiírásodon](/hu/ingyenes-proba)." },
  ],
  faq: [
    { q: "Hogyan kezdjem el használni az AI-t a cégemben?", a: "Egy eszközzel és egyetlen ismétlődő feladattal, például a kiírások első átnézésével. Egy hónapig mérd, mennyi időt spórolsz, és csak utána bővíts." },
    { q: "Mennyibe kerül az AI egy kis cégnek?", a: "Az első lépés egy havi előfizetés, ami 2026 decemberében kb. 20 dollár (a Gemini AI Pro 8 790 Ft) fejenként. A cég folyamatába beépített eszközök egyedi áron készülnek, beállítási díjjal és havidíjjal." },
    { q: "Mire nem jó az AI az építőiparban?", a: "Árazásra, mert nem ismeri a te költségeidet, és döntésre, mert a felelősség a tiéd. Helyszíni felmérést sem vált ki. Olvasásban, írásban és összevetésben viszont sokat gyorsít." },
    { q: "Kell hozzá informatikus?", a: "Az első két szinthez nem: egy előfizetés és jól megírt utasítások elegek. Egy beépített eszközt viszont valakinek be kell állítania a te áraidra és szabályaidra." },
  ],
};
