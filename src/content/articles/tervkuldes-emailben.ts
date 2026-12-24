import type { Article } from "@/content/tudastar";

/**
 * Size limits checked Dec 2026: Gmail 25 MB per message (total of attachments), above that it offers a
 * Drive link; Outlook.com / Microsoft accounts around 20–25 MB depending on account. WeTransfer free-plan
 * limits change often and could not be verified, so no number is given for it on purpose.
 */
export const tervkuldes: Article = {
  slug: "tervlapok-kuldese-emailben",
  title: "Tervlapok küldése e-mailben: méretkorlát, link, fájlnevek, kísérőlevél",
  metaTitle: "Tervlapok és tervcsomag küldése e-mailben, nagy fájlokkal",
  description: "Hogyan küldj el egy tervcsomagot e-mailben, ha túl nagy? Méretkorlátok, Drive és OneDrive link, mappaszerkezet, fájlnevek és egy másolható kísérőlevél.",
  excerpt: "Visszapattant e-mail, „melyik a legutolsó terv?”, nem nyíló link. Hogyan küldj el egy tervcsomagot úgy, hogy elsőre megérkezzen, és a címzett eligazodjon benne.",
  keywords: ["tervlapok küldése", "nagy fájl küldése e-mailben", "tervcsomag küldése", "pdf terv küldése e-mailben", "csatolmány méretkorlát", "fájlnév szabály tervek"],
  published: "2026-12-10",
  updated: "2026-12-10",
  readMinutes: 7,
  tldr: [
    "Egy e-mailbe általában 20–25 MB fér, és ez az összes csatolmányra együtt vonatkozik. Egy tervcsomag ennél szinte mindig nagyobb.",
    "Nagy csomagot linkkel küldj (Google Drive, OneDrive, Dropbox), egy mappában, amit a címzett meg tud nyitni.",
    "A fájlnév döntse el, melyik a legfrissebb terv: dátum, projekt, szakág, lapszám, változat.",
    "Lent egy fájlnév-készítő, egy mappaszerkezet, egy másolható kísérőlevél és egy lista küldés előttre.",
  ],
  body: [
    { t: "p", text: "Egy tervcsomag elküldése egyszerűnek tűnik, mégis itt vész el sok nap: a levél visszapattan, a link nem nyílik meg, a címzett nem tudja, melyik a legutolsó változat, vagy egy tervlap egyszerűen kimarad." },
    { t: "p", text: "Ez akkor is számít, ha te kapod a terveket, és akkor is, ha te küldöd tovább alvállalkozónak, beszállítónak vagy a tervezőnek. A cikk mindkét irányra jó." },

    { t: "h2", text: "Mekkora fájl fér egy e-mailbe?" },
    { t: "table", head: ["Levelező", "Kb. korlát", "Mi történik fölötte"], rows: [
      ["Gmail", "25 MB / levél", "Felajánlja, hogy Google Drive linkként küldi"],
      ["Outlook, Microsoft-fiók", "20–25 MB / levél, fióktól függően", "Felajánlhatja a OneDrive-megosztást"],
      ["Céges levelezőszerverek", "Gyakran kevesebb, például 10 MB", "A levél visszapattan, vagy a címzett meg sem kapja"],
    ], caption: "A korlát az összes csatolmányra együtt vonatkozik, és a küldés közben a fájlok kicsit meg is nőnek. A fogadó fél korlátja is számít, nem csak a tiéd." },
    { t: "tip", text: "Ha egy csomag 10 MB fölött van, ne csatold, hanem linkkel küldd. Így biztosan megérkezik, és a címzett postafiókját sem tölti meg." },

    { t: "h2", text: "Csatolmány, link vagy ZIP?" },
    { t: "table", head: ["Módszer", "Mikor jó", "Mire figyelj"], rows: [
      ["Csatolmány", "1–3 tervlap, kis PDF-ek", "A méret. Ha a címzett továbbítja, a korlát nála is számít."],
      ["Megosztott mappa (Google Drive, OneDrive, Dropbox)", "Teljes tervcsomag, ami még változhat", "A jogosultság: tudja-e a címzett megnyitni regisztráció nélkül."],
      ["Fájlküldő szolgáltatás (pl. WeTransfer)", "Egyszeri, nagy csomag", "A link lejár. Az ingyenes verzió méret- és darabkorlátos, nézd meg az aktuálisat."],
      ["ZIP-be csomagolva", "Sok kis fájl egyben", "A PDF-ek alig lesznek kisebbek tőle. Telefonon kényelmetlen kibontani."],
    ] },
    { t: "p", text: "A legjobb általában a megosztott mappa. Ha a terv módosul, csak kicseréled benne a fájlt, és a link ugyanaz marad. A címzettnek nem kell a levelezésében keresgélnie, melyik levélben jött a legutolsó változat." },

    { t: "h2", text: "Ki láthatja a linket?" },
    { t: "p", text: "A megosztásnak két alapbeállítása van, és a különbség fontos." },
    { t: "ul", items: [
      "„Bárki, akinél a link van”: kényelmes, a címzett azonnal megnyitja. Viszont ha a levelet továbbítják, a link is továbbmegy.",
      "„Csak a megnevezett személyek”: biztonságosabb, de a címzettnek be kell jelentkeznie, és sokszor ott akad el.",
    ] },
    { t: "p", text: "Tervekhez és kiírásokhoz a link alapú megosztás általában rendben van. Szerződést, árazott költségvetést, személyes adatot inkább névre szóló megosztással küldj, vagy jelszóval védett fájlban." },
    { t: "tip", text: "Küldés előtt nyisd meg a linket egy privát böngészőablakban. Ha ott megnyílik, a címzettnél is meg fog." },

    { t: "h2", text: "Mappaszerkezet, amiben eligazodni" },
    { t: "p", text: "Egy tervcsomag 20–60 fájl is lehet. Ha mind egy mappában van, a címzett percekig keresgél. Szakágak szerinti almappákkal fél perc." },
    { t: "template", title: "Mappaszerkezet", text: `Kovacs-haz_tervcsomag_2026-12-10
  00_Olvass-el.txt          (mi van a csomagban, melyik a legfrissebb, kit kérdezz)
  01_Epitesz
  02_Tartoszerkezet
  03_Gepesz
  04_Villamos
  05_Koltsegvetes-kiiras     (árazatlan költségvetés, Excelben is, ha van)
  06_Muszaki-leiras
  07_Szerzodes-feltetelek
  99_Regi-valtozatok         (amit már felülírt egy újabb terv)` },
    { t: "p", text: "A régi változatokat ne töröld, de tedd külön mappába. Ha később vita van arról, melyik tervre adtál árat, a régi is kelleni fog." },

    { t: "h2", text: "Fájlnév, ami eldönti, melyik a legfrissebb" },
    { t: "p", text: "A „terv_vegleges_UJ_javitott2.pdf” a leggyakoribb fájlnév egy tervcsomagban. A gond vele: senki nem tudja, mi végleges benne, és mi új." },
    { t: "p", text: "Egy jó fájlnévben benne van a dátum, a projekt, a szakág, a lapszám, hogy mi van rajta, és a változat. A dátum elöl, így a fájlok maguktól időrendbe állnak." },
    { t: "tool", tool: "fajlnev" },

    { t: "h2", text: "PDF, DWG vagy szkennelt kép?" },
    { t: "table", head: ["Formátum", "Mire jó", "Mire figyelj"], rows: [
      ["Vektoros PDF (a tervezőprogramból mentve)", "Olvasásra, árazásra, nyomtatásra", "Ez a legjobb. A szöveg kereshető, a méretek élesek."],
      ["DWG (AutoCAD és hasonlók)", "Ha szerkeszteni vagy mérni kell", "Kell hozzá program. Ne küldd olyannak, akinek csak olvasnia kell."],
      ["Szkennelt PDF, fotó", "Ha nincs más", "Nem kereshető, a kis számok elmosódhatnak. Kérj vektoros PDF-et, ha lehet."],
      ["Excel (költségvetés)", "Árazáshoz", "Mindig kérd el Excelben is, ne csak PDF-ben. Abba lehet beárazni."],
    ] },
    { t: "tip", text: "Ha te kapod a terveket: kérd el vektoros PDF-ben, a költségvetést pedig Excelben. Ez egy mondat a válaszlevélben, és órákat spórol az árazásnál." },
    { t: "p", text: "Ha mennyiséget is számolsz a tervből, a DWG és az IFC is sokat segít. Hogy melyik mire jó, itt van részletesen: [PDF, DWG vagy IFC](/hu/tudastar/pdf-dwg-vagy-ifc)" },

    { t: "h2", text: "Kísérőlevél, amit másolhatsz" },
    { t: "p", text: "A link mellé mindig írj pár sort: mi van a csomagban, melyik a legfrissebb, és meddig kérsz választ. Így a címzettnek nem kell visszakérdeznie." },
    { t: "template", title: "Kísérőlevél tervcsomaghoz", text: `Tárgy: [Projekt neve] – tervcsomag ajánlatadáshoz ([dátum])

Szia [Név]! / Tisztelt [Név]!

Küldöm a [projekt neve] tervcsomagját:
[link a mappához]

A mappában:
- építész tervek ([X] lap), legfrissebb változat: [dátum vagy R2]
- tartószerkezeti, gépész és villamos tervek
- árazatlan költségvetés Excelben
- műszaki leírás és szerződéses feltételek

Az ajánlatot [dátum]-ig kérném. Ha valami hiányzik, vagy nem nyílik meg a link, írj nyugodtan, és pótolom.

Üdv,
[Név], [cég], [telefon]` },
    { t: "template", title: "Ha te kéred a hiányzó tervlapot", text: `Tárgy: [Projekt neve] – hiányzó tervlapok

Szia [Név]!

Köszönöm a tervcsomagot. Az árazáshoz az alábbiak hiányoznak:
1. [A-05 metszet] (a műszaki leírás 3.2 pontja hivatkozik rá)
2. [Gépész alaprajz, földszint]
3. [Az árazatlan költségvetés Excelben (most csak PDF-ben van meg)]

Ha ezek [dátum]-ig megvannak, tartani tudom az ajánlati határidőt.

Köszönöm,
[Név]` },

    { t: "h2", text: "Küldés előtt" },
    { t: "checklist", id: "tervkuldes", title: "Tervcsomag, küldés előtt", items: [
      "Minden tervlap benne van, amire a műszaki leírás vagy a költségvetés hivatkozik.",
      "A régi változatok külön mappában vannak, nem keverednek az újakkal.",
      "A fájlnevekből látszik a dátum, a szakág, a lapszám és a változat.",
      "A költségvetés Excelben is benne van, nem csak PDF-ben.",
      "A linket megnyitottam egy privát böngészőablakban, és működik.",
      "Szerződést, árazott anyagot, személyes adatot nem nyilvános linken küldök.",
      "A kísérőlevélben benne van, mi van a csomagban, melyik a legfrissebb, és meddig kérek választ.",
    ] },

    { t: "note", title: "Küldd el nekem is, ingyen átnézem", text: "Ha van egy kiírásod vagy tervcsomagod, ugyanígy, egy linkkel el tudod küldeni. Az Ajánlat-előkészítő és a Tervolvasó végigolvassa, és visszaküldi a hibákat, a hiányzó adatokat és a kimért mennyiségeket, mindegyiket forrással. Bizalmasan kezelem. [Így működik](/hu/kiiras-ellenorzes), vagy [küldd el ingyen próbára](/hu/ingyenes-proba)." },
  ],
  faq: [
    { q: "Mekkora fájlt lehet e-mailben elküldeni?", a: "Gmailben kb. 25 MB-ot, Outlookban fióktól függően 20–25 MB körül, az összes csatolmányra együtt. A fogadó céges szerver ennél kevesebbet is engedhet, ezért 10 MB fölött érdemesebb linkkel küldeni." },
    { q: "Hogyan küldjek el egy nagy tervcsomagot?", a: "Tedd egy megosztott mappába (Google Drive, OneDrive, Dropbox), állítsd be, hogy a címzett meg tudja nyitni, és küldd el a linket egy rövid kísérőlevéllel. Küldés előtt nyisd meg a linket egy privát böngészőablakban." },
    { q: "Hogyan nevezzem el a tervfájlokat?", a: "Dátum, projekt, szakág, lapszám, tartalom, változat, ékezet és szóköz nélkül. Például: 2026-12-10_Kovacs-haz_E_A-02_Foldszinti-alaprajz_R2.pdf. A dátum elöl, így a fájlok időrendbe állnak." },
  ],
};
