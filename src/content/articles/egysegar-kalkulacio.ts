import type { Article } from "@/content/tudastar";

/**
 * Worked example numbers are illustrative, not market prices; they must match EgysegarCalc's
 * defaults (csempe 7 500 Ft/m² +10%, ragasztó 5 kg × 220, fuga 0,4 kg × 1 500, kiegészítő 400,
 * 1,1 óra × 8 152 Ft, gép 300 Ft, 10% anyaghaszon, 24 m²). If you change one, change both.
 */
export const egysegarKalkulacio: Article = {
  slug: "egysegar-kalkulacio-lepesrol-lepesre",
  title: "Egységár kalkuláció lépésről lépésre: így jön ki egy tétel ára, kidolgozott példával",
  metaTitle: "Egységár kalkuláció építőipar: lépésről lépésre, példával",
  description: "Hogyan számold ki egy építőipari tétel egységárát? Anyag, veszteség, munkaidő, rezsióradíj, gép és haszon, egy kidolgozott burkolási példán és kalkulátorral.",
  excerpt: "Anyag, veszteség, normaidő, rezsióradíj, gép, haszon: egy burkolási tétel árát végigszámoljuk forintra, és adunk egy kalkulátort a saját tételeidhez.",
  keywords: ["egységár kalkuláció", "egységár számítás", "építőipari egységár", "anyag és díj egységár", "tétel árazása", "normaidő", "burkolás egységár számítás"],
  published: "2026-12-09",
  updated: "2026-12-09",
  readMinutes: 9,
  tldr: [
    "Egy tétel egységára két részből áll: anyag és díj. A kiírások többsége ezt a kettőt külön oszlopban kéri.",
    "Anyag = anyagszükséglet × (1 + veszteség) × beszerzési ár, plusz a haszon. Díj = munkaidő × rezsióradíj, plusz gép és kopóanyag.",
    "A legtöbb pénz nem a rossz árakon vész el, hanem a kifelejtett apróságokon: veszteség, kiegészítő anyag, a munkaidő, ami nem a burkolással telik.",
    "Lent egy kidolgozott példa forintra számolva, egy kalkulátor a saját tételeidhez, és egy lista, hogy mit szoktak kifelejteni.",
  ],
  body: [
    { t: "p", text: "Ha egy árazatlan költségvetést kapsz száz tétellel, nincs idő mindegyiket nulláról kiszámolni. Ezért a legtöbben fejből, vagy a legutóbbi munka áraiból írnak be számokat." },
    { t: "p", text: "Ez addig működik, amíg a munka ugyanolyan. De ha a csempe nagyobb, a fal ferde, vagy a kiírás mást kér a tételben, a régi szám már nem igaz. Ez a cikk azt mutatja meg, hogyan áll össze egy egységár, hogy tudd, melyik részét kell átírni, ha valami változik." },

    { t: "h2", text: "Miből áll egy egységár?" },
    { t: "p", text: "Egy tétel egységára mindig ugyanabból a hat részből jön ki. A kiírás általában két oszlopot kér, anyagot és díjat, ezért érdemes már a számolásnál így szétválasztani." },
    { t: "table", head: ["Rész", "Hova kerül", "Honnan veszed"], rows: [
      ["Anyagszükséglet", "Anyag", "Gyártói adatlap (pl. ragasztó kg/m²), vagy normagyűjtemény"],
      ["Veszteség (vágás, törés, ráhagyás)", "Anyag", "Tapasztalat és a burkolat formája. Lásd lent."],
      ["Beszerzési ár", "Anyag", "A saját beszállítód aktuális ára, szállítással"],
      ["Haszon az anyagon", "Anyag", "A saját döntésed. Az anyagot is te szervezed, tárolod, cipeled."],
      ["Munkaidő (normaidő) × rezsióradíj", "Díj", "Norma vagy a saját mért időd. A rezsióradíj a saját költségeidből jön."],
      ["Gép, kopóanyag", "Díj", "Vágókorong, fúrószár, gépbérlés, egy tételre leosztva"],
    ] },
    { t: "tip", text: "Ha a rezsióradíjadban már benne van a haszon, a díjra ne tegyél rá még egyszer. A dupla haszon ugyanolyan hiba, mint a hiányzó." },

    { t: "h2", text: "Egy tétel végigszámolva" },
    { t: "p", text: "A példa egy falburkolási tétel: „Kerámia falburkolat ragasztással, fugázással, 30×60 cm-es lapokból, m²”. A számok példák, nem piaci árak. A módszer a lényeg, nem az összeg." },
    { t: "steps", items: [
      { title: "Csempe a veszteséggel", text: "1 m² falhoz 1 m² csempe kell, plusz 10% vágási veszteség: 1,1 m². 7 500 Ft/m²-es beszerzési árral ez 8 250 Ft." },
      { title: "Ragasztó", text: "A gyártói adatlap szerint ennél a lapméretnél kb. 5 kg/m². 220 Ft/kg-mal: 1 100 Ft. Nagyobb lapnál, fogazott glettvassal több fogy, nézd meg az adatlapot." },
      { title: "Fugázó", text: "Lapmérettől és fugaszélességtől függ, itt 0,4 kg/m². 1 500 Ft/kg-mal: 600 Ft." },
      { title: "Kiegészítők", text: "Fugakereszt, élvédő, szilikon, alapozó: ezeket nem tételenként mérik, ezért egy átalánnyal számolunk, itt 400 Ft/m²." },
      { title: "Anyag összesen", text: "8 250 + 1 100 + 600 + 400 = 10 350 Ft önköltség. 10% haszonnal az anyag egységára 11 385 Ft/m²." },
      { title: "Munka", text: "1,1 óra/m² (a falburkolás, a vágás és a fugázás együtt). 8 152 Ft-os rezsióradíjjal: 8 967 Ft. A rezsióradíj kiszámolását [itt mutatjuk meg](/hu/tudastar/rezsioradij-kiszamitasa)." },
      { title: "Gép és kopóanyag", text: "Vágókorong, fúrószár, a vizes vágó kopása: 300 Ft/m². Ez a díjhoz kerül." },
      { title: "Az egységár", text: "Anyag 11 385 Ft + díj 9 267 Ft = 20 652 Ft/m² nettó. Ha a kiírásban 24 m² szerepel, a tétel összesen 495 653 Ft." },
    ] },
    { t: "p", text: "A kalkulátorban ugyanezek a számok vannak. Írd át őket a sajátjaidra, vagy töröld ki az anyagokat, és írd be egy teljesen más tétel anyagait." },
    { t: "tool", tool: "egysegar" },

    { t: "h2", text: "Mennyi a veszteség?" },
    { t: "p", text: "A veszteség az a rész, amit megveszel, de nem kerül a falra: vágás, törés, a sor végén levágott darab, a tartalék a későbbi javításhoz. Ha kihagyod, minden négyzetméteren ráfizetsz." },
    { t: "table", head: ["Helyzet", "Ami a veszteséget növeli"], rows: [
      ["Egyenes, nagy felület", "Kevés vágás, ez a legkisebb veszteség"],
      ["Sok sarok, nyílás, kis helyiség", "Minden sarok és nyílás vágást jelent"],
      ["Átlós vagy halszálkás rakás", "Minden szélső lapot vágni kell"],
      ["Nagy formátumú lap", "Egy elrontott vágás egy egész drága lap"],
      ["Mintaillesztés, márványhatás", "Válogatni kell a lapok között"],
    ] },
    { t: "p", text: "Hogy nálad mennyi a valós szám, azt a saját munkáidból tudod: nézd meg, mennyit rendeltél és mennyi maradt az utolsó három hasonló munkánál. Ez pontosabb, mint bármelyik általános táblázat." },

    { t: "h2", text: "Honnan tudod a munkaidőt?" },
    { t: "p", text: "Ez a legbizonytalanabb rész, és a legtöbbet számít. Két forrás van." },
    { t: "ul", items: [
      "Normagyűjtemény (például a költségvetés-készítő programokban): egységes, de átlagos körülményekre szól. A te csapatod gyorsabb vagy lassabb is lehet.",
      "A saját mért időd: a legpontosabb, de csak akkor, ha tényleg méred. Egy munka végén írd fel, hány m² lett kész hány munkaóra alatt.",
    ] },
    { t: "p", text: "A mért időbe minden beletartozik, ami a tételhez kell: anyagmozgatás, kimérés, vágás, takarítás. Ha csak a tiszta burkolási időt számolod, az egységár alacsony lesz." },
    { t: "tip", text: "A saját mért időd a legjobb norma. Elég egy füzet vagy egy Excel tábla: tétel, mennyiség, munkaóra. Fél év után a saját normáidból árazol." },

    { t: "h2", text: "Mi változtatja meg az egységárat?" },
    { t: "p", text: "Ugyanaz a tétel két kiírásban két különböző munka lehet. Mielőtt a régi egységáradat beírod, nézd meg ezeket." },
    { t: "table", head: ["Ha a kiírásban…", "Mi változik"], rows: [
      ["Nagyobb a lapméret (pl. 60×120)", "Több ragasztó, lassabb munka, nagyobb kár egy elrontott vágásnál"],
      ["Benne van az aljzat- vagy falkiegyenlítés", "Külön anyag és külön munkaidő, nem fér bele a burkolás árába"],
      ["Vízszigetelés is a tétel része", "Kenhető szigetelés, hajlaterősítő szalag, száradási idő"],
      ["Magasban, állványról kell dolgozni", "Állványzat, lassabb munka"],
      ["Kis mennyiség (pár m²)", "A kimérés, előkészítés, takarítás ugyanannyi, kevesebb m²-re osztva"],
      ["Az anyagot a megrendelő adja", "Csak díj kell, de a veszteséget és a hiányzó anyag kockázatát jelezd"],
    ] },
    { t: "p", text: "Ezek a különbségek a tétel szövegében vannak, nem a megnevezésében. Ezért kell a kiírást tételről tételre elolvasni, mielőtt árazol. Erről bővebben: [Kiírás ellenőrzése ajánlatadás előtt](/hu/tudastar/kiiras-ellenorzese-ajanlatadas-elott)." },

    { t: "h2", text: "Amit a legtöbben kifelejtenek" },
    { t: "checklist", id: "egysegar-kifelejtett", title: "Mielőtt beírod az egységárat", items: [
      "Benne van a vágási és törési veszteség.",
      "Benne vannak a kiegészítő anyagok (alapozó, élvédő, szilikon, rögzítők).",
      "A beszerzési árban benne van a szállítás.",
      "A munkaidőben benne van az anyagmozgatás, a kimérés és a takarítás.",
      "Benne van a gép és a kopóanyag.",
      "Az anyagra is tettem hasznot, nem csak a munkára.",
      "A díjra nem tettem rá még egyszer hasznot, ha a rezsióradíj már tartalmazza.",
      "Elolvastam a tétel teljes szövegét, nem csak a megnevezését.",
      "Kis mennyiségnél felfelé kerekítettem.",
    ] },

    { t: "h2", text: "Haszonkulcs vagy árrés?" },
    { t: "p", text: "A fenti példában a haszon a költségre kerül (haszonkulcs). Ha a könyvelőd árrésben gondolkodik, a két szám nem ugyanaz: 10% haszonkulcs csak 9,1% árrés. Ha ez kérdés: [Árrés vagy haszonkulcs?](/hu/tudastar/arres-vs-haszonkulcs)" },

    { t: "note", title: "Az árazás előtti munka, gyorsabban", text: "Az egységár akkor jó, ha a tétel szövege és a mennyiség is jó. Az Ajánlat-előkészítő a kiírást tételről tételre átolvassa, jelzi, ha a szöveg mást kér, mint amit a megnevezés sugall, vagy ha a mennyiség nem egyezik a tervvel, és a saját egységáraidból első árvázlatot is készít Excelben. [Így működik](/hu/kiiras-ellenorzes), vagy [próbáld ki ingyen a saját anyagodon](/hu/ingyenes-proba)." },
  ],
  faq: [
    { q: "Hogyan számoljuk ki az egységárat?", a: "Az anyagrész: anyagszükséglet × (1 + veszteség) × beszerzési ár, plusz haszon. A díj: munkaidő × rezsióradíj, plusz gép és kopóanyag. A kettő összege az egységár egy mértékegységre (m², fm, db)." },
    { q: "Mennyi veszteséggel számoljak burkolásnál?", a: "A burkolat formájától, a lapmérettől és a rakás módjától függ: egyenes, nagy felületen kevesebb, sok vágásnál, átlós rakásnál vagy nagy lapnál több. A legpontosabb szám a saját munkáidból jön: mennyit rendeltél, és mennyi maradt." },
    { q: "Honnan tudom a normaidőt?", a: "Normagyűjteményből (például költségvetés-készítő programokból), vagy a saját mért időidből. A saját mért időd a pontosabb, ha minden benne van, ami a tételhez tartozik: anyagmozgatás, kimérés, vágás, takarítás." },
  ],
};
