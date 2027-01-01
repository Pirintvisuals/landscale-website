import type { Article } from "@/content/tudastar";

/**
 * Geometry: surface = plan area / cos(pitch). Tile needs: Terrán price list valid from 2026-01-01
 * (Coppo, Danubia, Synus, Rundo, Zenit Max tables), read on 2027-01-01. The 11,20 × 8,60 m house is an invented example.
 */
export const tetofelulet: Article = {
  slug: "tetofelulet-szamitasa-alaprajzbol",
  title: "Tetőfelület számítása alaprajzból: képlet, kalkulátor, és hol szokott elcsúszni",
  metaTitle: "Tetőfelület számítás alaprajzból, kalkulátorral",
  description: "Tetőfelület = alapterület eresszel ÷ a hajlásszög koszinusza. Kalkulátor nyereg-, konty- és félnyeregtetőre, szorzótábla 15–50 fokig, cserépszükséglet.",
  excerpt: "Két szám kell hozzá: az alapterület eresszel, és a hajlásszög. Kalkulátor, szorzótábla, és az öt hely, ahol elcsúszik.",
  keywords: ["tetőfelület számítás", "tetőfelület kalkulátor", "tető négyzetméter számítás", "cserép szükséglet számítás", "nyeregtető felülete", "kontytető felület számítás", "hajlásszög szorzó"],
  published: "2027-01-01",
  updated: "2027-01-01",
  readMinutes: 7,
  tldr: [
    "Tetőfelület = az eresszel együtt mért alapterület, osztva a hajlásszög koszinuszával. 35 foknál ez 1,221-es szorzó.",
    "Ugyanez a képlet jó nyeregtetőre, kontytetőre és félnyeregtetőre is, ha minden sík hajlásszöge azonos.",
    "A legdrágább hiba az, ha a ház falsíkjával számolsz, és kimarad az eresz. A lenti példában ez 42 m².",
    "A cserép darabszáma a hajlásszögtől is függ: laposabb tetőn nagyobb az átfedés, több cserép megy egy négyzetméterre.",
  ],
  body: [
    { t: "p", text: "Az ügyfél átküld egy alaprajzot, és azt kérdezi, mennyi lenne a tető. Tetősík-rajz nincs, vagy a tervcsomag közepén van valahol. Nem baj: két adatból ki tudod számolni a felületet." },

    { t: "h2", text: "Hogyan számold ki a tetőfelületet?" },
    { t: "steps", items: [
      { title: "Mérd meg az alapterületet eresszel", text: "Nem a ház falait, hanem a tető vetületét: ereszéltől ereszélig. Ha a ház 11,20 × 8,60 m, és a tető mindenhol 80 cm-rel nyúlik túl, akkor 12,80 × 10,20 m-rel számolsz." },
      { title: "Keresd meg a hajlásszöget", text: "A metszeten van, fokban. Ha csak magasság szerepel: a gerinc és az eresz közti magasságot oszd el a fél szélességgel, és ennek az arkusz tangense a szög." },
      { title: "Szorozz", text: "Az alapterületet szorozd meg a hajlásszöghöz tartozó számmal a lenti táblából. Ez a valódi, ferde felület." },
    ] },
    { t: "p", text: "A példa 35 fokkal: 12,80 × 10,20 = 130,6 m² vetület. Ezt szorzod 1,221-gyel: **159,4 m² tető**." },

    { t: "h2", text: "Számold ki a sajátodat" },
    { t: "tool", tool: "teto" },

    { t: "h2", text: "Szorzótábla hajlásszög szerint" },
    { t: "table", head: ["Hajlásszög", "Szorzó", "100 m² vetület ennyi tető"], rows: [
      ["15°", "1,035", "103,5 m²"],
      ["20°", "1,064", "106,4 m²"],
      ["25°", "1,103", "110,3 m²"],
      ["30°", "1,155", "115,5 m²"],
      ["35°", "1,221", "122,1 m²"],
      ["40°", "1,305", "130,5 m²"],
      ["45°", "1,414", "141,4 m²"],
      ["50°", "1,556", "155,6 m²"],
    ], caption: "A szorzó 1 ÷ cos(hajlásszög). Számológépen ellenőrizd, hogy fokban számol, ne radiánban." },
    { t: "tip", text: "35-ről 45 fokra váltani 16%-kal több tetőt jelent ugyanazon a házon. Ha az ügyfél meredekebbet kér, az nem ugyanaz az ár." },

    { t: "h2", text: "Kontytetőnél is ugyanez a képlet?" },
    { t: "p", text: "Igen. Sokan háromszögekre és trapézokra bontják, pedig nem kell. Ha mind a négy sík ugyanolyan meredek, a kontytető felülete pontosan annyi, mint egy ugyanakkora vetületű nyeregtetőé." },
    { t: "p", text: "A különbség nem a felületben van, hanem a vágásban és a kiegészítőkben. A kontytetőn négy élgerinc fut, ott minden sor cserepet vágni kell, és az élgerincre kúpcserép is megy. Az eresz körbeér, tehát ereszcsatornából is több kell." },
    { t: "p", text: "Ha a síkok hajlásszöge eltér, számold őket külön, mindegyiket a saját szorzójával." },

    { t: "h2", text: "Hány cserép kell egy négyzetméterre?" },
    { t: "p", text: "Ezt mindig a gyártó táblázatából vedd. Nem csak a cserép típusa számít, hanem a hajlásszög is. Példa a Terrán 2026. január 1-től érvényes árlistájából:" },
    { t: "table", head: ["Hajlásszög", "Legkisebb átfedés", "Legnagyobb léctávolság", "Cserépszükséglet"], rows: [
      ["16–22°", "10 cm", "32 cm", "10,42 db/m²"],
      ["22–30°", "9 cm", "33 cm", "10,10 db/m²"],
      ["30° felett", "8 cm", "34 cm", "9,80 db/m²"],
    ], caption: "Terrán Coppo, Danubia és Synus. Más típusnál más a szám: a Rundónál például 10,75–11,49 db/m². Rendelés előtt nézd meg az aktuális listát." },
    { t: "p", text: "A 159,4 m²-es példatetőre 9,8 db/m²-rel 1 562 cserép jön ki, 5% tartalékkal nagyjából 1 640. Ugyanez a cserép 20 foknál már 10,42 db/m²." },

    { t: "h2", text: "Hol csúszik el a tető ára?" },
    { t: "ol", items: [
      "**Kimarad az eresz.** A 11,20 × 8,60 m-es ház falsíkjával számolva 117,6 m² jön ki 159,4 helyett. Ez 42 m², amire anyagot és munkát is kell adnod.",
      "**Az alaprajzi négyzetmétert árazod be.** Ha a hajlásszög szorzója marad ki, 35 foknál 29 m² hiányzik ugyanezen a házon.",
      "**A nettó alapterületből indulsz.** Az ügyfél a lakás alapterületét mondja be. Abban nincs benne a fal, az eresz, a fedett terasz és a garázs.",
      "**A tetőablakot és a kéményt levonod, a munkát nem adod hozzá.** Egy tetőablak körül kevesebb a cserép, de több a vágás és a bádogozás.",
      "**A kiegészítők egy sorban vannak, darabszám nélkül.** Kúpcserép, szegélycserép, szellőzőcserép, hófogó, hajlatbádog. Ezeket folyóméterből vagy darabból számold, ne százalékból.",
    ] },

    { t: "h2", text: "Ajánlat előtt" },
    { t: "checklist", id: "tetofelulet", title: "Tető számítása tervből", items: [
      "A vetületet ereszéltől ereszélig mértem, nem falsíktól.",
      "A hajlásszög a metszetről van, és megegyezik a műszaki leírással.",
      "Fedett terasz, előtető és garázs teteje benne van, vagy leírtam, hogy nincs.",
      "A cserépszükségletet a gyártó táblázatából vettem, a tényleges hajlásszöghöz.",
      "Gerinc, élgerinc, hajlat, oromszegély és eresz külön sorban, folyóméterben.",
      "Tetőablak, kémény, szellőző és hófogó darabra megvan.",
    ] },
    { t: "p", text: "A többi szakághoz itt a [mennyiségszámítás tervből](/hu/tudastar/mennyisegszamitas-tervbol), a jelölésekhez pedig a [tervolvasás alapjai](/hu/tudastar/tervolvasas-ajanlatadashoz)." },

    { t: "note", title: "Ha nem egy tetőd van, hanem hetente három", text: "Készítettem egy programot, a Tervolvasót: beolvassa a tervcsomagot, és Excelben adja vissza a mennyiségeket, minden szám mellett azzal, hogy melyik lapról jött. Neked az ellenőrzés és az árazás marad. [Így működik](/hu/tervolvaso), vagy [küldj egy tervet, és nézzük meg ingyen](/hu/ingyenes-proba)." },
  ],
  faq: [
    { q: "Hogyan számoljam ki a tetőfelületet alaprajzból?", a: "Mérd meg a tető vetületét ereszéltől ereszélig, és oszd el a hajlásszög koszinuszával. 35 fokos tetőnél ez 1,221-es szorzó: 130,6 m² vetületből 159,4 m² tető lesz." },
    { q: "Mennyivel nagyobb a tető, mint a ház alapterülete?", a: "30 foknál 15,5%-kal, 35-nél 22%-kal, 45-nél 41%-kal nagyobb a saját vetületénél. Ehhez jön az eresz túlnyúlása, mert a vetület is nagyobb a ház falainál." },
    { q: "Más képlet kell kontytetőre?", a: "Nem, ha minden sík hajlásszöge azonos. A felület ugyanannyi, mint egy ugyanakkora vetületű nyeregtetőé. Az élgerinc, a kúpcserép és a vágási hulladék viszont több." },
    { q: "Hány cserép kell 100 m² tetőre?", a: "Típustól és hajlásszögtől függ. A Terrán 2026-os listájában a Coppo, Danubia és Synus 30 fok felett 9,80 db/m², tehát 100 m²-re 980 darab tartalék nélkül, 16–22 foknál pedig 10,42 db/m²." },
  ],
};
