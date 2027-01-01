import type { Article } from "@/content/tudastar";

/**
 * Only widely used Hungarian drawing conventions are listed (cm on architectural plans, m for levels,
 * ±0,00, mBf, 90/210, parapet, A–A section line, scales). Material hatching differs between offices,
 * so the article always sends the reader to the jelmagyarázat instead of listing hatch patterns.
 */
export const tervolvasas: Article = {
  slug: "tervolvasas-ajanlatadashoz",
  title: "Tervolvasás ajánlatadáshoz: mit hol találsz a tervcsomagban, és mit jelentenek a jelölések",
  metaTitle: "Tervolvasás: jelölések és rövidítések magyarázata",
  description: "Mit jelent a tervrajzon a ±0,00, a 90/210, a pm vagy az Ø? Jelmagyarázat táblázatban, és hogy melyik tervlapon mit keress, mielőtt árat adsz.",
  excerpt: "Alaprajz, metszet, konszignáció, ±0,00, 90/210, A–A: mit hol találsz egy tervcsomagban, mit jelentenek a jelölések, és hol mond ellent egymásnak két tervlap.",
  keywords: ["tervolvasás", "tervrajz olvasás", "építészeti terv jelölések", "tervjelek", "nyílászáró jelölés 90/210", "szintkóta ±0,00", "parapet magasság"],
  published: "2026-12-10",
  updated: "2027-01-01",
  readMinutes: 8,
  tldr: [
    "Egy tételt ritkán lehet egyetlen tervlapról beárazni: a méret az alaprajzon, a rétegrend a metszeten, a típus a konszignációban van.",
    "Építészeti terven a méretek általában cm-ben, a szintek m-ben vannak. A tervlap jelmagyarázata és szövegmezője minden kétséget eldönt.",
    "Ne vonalzóval mérj a rajzról: ha van megírt méret, az számít. Ha nincs, kérdezz.",
    "Lent egy táblázat a tervlapokról, egy a gyakori jelölésekről, és egy lista, hol szoktak ellentmondani egymásnak a tervek.",
  ],
  body: [
    { t: "p", text: "Egy családi ház tervcsomagja 20–40 tervlap, egy társasházé ennek többszöröse. Aki árazni akar belőle, nem olvassa végig lapról lapra: tudja, melyik adatot melyik lapon keresse." },
    { t: "p", text: "Ez a cikk ehhez ad térképet: melyik tervlapon mi van, mit jelentenek a leggyakoribb jelölések, és hol szoktak ellentmondani egymásnak a lapok. Ez utóbbi a legdrágább." },

    { t: "h2", text: "Melyik tervlapon mit keress?" },
    { t: "table", head: ["Tervlap", "Mi van rajta", "Mit árazol belőle"], rows: [
      ["Helyszínrajz", "Az épület a telken, terepszintek, közműcsatlakozások", "Földmunka, tereprendezés, közműbekötések hossza"],
      ["Alaprajzok", "Helyiségek, falak, nyílások, méretláncok, helyiséglista", "Alapterületek, falhosszak, nyílászárók helye és darabszáma"],
      ["Metszetek", "Szintmagasságok, rétegrendek, födém, tető", "Belmagasság, rétegek, födém- és tetőszerkezet"],
      ["Homlokzatok", "Külső megjelenés, nyílások, burkolatok, párkányok", "Homlokzati felületek, homlokzatburkolat, bádogozás"],
      ["Részletrajzok", "Csomópontok nagyobb méretarányban", "Csatlakozások, szigetelések, különleges megoldások"],
      ["Konszignációk", "Nyílászárók, bádogos- és lakatosszerkezetek táblázata", "Típus, méret, darabszám, anyag, vasalat"],
      ["Tartószerkezeti tervek", "Alapozás, födém, koszorú, vasalás", "Beton, zsaluzat, betonacél mennyisége"],
      ["Gépész és villamos tervek", "Vezetékek, szerelvények, berendezések", "Darabszámok, vezetékhosszak, berendezések"],
      ["Műszaki leírás", "Anyagok, minőségek, szabványok, kivitelezési előírások", "Amit a rajz nem mutat: anyagminőség, felületkezelés"],
    ] },
    { t: "tip", text: "Egy tételhez szinte mindig két-három lap kell. Ha csak az alaprajzból árazol, a rétegrend és az anyagminőség kimarad." },

    { t: "h2", text: "A tervlap szövegmezője" },
    { t: "p", text: "Minden tervlap jobb alsó sarkában van egy szövegmező (pecsét, fejléc). Mielőtt bármit kimérnél, ezt nézd meg." },
    { t: "ul", items: [
      "Tervszám és lapszám: ezzel hivatkozol rá a kérdéslevélben és az ajánlatban.",
      "Méretarány: például M 1:100 (alaprajz), 1:50 (kiviteli alaprajz), 1:20 vagy 1:10 (részlet).",
      "Dátum és változat (revízió): ebből tudod, hogy a legfrissebb lapot nézed-e.",
      "Tervező, tervfázis: engedélyezési, egyszerű bejelentési vagy kiviteli terv. A kiviteli terv a legrészletesebb.",
    ] },
    { t: "p", text: "Ha két lapon más a dátum vagy a változat, előfordulhat, hogy az egyik már nem érvényes. Ezt kérdezd meg, mielőtt rá árazol. [Hogyan rendezd a tervcsomagot](/hu/tudastar/tervlapok-kuldese-emailben)" },

    { t: "h2", text: "A leggyakoribb jelölések" },
    { t: "table", head: ["Jelölés", "Mit jelent", "Mire figyelj"], rows: [
      ["Méretlánc számai (pl. 385)", "Építészeti terven általában cm", "A részletrajzokon sokszor mm. A jelmagyarázat dönti el."],
      ["±0,00", "A viszonyítási szint, jellemzően a földszinti kész padló", "Minden más szint ehhez képest van megadva"],
      ["+2,85 / −0,45", "Szintkóta méterben, a ±0,00-hoz képest", "Kész padló vagy szerkezeti szint? A jelölés vagy a metszet megmondja."],
      ["mBf", "Balti tenger feletti magasság méterben", "Abszolút magasság, jellemzően a helyszínrajzon és a ±0,00 megadásánál"],
      ["90/210", "Nyílászáró szélessége és magassága, cm-ben", "Falnyílás vagy tok mérete? A konszignáció dönti el."],
      ["pm vagy parapet (pl. pm 90)", "Parapetmagasság: az ablak alsó éle a padlótól", "A falfelület és a burkolat számításánál kell"],
      ["A–A, B–B", "Metszetvonal az alaprajzon", "A nyilak mutatják, merre néz a metszet"],
      ["Ø, DN", "Átmérő, gépész terveken a névleges átmérő", "A csőhossz mellé a méret is kell az árazáshoz"],
      ["É vagy északi nyíl", "Égtáj", "A homlokzatok elnevezése (északi, déli) ehhez igazodik"],
    ], caption: "A jelölések tervezőnként eltérhetnek. Kétség esetén mindig a tervlap jelmagyarázata és a műszaki leírás az irányadó." },
    { t: "tip", text: "A sraffozás (anyagjelölés) tervezőnként más lehet. Ne fejből értelmezd: nézd meg a jelmagyarázatot." },

    { t: "p", text: "A vasalási lapok jeleit (4Ø12, Ø8/15, B500B) külön cikkben szedtem össze, acélsúly-kalkulátorral: [vasalási terv jelölései](/hu/tudastar/vasalasi-terv-jelolesei)." },

    { t: "h2", text: "Hol mond ellent egymásnak két tervlap?" },
    { t: "p", text: "A tervcsomag lapjait sokszor különböző emberek, különböző időpontban készítik. Ahol két lap ugyanazt az adatot tartalmazza, ott lehet eltérés. Ezeket érdemes tudatosan összevetni." },
    { t: "table", head: ["Ugyanaz az adat itt…", "…és itt", "Tipikus eltérés"], rows: [
      ["Alaprajz (nyílások)", "Nyílászáró-konszignáció", "Más darabszám vagy méret"],
      ["Metszet (rétegrend)", "Műszaki leírás", "Más szigetelésvastagság vagy anyag"],
      ["Építész alaprajz", "Tartószerkezeti terv", "Áthelyezett fal, más födémáttörés"],
      ["Építész alaprajz", "Gépész terv", "Más helyen van a szaniter vagy a kiállás"],
      ["Tervek", "Tervezői költségvetés", "Kimaradt tétel vagy eltérő mennyiség"],
    ] },
    { t: "p", text: "Ha eltérést találsz, ne döntsd el magad, melyik a jó. Írd le mindkét forrást, és kérdezz vissza írásban. [Kérdéslevél-készítő](/hu/tudastar/kerdeslevel-ajanlatkeresre)" },

    { t: "h2", text: "Ne vonalzóval mérj" },
    { t: "p", text: "A nyomtatott vagy PDF-ből kinagyított tervlap nem biztos, hogy pontosan méretarányos. Egy 1:100-as lapon 1 mm eltérés a rajzon 10 cm a valóságban." },
    { t: "ul", items: [
      "Ha van megírt méret, azt használd, ne a lemért értéket.",
      "Ha egy méret hiányzik, számold ki a méretláncból (a részméretek összege adja a teljes méretet).",
      "Ha így sem jön ki, vagy a részméretek összege nem egyezik a teljessel, az egy kérdés a tervezőnek.",
    ] },

    { t: "h2", text: "Árazás előtt" },
    { t: "checklist", id: "tervolvasas", title: "Tervcsomag olvasása, árazás előtt", items: [
      "Megnéztem minden lap szövegmezőjét: a legfrissebb változatokat nézem.",
      "Tudom, hogy engedélyezési, egyszerű bejelentési vagy kiviteli tervből árazok.",
      "Tudom, a méretek cm-ben vagy mm-ben vannak, és mihez viszonyítanak a szintek.",
      "A nyílászárókat összevetettem az alaprajz és a konszignáció között.",
      "A rétegrendeket összevetettem a metszet és a műszaki leírás között.",
      "Az építész és a szakági tervek nem mondanak ellent egymásnak, vagy kigyűjtöttem, hol igen.",
      "A hiányzó méreteket nem vonalzóval mértem, hanem kiszámoltam vagy megkérdeztem.",
    ] },
    { t: "p", text: "A mennyiségek kiszámolásáról: [Mennyiségszámítás tervből](/hu/tudastar/mennyisegszamitas-tervbol). Ha egyszerű bejelentési tervből árazol, abban sok szakági adat hiányozhat: [Árazás egyszerű bejelentési tervből](/hu/tudastar/egyszeru-bejelentes-terv-arazasa)." },

    { t: "note", title: "A tervcsomag, végigolvasva", text: "A Tervolvasó minden tervlapot beolvas, kiméri a mennyiségeket, és összeveti a lapokat egymással és a tervezői költségvetéssel: hol más a darabszám, hol hiányzik egy réteg, hol mond mást a konszignáció. Minden eltérés mellett ott a két tervlap, ahonnan jött. [Így működik](/hu/tervolvaso), vagy [próbáld ki ingyen egy házon](/hu/ingyenes-proba)." },
  ],
  faq: [
    { q: "Milyen mértékegységben vannak a méretek egy építészeti terven?", a: "Az építészeti terveken a méretek általában cm-ben, a szintkóták méterben vannak. A részletrajzokon gyakran mm-t használnak. A tervlap jelmagyarázata vagy szövegmezője dönti el." },
    { q: "Mit jelent a 90/210 a terven?", a: "Egy nyílászáró szélességét és magasságát cm-ben: 90 cm széles, 210 cm magas. Hogy falnyílásról vagy tokméretről van-e szó, azt a nyílászáró-konszignáció mondja meg." },
    { q: "Mit jelent a ±0,00 a terven?", a: "A viszonyítási szintet, jellemzően a földszinti kész padló szintjét. A többi szintkóta ehhez képest, méterben van megadva, például +2,85 vagy −0,45." },
    { q: "Mit tegyek, ha két tervlap ellentmond egymásnak?", a: "Ne döntsd el magad, melyik a jó. Írd le mindkét forrást (tervlap, szám), és kérdezz vissza írásban az ajánlatadás előtt." },
  ],
};
