import type { Article } from "@/content/tudastar";

/**
 * Worked example must match HelyisegCalc defaults: 2,40 × 1,80 m, belmagasság 2,60 m,
 * ajtó 0,75 × 2,05, ablak 0,60 × 0,60, veszteség 10%. Results: padló 4,32 m², kerület 8,40 fm,
 * fal bruttó 21,84 m², levonás 1,90 m² (0,5 m² küszöbbel csak az ajtó: 1,54), nettó 19,94 m²
 * (küszöbbel 20,30), lábazat 7,65 fm, rendelés 21,94 m². Deduction rules differ by kiírás/norma,
 * so the article never states a fixed threshold as a rule.
 */
export const mennyisegszamitas: Article = {
  slug: "mennyisegszamitas-tervbol",
  title: "Mennyiségszámítás tervből: alapterület, falfelület, rétegrend, kidolgozott példával",
  metaTitle: "Mennyiségszámítás tervből lépésről lépésre, kalkulátorral",
  description: "Hogyan számold ki a mennyiségeket egy tervből? Alapterület, falfelület nyílások levonásával, lábazat, rétegrendek, egy kidolgozott fürdőszobás példán és kalkulátorral.",
  excerpt: "Padló, fal, lábazat, rétegrend: egy fürdőszobát végigszámolunk a tervből, megmutatjuk, hol szoktak elcsúszni a mennyiségek, és adunk egy helyiség-kalkulátort.",
  keywords: ["mennyiségszámítás tervből", "mennyiségkiírás", "falfelület számítás", "burkolat mennyiség számítás", "alapterület számítás tervből", "mennyiség kimérése tervrajzról"],
  published: "2026-12-09",
  updated: "2027-01-01",
  readMinutes: 9,
  tldr: [
    "Helyiségenként haladj, és minden számot írj le úgy, hogy később visszakereshető legyen, honnan jött.",
    "Falfelület = kerület × magasság, mínusz a nyílások. Hogy melyik nyílást vonod le, azt a kiírás vagy a használt norma mondja meg, nem a megszokás.",
    "A rétegrendekből jönnek a legnagyobb hibák: egy kimaradt szigetelési réteg egy egész helyiség árát viszi el.",
    "Lent egy kidolgozott fürdőszobás példa, egy helyiség-kalkulátor, és egy lista, mit ellenőrizz, mielőtt a számokból árazol.",
  ],
  body: [
    { t: "p", text: "A mennyiség az ár alapja. Ha a mennyiség rossz, hiába pontos az egységár, a végösszeg is rossz lesz." },
    { t: "p", text: "Ha tervezői költségvetést kapsz, abban már vannak mennyiségek. Ha nem, vagy nem bízol bennük, neked kell kiszámolnod a tervből. Ez a cikk végigmegy azon, hogyan, egy kis fürdőszobán, ahol minden szám ellenőrizhető." },

    { t: "h2", text: "Mielőtt mérni kezdesz" },
    { t: "ul", items: [
      "Nézd meg a terv méretarányát és a méretláncokat. A rajzról vonalzóval mérni a legutolsó megoldás: ha van megírt méret, azt használd.",
      "Keresd meg a helyiséglistát. Sok alaprajzon ott van minden helyiség nettó alapterülete, és ezzel később ellenőrizni tudod a saját számaidat.",
      "Gyűjtsd ki a rétegrendeket (padló, fal, födém, tető). Ezek többnyire a metszeteken vagy a műszaki leírásban vannak.",
      "Nézd meg a nyílászáró-konszignációt: ebben van minden ajtó és ablak mérete és darabszáma.",
      "Olvasd el, mit mond a kiírás a felmérési szabályokról, ha van ilyen. Ebből derül ki például, hogy a nyílásokat le kell-e vonni.",
    ] },
    { t: "tip", text: "A mennyiség akkor jó, ha más is ki tudja számolni ugyanabból. Minden szám mellé írd oda, melyik tervlapról, melyik méretből jött." },

    { t: "h2", text: "Egy fürdőszoba végigszámolva" },
    { t: "p", text: "A példa egy 2,40 × 1,80 m-es fürdőszoba, 2,60 m belmagassággal. Egy 0,75 × 2,05 m-es ajtó és egy 0,60 × 0,60 m-es ablak van benne. A falat a mennyezetig burkolják." },
    { t: "steps", items: [
      { title: "Padló alapterület", text: "2,40 × 1,80 = 4,32 m². Ez lesz a padlóburkolat, az aljzat, a padló vízszigetelés és a mennyezet festés mennyisége is." },
      { title: "Kerület", text: "2 × (2,40 + 1,80) = 8,40 fm. Ebből jön a falfelület és a lábazat." },
      { title: "Bruttó falfelület", text: "8,40 × 2,60 = 21,84 m². Ez a négy fal teljes felülete, nyílásokkal együtt." },
      { title: "Nyílások", text: "Ajtó: 0,75 × 2,05 = 1,54 m². Ablak: 0,60 × 0,60 = 0,36 m². Összesen 1,90 m²." },
      { title: "Nettó falfelület", text: "21,84 − 1,90 = 19,94 m². Ha a kiírás szerint csak egy bizonyos méret feletti nyílást vonhatsz le, és az ablak ez alatt van, akkor 21,84 − 1,54 = 20,30 m²." },
      { title: "Lábazat", text: "Burkolt falnál nincs lábazat, de egy szobában lenne: a kerületből le kell vonni az ajtók szélességét. 8,40 − 0,75 = 7,65 fm." },
      { title: "Rendelés", text: "A 19,94 m²-es falburkolathoz 10% vágási veszteséggel 21,94 m² csempét kell rendelni. A veszteség a rendelési mennyiséghez kell, a kiírás mennyiségét ne növeld vele." },
    ] },
    { t: "tool", tool: "helyiseg" },
    { t: "p", text: "Tört alaprajzú (L alakú, beugrós) helyiségnél bontsd az alaprajzot téglalapokra, számold ki őket külön, és add össze. A kerületnél csak a külső falhosszakat add össze, a belső bontási vonalakat ne." },

    { t: "h2", text: "Le kell vonni a nyílásokat?" },
    { t: "p", text: "Ez az egyik leggyakoribb vita a mennyiségeknél. A válasz: attól függ, mit mond a kiírás vagy a használt normagyűjtemény." },
    { t: "ul", items: [
      "Van, ahol minden nyílást levonnak. Ez a legegyszerűbb, és a felület így pontosan annyi, amennyi ténylegesen elkészül.",
      "Van, ahol csak egy bizonyos méret feletti nyílást vonnak le, mert a kis nyílás körüli munka (élképzés, vágás) ugyanannyi, mintha ott fal lenne.",
      "A kávák (a nyílás belső oldalfelülete) sokszor külön tételként szerepelnek, máskor bele kell számolni a falba.",
    ] },
    { t: "p", text: "Ha a kiírás nem mondja meg, kérdezz vissza, és addig is írd le, melyik szabállyal számoltál. A kalkulátorban a levonási küszöböt át tudod állítani." },
    { t: "tip", text: "Ha a tervezői költségvetés és a te számod eltér, először ezt nézd meg: lehet, hogy mindketten jól számoltatok, csak más szabállyal." },

    { t: "h2", text: "Rétegrendek: itt van a legtöbb hiba" },
    { t: "p", text: "Egy padló nem egy tétel, hanem négy-öt: aljzat, szigetelés, esztrich, vízszigetelés, burkolat. Mindegyiknek ugyanaz az alapterülete, de más a mértékegysége." },
    { t: "table", head: ["Réteg", "Mértékegység", "Hogyan számold"], rows: [
      ["Hőszigetelés", "m²", "Az alapterület"],
      ["Esztrich (aljzatbeton)", "m³ vagy m²", "m³-nél alapterület × vastagság. 4,32 m² × 0,05 m = 0,216 m³"],
      ["Kenhető vízszigetelés", "m²", "Alapterület, plusz a falra felhajtott sáv (a kiírás szerinti magasságig)"],
      ["Hajlaterősítő szalag", "fm", "A kerület, plusz a sarkok és az áttörések"],
      ["Burkolat", "m²", "Az alapterület"],
      ["Lábazat", "fm", "Kerület mínusz az ajtók szélessége"],
    ] },
    { t: "p", text: "A tipikus hiba nem a számolás, hanem a kimaradt réteg: valaki beárazza a burkolatot és az esztrichet, de a padló alatti szigetelés kimarad, mert az egy másik tervlapon, a metszeten szerepelt." },
    { t: "p", text: "Ezért minden helyiségnél vesd össze a rétegrendet a saját tétellistáddal: minden rétegnek legyen tétele." },

    { t: "p", text: "A tetőt ne az alaprajzi négyzetméterrel számold: a hajlásszög és az eresz miatt jóval nagyobb. Kalkulátor hozzá: [tetőfelület számítása alaprajzból](/hu/tudastar/tetofelulet-szamitasa-alaprajzbol)." },

    { t: "h2", text: "Hogyan rendezd a számaidat?" },
    { t: "p", text: "A legjobb egy egyszerű táblázat, helyiségenként egy sor. Így a végén minden tétel mennyisége egy oszlop összege, és ha valami változik, csak egy cellát írsz át." },
    { t: "table", head: ["Helyiség", "Padló m²", "Kerület fm", "Fal nettó m²", "Lábazat fm", "Forrás"], rows: [
      ["Fürdő", "4,32", "8,40", "19,94", "–", "A-02 alaprajz, M-01 metszet"],
      ["Előszoba", "…", "…", "…", "…", "…"],
      ["Összesen", "Σ", "Σ", "Σ", "Σ", ""],
    ] },
    { t: "p", text: "Ha a tervezői költségvetés is megvan, ezt a táblát soronként össze tudod vetni vele. Ebben segít a [Mennyiség-összevető](/hu/tudastar/tervezoi-koltsegvetes-ellenorzese)." },

    { t: "h2", text: "Mielőtt a számokból árazol" },
    { t: "checklist", id: "mennyiseg-ellenorzes", title: "Mennyiségek, ellenőrzés", items: [
      "A helyiségek alapterületeinek összege egyezik a terven szereplő helyiséglistával.",
      "Minden helyiségnél minden rétegnek van tétele.",
      "A nyílásokat a kiírás szabálya szerint vontam le (vagy leírtam, melyik szabállyal számoltam).",
      "A nyílászárók száma egyezik az alaprajzon és a konszignációban.",
      "A mértékegységek egyeznek a kiírás mértékegységeivel (m², fm, m³, db).",
      "A veszteséget csak a rendeléshez számoltam, a kiírás mennyiségéhez nem.",
      "Minden szám mellett ott van, melyik tervlapról jött.",
      "A tervezői költségvetéstől való nagy eltéréseket megnéztem, és ahol kell, visszakérdeztem.",
    ] },
    { t: "p", text: "Ha a mennyiségek megvannak, a következő lépés az egységár: [Egységár kalkuláció lépésről lépésre](/hu/tudastar/egysegar-kalkulacio-lepesrol-lepesre)." },

    { t: "note", title: "Mennyiség a tervből, géppel", text: "Egy családi háznál ez a munka több tucat helyiség, több száz szám. A Tervolvasó beolvassa a tervcsomagot, kiméri a mennyiségeket, és soronként összeveti a tervezői költségvetéssel. Minden szám mellett ott a tervlap, ahonnan jött, így ugyanúgy ellenőrizni tudod, mintha te számoltad volna. [Így működik](/hu/tervolvaso), vagy [próbáld ki ingyen egy házon](/hu/ingyenes-proba)." },
  ],
  faq: [
    { q: "Hogyan számoljuk ki a falfelületet?", a: "A helyiség kerületét szorozd meg a fal (vagy a burkolás) magasságával, és vond le a nyílásokat. Hogy melyik nyílást kell levonni, azt a kiírás vagy a használt normagyűjtemény határozza meg." },
    { q: "Le kell vonni az ablakot és az ajtót a falfelületből?", a: "A kiírás vagy a norma szabálya dönt. Van, ahol minden nyílást levonnak, és van, ahol csak egy bizonyos méret felettit. Ha a kiírás nem mondja meg, kérdezz vissza, és írd le, melyik szabállyal számoltál." },
    { q: "Hogyan számoljam ki az esztrich mennyiségét?", a: "Ha m³-ben kérik: alapterület × rétegvastagság méterben. Például 4,32 m² és 5 cm esetén 4,32 × 0,05 = 0,216 m³. Ha m²-ben kérik, az alapterület, a vastagság pedig a tétel szövegében szerepel." },
  ],
};
