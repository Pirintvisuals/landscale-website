import type { Article } from "@/content/tudastar";

/**
 * Nominal bar masses (EN 10080, 7,85 kg/dm³). Drawing notation is described as common practice, not as a standard:
 * no citable Hungarian source was found, so the text always sends the reader to the legend. The strip foundation is an invented example.
 */
export const vasalasiTerv: Article = {
  slug: "vasalasi-terv-jelolesei",
  title: "Vasalási terv jelölései: mit jelent a Ø8/15 és a 4Ø12, és hány kiló acél lesz belőle?",
  metaTitle: "Vasalási terv jelmagyarázat, acélsúly-kalkulátorral",
  description: "Mit jelent a 4Ø12, a Ø8/15 vagy a B500B a vasalási terven? Jelmagyarázat táblázatban, betonacél súlya méterenként, kalkulátor és kidolgozott példa.",
  excerpt: "A leggyakoribb jelölések egy táblában, a betonacél súlya átmérőnként, és egy kalkulátor, ami a kimutatásból kilót számol.",
  keywords: ["vasalási terv jelmagyarázat", "vasalási terv jelölések", "betonacél súlya", "betonacél súly kalkulátor", "Ø8/15 jelentése", "vaskimutatás", "betonacél kg/m", "kengyel jelölés"],
  published: "2027-01-01",
  updated: "2027-01-01",
  readMinutes: 7,
  tldr: [
    "4Ø12 = négy szál 12 mm-es vas. Ø8/15 = 8 mm-es vas, 15 centinként. Az első darabszám, a második kiosztás.",
    "A súly méterenként: Ø8 0,395 kg, Ø10 0,617 kg, Ø12 0,888 kg, Ø16 1,58 kg. Fejben: átmérő × átmérő ÷ 162.",
    "Ha a terven van vaskimutatás, abból indulj, de az összesítőt számold át. A toldás és a hulladék gyakran nincs benne.",
    "A jelölés irodánként eltérhet. Ha a lapon van jelmagyarázat, az dönt, nem ez a cikk.",
  ],
  body: [
    { t: "p", text: "A vasalási terv ijesztőnek tűnik, pedig az árazáshoz három dolgot kell kiolvasnod belőle: milyen átmérő, mennyi, és milyen hosszú. A többi a statikusnak és a vasszerelőnek szól." },

    { t: "h2", text: "Mit jelentenek a jelölések?" },
    { t: "table", head: ["Amit látsz", "Mit jelent?", "Mire figyelj?"], rows: [
      ["4Ø12", "4 szál 12 mm átmérőjű vas", "Darabszám. A hosszát külön keresd"],
      ["Ø8/15", "8 mm-es vas, 15 cm-enként", "Kiosztás. A darabszámot neked kell kiszámolni"],
      ["Ø8/150", "Ugyanaz, milliméterben", "15 vagy 150: nézd meg, cm-ben vagy mm-ben ír a tervező"],
      ["Kengyel Ø8/25", "Zárt keret a hosszvasak körül, 25 cm-enként", "A végeknél és a támaszoknál gyakran sűrűbb"],
      ["Bekarikázott szám", "A vas pozíciószáma", "Ugyanez a szám van a vaskimutatásban"],
      ["l = 3,40", "Egy szál hossza", "Hajlított vasnál a teljes, kiterített hossz kell"],
      ["Alsó / felső háló", "A lemez alján vagy tetején futó vasalás", "Kettő van belőle. Könnyű csak az egyiket számolni"],
      ["Ø6/15/15 háló", "Hegesztett háló 6 mm-es szálakból, 15 × 15 cm-es kiosztással", "Táblában rendeled, az átfedés plusz anyag"],
      ["B500B", "Az acél minősége: 500 N/mm² folyáshatár", "Ne cseréld másra a statikus nélkül"],
      ["Betonfedés 3 cm", "Ennyi beton van a vas és a zsaluzat között", "Távtartó kell hozzá, az is tétel"],
    ], caption: "Általánosan használt jelölések. Irodánként van eltérés, ezért először mindig a lap jelmagyarázatát olvasd el." },
    { t: "p", text: "A többi tervlap jeleit (szintkóta, 90/210, parapet, rövidítések) itt gyűjtöttem össze: [tervolvasás ajánlatadáshoz](/hu/tudastar/tervolvasas-ajanlatadashoz)." },

    { t: "h2", text: "Mennyi a betonacél súlya méterenként?" },
    { t: "table", head: ["Átmérő", "kg / m", "Hány méter egy tonna?"], rows: [
      ["Ø6", "0,222", "4 505 m"],
      ["Ø8", "0,395", "2 532 m"],
      ["Ø10", "0,617", "1 621 m"],
      ["Ø12", "0,888", "1 126 m"],
      ["Ø14", "1,21", "826 m"],
      ["Ø16", "1,58", "633 m"],
      ["Ø20", "2,47", "405 m"],
      ["Ø25", "3,85", "260 m"],
    ], caption: "Névleges súlyok, 7,85 kg/dm³ sűrűségű acéllal. A szállított súly ettől kicsit eltérhet." },
    { t: "tip", text: "Ha nincs nálad táblázat: átmérő × átmérő ÷ 162. A 12-es vasnál 144 ÷ 162 = 0,89 kg méterenként." },

    { t: "h2", text: "Kiosztásból darabszám" },
    { t: "p", text: "A Ø8/15 típusú jelölésből nem látod, hány szál kell. Így kapod meg: a mező hosszát elosztod a kiosztással, felfelé kerekítesz, és hozzáadsz egyet, mert az elején és a végén is van vas." },
    { t: "p", text: "Példa egy 40 m hosszú sávalapra, 4Ø12 hosszvassal és Ø8/25 kengyellel, ahol egy kengyel kiterített hossza 1,50 m:" },
    { t: "ul", items: [
      "**Hosszvas:** 4 szál × 40 m = 160 m. Súlya 160 × 0,888 = 142,1 kg.",
      "**Kengyel darabszáma:** 40 ÷ 0,25 = 160, plusz egy = 161 db.",
      "**Kengyel súlya:** 161 × 1,50 m = 241,5 m. Szorozva 0,395-tel 95,4 kg.",
      "**Összesen:** 237,5 kg. 8% ráhagyással 256,5 kg a rendelés.",
    ] },
    { t: "p", text: "A kengyel tehát az acél 40%-a ebben a példában, pedig a terven csak egy apró felirat. Ezért fáj, ha kimarad." },

    { t: "h2", text: "Számold ki a saját tételeidet" },
    { t: "tool", tool: "acel" },

    { t: "h2", text: "Megbízhatsz a vaskimutatásban?" },
    { t: "p", text: "Jó kiindulás, mert a tervező pozíciónként leírta az átmérőt, a hosszt és a darabot. De mielőtt beárazod, nézd meg ezt az öt dolgot:" },
    { t: "checklist", id: "vaskimutatas", title: "Vaskimutatás ellenőrzése", items: [
      "Átszámoltam az átmérőnkénti összesítőt: méter × kg/m.",
      "Megnéztem, benne van-e a toldás (átfedés), vagy csak a tiszta hossz.",
      "Ha egy elemből több van (pillér, gerenda), a darabszám az összesre szól, nem egyre.",
      "Minden vasalási laphoz van kimutatás: alap, pillér, gerenda, koszorú, födém, lépcső.",
      "A kimutatás és a tervlap változata megegyezik, nem egy régebbi lista maradt benne.",
    ] },
    { t: "tip", text: "A toldás hosszát és a vasalás cseréjét soha ne te döntsd el. Kérdezd meg a statikust írásban." },

    { t: "h2", text: "Mi kerüljön az árba az acélon kívül?" },
    { t: "p", text: "A kiló csak az anyag. A vágás, a hajlítás, a szerelés, a kötöződrót, a távtartó, a szállítás és a daruzás is pénz. Ha méretre vágott, hajlított vasat rendelsz, kérdezd meg a telepet, hogy a súlyt a kimutatásból vagy a mért tömegből számlázza." },
    { t: "p", text: "Ha a tervezői költségvetésben az acél kilója nem egyezik azzal, amit a lapokról számolsz, ne a kisebbet vedd. Erről szól a [tervezői költségvetés ellenőrzése](/hu/tudastar/tervezoi-koltsegvetes-ellenorzese), a kérdést pedig tedd fel [kérdéslevélben](/hu/tudastar/kerdeslevel-ajanlatkeresre)." },

    { t: "note", title: "A vaslisták, összeadva", text: "Készítettem egy programot, a Tervolvasót. A statikai lapokról átmérőnként összeadja a betonacélt, és megnézi, egyezik-e a lapon szereplő összesítővel. Az eredmény Excel, minden szám mellett a forráslappal, hogy te is ellenőrizhesd. [Így működik](/hu/tervolvaso), vagy [próbáld ki ingyen egy saját terven](/hu/ingyenes-proba)." },
  ],
  faq: [
    { q: "Mit jelent a Ø8/15 a vasalási terven?", a: "Általában 8 mm átmérőjű vasat jelent, 15 centiméterenként elhelyezve. Ha a tervező milliméterben dolgozik, ugyanezt Ø8/150-nek írja. A lap jelmagyarázata dönt." },
    { q: "Mit jelent a 4Ø12?", a: "Négy szál 12 mm átmérőjű betonacélt. A Ø előtti szám a darabszám, az utána lévő az átmérő milliméterben." },
    { q: "Mennyi egy méter 12-es betonacél súlya?", a: "0,888 kg. Egy 12 méteres szál tehát körülbelül 10,7 kg, és egy tonnában nagyjából 1 126 méter van." },
    { q: "Hány százalék ráhagyással rendeljek betonacélt?", a: "Attól függ, benne van-e a kimutatásban a toldás, és mennyi vágás lesz. A cikk példájában 8% szerepel, de ez csak példa: számold ki a saját vágási terved és a statikus toldási hosszai alapján." },
  ],
};
