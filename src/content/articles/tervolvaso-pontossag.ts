import type { Article } from "@/content/tudastar";

/**
 * Numbers: tervolvaso/DECISIONS.md, 2026-11-28 table (building budget, 230 lines, run "with DWG" and "PDF only").
 * With DWG: 86 within 3%, 28 at 3–10%, 27 over 10%, 78 no number, 11 not from the drawings.
 * PDF only: 71 / 21 / 27 / 100 / 11. The house was also used while developing the program: always say so.
 * Never name the town, the designer or the client.
 */
export const tervolvasoPontossag: Article = {
  slug: "tervolvaso-pontossag-csaladi-haz",
  title: "Mennyire pontos a Tervolvasó? Egy valódi családi ház, 230 tétel, a hibákkal együtt",
  metaTitle: "Mennyire pontos egy tervolvasó program? 230 tétel tesztje",
  description: "Egy valódi családi ház 230 tételes költségvetésén mértem meg a Tervolvasót: hány mennyiséget talált el, mennyit hagyott üresen, és hol tévedett.",
  excerpt: "Lefuttattam egy valódi ház tervein, és soronként összevetettem a tervező költségvetésével. Itt van, mi egyezett, mi nem, és mit nem tud kiszámolni.",
  keywords: ["tervolvasó program", "mennyiségszámítás programmal", "AI mennyiségszámítás", "költségvetés tervből", "mennyiségkimutatás program", "tervezői költségvetés összevetése"],
  published: "2026-12-22",
  updated: "2026-12-22",
  readMinutes: 6,
  tldr: [
    "230 tételből 141-re adott mennyiséget a program. Ebből 114 legfeljebb 10%-kal tért el a tervező számától, 86 legfeljebb 3%-kal.",
    "89 sort üresen hagyott: 78-at nem tudott kiszámolni, 11 pedig eleve nem olvasható ki a tervrajzból.",
    "27 tételnél 10%-nál nagyobb volt az eltérés. Ezeket embernek kell megnéznie.",
    "Ezen a háznál a program fejlesztése is folyt, ezért egy új terven elsőre gyengébb eredményre számíts.",
  ],
  body: [
    { t: "p", text: "Ha valaki azt mondja, hogy a programja kiméri a mennyiségeket a tervből, az első kérdésed jogosan az: és mennyire pontos? Erre nem egy szép mondat a válasz, hanem egy táblázat." },
    { t: "p", text: "A Tervolvasót én készítem, úgyhogy nem vagyok független. Ezért azt is leírom, ami nem sikerült." },

    { t: "h2", text: "Mit mértem, és mihez képest?" },
    { t: "p", text: "Egy valódi, kétszintes családi ház tervcsomagját kapta meg a program. A házhoz volt tervezői költségvetés is, 230 építészeti és szerkezeti tétellel. A program mennyiségeit ehhez hasonlítottam, soronként." },
    { t: "p", text: "A tervező száma nem feltétlenül hibátlan, de ez az a szám, amiből a kivitelező általában áraz. Ezért ez a hasznos összehasonlítás." },

    { t: "h2", text: "Az eredmény" },
    { t: "table", head: ["Eltérés a tervező számától", "PDF és DWG", "Csak PDF"], rows: [
      ["Legfeljebb 3%", "86 tétel", "71 tétel"],
      ["3–10%", "28 tétel", "21 tétel"],
      ["Több mint 10%", "27 tétel", "27 tétel"],
      ["Nem tudta kiszámolni, üresen hagyta", "78 tétel", "100 tétel"],
      ["Nem a tervrajzból jön", "11 tétel", "11 tétel"],
    ], caption: "Mind a két oszlop összege 230. A mérés 2026. november végi állapot." },
    { t: "tip", text: "Ha van DWG, küldd azt is. Ezen a háznál 22 tétellel többre jutott mennyiség." },

    { t: "h2", text: "Mit talált el?" },
    { t: "p", text: "Azt, ami a lapokon egyértelműen ott van: a helyiségek területét, a falazatot, az áthidalók darabszámát, a kémény magasságát, a statikus vasalási kimutatását. Ezeknél a program vagy kiolvassa a számot, vagy a beméretezett rajzon méri meg." },

    { t: "h2", text: "Hol tévedett?" },
    { t: "p", text: "A legnagyobb eltérések egyike a vakolatnál jött ki. Nem azért, mert rosszul mérte a falat, hanem mert levonta a nyílásokat, a tervező száma pedig a teljes falfelület volt." },
    { t: "p", text: "Ez szabálykérdés: nem minden cég vonja le ugyanúgy az ablakot. Ezért kell az első futtatás előtt megbeszélni, hogy ti hogyan számoltok. Bővebben: [Mennyiségszámítás tervből](/hu/tudastar/mennyisegszamitas-tervbol)" },

    { t: "h2", text: "Mit nem tud kiszámolni?" },
    { t: "p", text: "A legtöbb üres sor ezek közül került ki, főleg akkor, ha csak PDF volt:" },
    { t: "ul", items: [
      "homlokzati szigetelés vastagság szerint bontva, lábazati szigetelés, dübelek",
      "bádogozás, ereszcsatorna és ereszdeszkázat",
      "földmunka és tömörítés rétegenként",
      "korlátok, lépcsők, térburkolat",
    ] },
    { t: "p", text: "Ezeket a program nem találja ki. Üresen hagyja a sort, és a kolléga számolja ki. Egy üres sor bosszantó, de egy magabiztosan beírt rossz szám drágább." },

    { t: "h2", text: "Amit senki nem kért tőle, mégis kiderült" },
    { t: "p", text: "A tervlapokon szerepelt egy kandalló, több lapon is, a költségvetésben viszont nem volt rá sor. A padló alatti feltöltésnél pedig az egyik lap kavicságyat, a másik homokágyat írt. Az ilyet jobb az árazás előtt megkérdezni a tervezőtől, mint a helyszínen." },
    { t: "p", text: "Hogy mit érdemes még kézzel is átnézni: [Tervezői költségvetés ellenőrzése](/hu/tudastar/tervezoi-koltsegvetes-ellenorzese)" },

    { t: "h2", text: "Miért ne ezt várd elsőre a saját terveden?" },
    { t: "p", text: "Ezen a házon a programot fejlesztettem is, tehát ismerős terep volt neki. Minden tervező másképp rajzol, máshogy nevezi a rétegeket, máshová írja a méreteket. Egy új tervezőnél ezért elsőre több sor maradhat üresen, és ezt utána be kell állítani." },
    { t: "p", text: "Egyetlen ház nem statisztika. Azt mutatja meg, milyen munkát végez a program, nem azt, hogy nálad hány százalékot fog hozni." },

    { t: "h2", text: "Így próbáld ki, hogy ne nekem kelljen elhinned" },
    { t: "steps", items: [
      { title: "Válassz egy már leárazott házat", text: "Olyat, amit ismersz, és amihez megvan a saját mennyiségkimutatásod." },
      { title: "Küldd el a tervet, a számaid nélkül", text: "Így biztos lehetsz benne, hogy a program nem a te számaidból dolgozott." },
      { title: "Hasonlítsd össze soronként", text: "Excelben kapod meg, minden szám mellett a tervlappal. Ahol eltér, megnézed a rajzon, kinek van igaza." },
    ] },
    { t: "checklist", id: "tervolvaso-proba", title: "Mit kérdezz meg bárkitől, aki ilyen programot ajánl?", items: [
      "Minden mennyiség mellett látom, melyik tervlapról jött?",
      "Mit csinál, ha nem tud kiszámolni valamit: üresen hagyja, vagy beír egy számot?",
      "Be lehet állítani a saját mérési szabályainkat?",
      "Kipróbálhatom egy olyan házon, amit már leáraztunk?",
      "Hová kerülnek a terveink, és mikor törlik őket?",
    ] },
    { t: "note", title: "Próbáld ki a saját házadon", text: "Küldj egy tervcsomagot, lefuttatom, és tételesen összevetjük a saját számaiddal. Ingyenes. [Ingyenes próba](/hu/ingyenes-proba)" },
  ],
  faq: [
    { q: "Mennyire pontos egy program a tervből végzett mennyiségszámításnál?", a: "A mért családi háznál a 230 tételből 141-re adott mennyiséget, és ebből 114 legfeljebb 10%-kal tért el a tervező számától. Ez egyetlen ház eredménye, amelyen a programot fejlesztették is, ezért más terven eltérhet." },
    { q: "Kiváltja a költségvetés-készítőt?", a: "Nem. A mért háznál 89 sort embernek kellett kitöltenie, és a nagy eltéréseket is embernek kellett megnéznie. A mérés egy részét veszi le róla, a döntést nem." },
    { q: "PDF-ből is működik, vagy kell DWG?", a: "PDF-ből is működik, de DWG-vel több tételt tud kiszámolni. A mért háznál a DWG-vel 22 tétellel többre adott mennyiséget." },
  ],
};
