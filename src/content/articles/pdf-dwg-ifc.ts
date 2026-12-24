import type { Article } from "@/content/tudastar";

/**
 * Own numbers: tervolvaso/DECISIONS.md, 2026-11-28 table (230 lines): 141 lines got a number with DWG, 119 from PDF only.
 * Same house as in tervolvaso-pontossag.ts, also used while developing the program: always say so. IFC: no own test yet.
 * Viewers checked 2026-12-24: autodesk.com/viewers, openifcviewer.com, bimvision.eu.
 * IFC base quantities: help.graphisoft.com AC28 HUN, "Adatkonverzió IFC exportáláshoz".
 */
export const pdfDwgIfc: Article = {
  slug: "pdf-dwg-vagy-ifc",
  title: "PDF, DWG vagy IFC: milyen fájlt kérj a tervezőtől?",
  metaTitle: "PDF, DWG vagy IFC: melyiket kérd a tervezőtől?",
  description: "Mire jó a PDF, a DWG, a DXF és az IFC, ha tervből számolsz mennyiséget? Összehasonlító táblázat, ingyenes megnyitók és kész levél a tervezőnek.",
  excerpt: "Melyik fájlból lehet mérni, melyikkel mi a gond, és mivel nyitod meg ingyen. Kész levéllel, amit elküldhetsz a tervezőnek.",
  keywords: ["PDF vagy DWG", "DWG fájl kivitelező", "IFC fájl megnyitása", "IFC mennyiségkimutatás", "DWG megnyitása ingyen", "tervfájl formátumok", "mennyiségszámítás tervből"],
  published: "2026-12-24",
  updated: "2026-12-24",
  readMinutes: 5,
  tldr: [
    "Mindig kérj PDF-et: ez a kiadott terv, ez alapján beszéltek egymással.",
    "Kérd mellé a DWG-t, ha mennyiséget számolsz. Abból pontosan lehet mérni.",
    "Ha a tervező 3D-ben dolgozik, kérd el az IFC-t is. Abban falak, ajtók és helyiségek vannak, nem csak vonalak.",
    "Ha a fájlok eltérnek egymástól, ne válassz közülük: kérdezd meg a tervezőt.",
  ],
  body: [
    { t: "p", text: "A legtöbb kivitelező egy PDF-et kap, és abból áraz. Sokszor pedig ott van a tervezőnél a DWG vagy a 3D modell is, csak senki nem kérte el." },
    { t: "p", text: "Egy mondatban: kérj PDF-et és DWG-t, és ha van, IFC-t is. Lent leírom, melyik mire jó." },

    { t: "h2", text: "Mi a különbség a PDF, a DWG és az IFC között?" },
    { t: "table", head: ["Fájl", "Mi van benne?", "Mire jó?", "Mire figyelj?"], rows: [
      ["PDF", "A kész tervlap, ahogy kinyomtatnák", "Olvasás, nyomtatás, egyeztetés, árazás", "Méréshez be kell állítani a méretarányt"],
      ["DWG", "A rajz vonalai, valódi méretben", "Pontos hossz- és területmérés", "Nézd meg, melyik változat, és milyen mértékegységben van"],
      ["DXF", "Ugyanolyan rajz, csereformátumban", "Ha a DWG nem nyílik meg a programodban", "Átalakításkor változhat a betűtípus vagy a sraffozás"],
      ["IFC", "A ház 3D modellje: falak, ajtók, helyiségek", "Mennyiségek elemenként, a ház átnézése 3D-ben", "Csak az van benne, amit a tervező bemodellezett"],
      ["Szkennelt PDF vagy fotó", "Egy kép a tervről", "Ha nincs más", "Pontatlanul mérhető, a kis számok nehezen olvashatók"],
    ], caption: "A költségvetést külön kérd, Excelben." },

    { t: "h2", text: "Mikor elég a PDF?" },
    { t: "p", text: "Ha a terven minden fontos méret rajta van, és kézzel számolsz, a PDF elég. Kisebb felújításnál vagy egyetlen szakágnál általában ez a helyzet." },
    { t: "p", text: "Azt nézd meg, hogy rajzprogramból mentették-e. Nagyíts bele erősen: ha a vonalak élesek maradnak, jó PDF-ed van. Ha elmosódnak, akkor az egy kép, és abból nehezebb mérni." },
    { t: "tip", text: "Mielőtt PDF-en mérsz, mérj le egy olyan falat, aminek a hossza rá van írva. Ha nem egyezik, rossz a méretarány." },

    { t: "h2", text: "Mikor kérj DWG-t?" },
    { t: "p", text: "Akkor, ha sok a mérnivaló: falfelület, burkolat, vakolat, homlokzat, térkő. A DWG-ben a fal valódi hosszal szerepel, így nem a papíron kell visszaszámolni." },
    { t: "p", text: "Egy valódi családi házon meg is néztem, mennyit számít. A Tervolvasó 230 tételből csak PDF-ből 119-hez adott mennyiséget, DWG-vel együtt 141-hez. Ez 22 tétellel több." },
    { t: "p", text: "Ez egyetlen ház, és a programot is ezen fejlesztettem, úgyhogy máshol más lehet a különbség. A teljes eredmény a hibákkal együtt itt van: [Mennyire pontos a Tervolvasó?](/hu/tudastar/tervolvaso-pontossag-csaladi-haz)" },

    { t: "h2", text: "Mikor kérj IFC-t?" },
    { t: "p", text: "Ha a tervező 3D-ben, például Archicadben vagy Revitben tervezte a házat. Az IFC-t több program is meg tudja nyitni, nem kell hozzá ugyanaz, amivel a tervező dolgozik." },
    { t: "p", text: "A DWG-ben egy fal két vonal. Az IFC-ben a fal egy elem, aminek lehet hossza, magassága, vastagsága és rétegrendje. Ezért lehet belőle elemenként mennyiséget kinyerni." },
    { t: "p", text: "Egy dolgot kérj külön: az Archicad IFC-mentésénél van egy olyan beállítás, hogy „IFC alapmennyiségek exportálása”. Ha ez be van kapcsolva, a méretek, területek és térfogatok is belekerülnek a fájlba." },
    { t: "note", title: "Az IFC sem tud mindent", text: "Ha a tervező a lábazati szigetelést vagy a párkányt csak a metszeten rajzolta meg, az a modellben nem lesz benne. A modell mennyiségeit is vesd össze a tervlapokkal." },

    { t: "h2", text: "Mivel nyitod meg ingyen?" },
    { t: "ul", items: [
      "PDF: bármelyik PDF-olvasóval vagy böngészővel.",
      "DWG és DXF: a [DWG TrueView](https://www.autodesk.com/viewers) ingyenes, a gépedre kell telepíteni. Ugyanitt van az Autodesk Viewer is, az böngészőben fut, és mérni is lehet vele.",
      "IFC: az [Open IFC Viewer](https://openifcviewer.com/) és a [BIMvision](https://bimvision.eu/) is ingyenes.",
    ] },
    { t: "p", text: "A böngészős megnyitóknál a terv felkerül egy másik cég szerverére. Ha a megrendelő bizalmas kezelést kért, inkább telepített programot használj." },

    { t: "h2", text: "Mi van, ha a PDF és a DWG nem egyezik?" },
    { t: "p", text: "Előfordul: a tervező javított a rajzon, de csak az egyik fájlt küldte újra. Először nézd meg a dátumot és a változat számát mindkettőn." },
    { t: "p", text: "Ha ebből sem derül ki, ne te döntsd el, melyik a jó. Írd meg a tervezőnek, melyik lapon mi az eltérés, és írásban kérj választ. Ehhez van kész minta: [Kérdéslevél a tervezőnek](/hu/tudastar/kerdeslevel-ajanlatkeresre)" },

    { t: "h2", text: "Mit írj a tervezőnek?" },
    { t: "p", text: "Van, aki nem szívesen adja ki a DWG-t, mert abba bele lehet rajzolni. Segít, ha leírod, mire kell, és hogy a PDF marad az irányadó. Ha a megrendelővel vagy kapcsolatban, rajta keresztül kérd." },
    { t: "template", title: "Tervfájlok kérése", text: `Tárgy: [Projekt neve] – tervek DWG-ben és IFC-ben

Tisztelt [Név]!

A [projekt neve] ajánlatán dolgozunk. A PDF terveket megkaptuk, köszönjük.

A mennyiségek számításához szeretnénk elkérni:
1. az alaprajzokat, metszeteket és homlokzatokat DWG-ben
2. az IFC modellt, ha készült (ha lehet, az alapmennyiségekkel együtt mentve)
3. a költségvetést Excelben, ha van

A fájlokat csak az ajánlathoz használjuk, nem módosítjuk, és nem adjuk tovább. Eltérés esetén a kiadott PDF-et tekintjük irányadónak, és jelezzük Önnek.

Az ajánlatot [dátum]-ig kell leadnunk, ezért [dátum]-ig lenne jó megkapni.

Köszönettel,
[Név], [cég], [telefon]` },

    { t: "h2", text: "Mielőtt mérni kezdesz" },
    { t: "checklist", id: "pdf-dwg-ifc", title: "Tervfájlok ellenőrzése", items: [
      "Megvan a PDF minden lapról, amit árazok.",
      "Elkértem a DWG-t, és megkérdeztem, van-e IFC.",
      "A fájlokon ugyanaz a dátum és a változat száma.",
      "Lemértem egy ismert méretet, és egyezik a tervre írt számmal.",
      "A DWG-ben megnéztem, hogy milliméterben, centiméterben vagy méterben van.",
      "Az eltéréseket leírtam, és elküldtem a tervezőnek.",
    ] },

    { t: "note", title: "Ha nem akarod te mérni", text: "A Tervolvasóba PDF-et, DWG-t, DXF-et, IFC-t és Excelt is feltölthetsz, akár egyben, zipben. Kiszámolja a mennyiségeket, és mindegyik mellé odaírja, honnan jött. Amit nem tud kiszámolni, azt üresen hagyja. [Nézd meg, hogyan működik](/hu/tervolvaso), vagy [küldj egy tervet ingyen próbára](/hu/ingyenes-proba)." },
  ],
  faq: [
    { q: "PDF-ből is lehet mennyiséget számolni?", a: "Igen, ha a PDF-et rajzprogramból mentették, és jól van beállítva a méretarány. Mérés előtt ellenőrizd egy olyan méreten, ami rá van írva a tervre. Szkennelt PDF-ből csak pontatlanabbul lehet." },
    { q: "Mi a különbség a DWG és az IFC között?", a: "A DWG általában vonalakból álló rajz valódi méretben. Az IFC az épület 3D modellje, amiben a falak, ajtók és helyiségek külön elemek, saját adatokkal. Mérni mindkettőből lehet, elemenkénti mennyiséget az IFC-ből könnyebb kinyerni." },
    { q: "Mivel lehet ingyen megnyitni a DWG fájlt?", a: "Az Autodesk ingyenes DWG TrueView programjával a gépeden, vagy a böngészőben futó Autodesk Viewerrel. Az utóbbinál a fájl felkerül az Autodesk szerverére." },
    { q: "Mivel lehet ingyen megnyitni az IFC fájlt?", a: "Például az Open IFC Viewerrel vagy a BIMvisionnel. Mindkettő ingyenes, és körbe lehet nézni bennük a 3D modellt." },
    { q: "Köteles a tervező kiadni a DWG-t?", a: "Ez attól függ, mi áll a tervezési szerződésben. Kivitelezőként általában nem te kötötted ezt a szerződést, ezért a megrendelőn keresztül érdemes kérni, és leírni, mire kell a fájl." },
  ],
};
