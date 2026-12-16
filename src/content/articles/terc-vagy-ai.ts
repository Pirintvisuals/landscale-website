import type { Article } from "@/content/tudastar";

/**
 * TERC facts kept to what TERC Kft.'s own pages say (Dec 2026): TERC V.I.P. is a construction
 * cost-estimating program in GOLD/SILVER/BRONZ versions, built on the ÖN normagyűjtemény,
 * updated quarterly. Don't add feature claims about TERC without checking terc.hu.
 */
export const tercVagyAi: Article = {
  slug: "terc-vagy-ai-koltsegvetes",
  title: "TERC vagy AI? Mit csinál a költségvetés-készítő program, és mit nem",
  metaTitle: "TERC vagy AI a költségvetéshez? Mire jó melyik",
  description: "Kiváltja az AI a TERC-et? Nem. Mit csinál a költségvetés-készítő program, mit az AI, és hogyan dolgozik együtt a kettő egy ajánlatnál.",
  excerpt: "A TERC áraz, az AI átnéz. Mire jó a költségvetés-készítő program, mire az AI, és hol fér meg a kettő egy ajánlatban.",
  keywords: ["TERC", "TERC VIP", "TERC program ára", "TERC vagy AI", "költségvetés készítő program", "építőipari költségvetés program", "AI költségvetés"],
  published: "2026-12-08",
  updated: "2026-12-13",
  readMinutes: 4,
  tldr: [
    "A TERC és az AI nem ugyanazt a munkát végzi, ezért nem is versenytársak.",
    "A TERC normákból és egységárakból áraz. Az AI azt nézi át, amit árazol: a kiírást és a terveket.",
    "A hibák nagy része nem az árazásban születik, hanem előtte: rossz mennyiség, elírt mértékegység, kimaradt tétel.",
    "Lent egy táblázat arról, ki mit csinál, és egy munkafolyamat, ahol a kettő együtt dolgozik.",
  ],
  body: [
    { t: "p", text: "Amikor egy kivitelezőnek AI-t említesz, gyakran ez az első válasz: „Mi TERC-cel dolgozunk.”" },
    { t: "p", text: "Jogos. A kérdés csak az, hogy a kettő ugyanarra való-e. Szerintem nem." },

    { t: "note", title: "2026. december: áll a TERC-ETALON", text: "A TERC közleménye szerint az online ETALON-t kibertámadás miatt átmenetileg leállították. Mit tehetsz addig: [Leállt a TERC-ETALON](/hu/tudastar/terc-etalon-leallas)." },

    { t: "h2", text: "Mit csinál a TERC?" },
    { t: "p", text: "A TERC V.I.P. építőipari költségvetés-készítő program. Normagyűjteményre épül: a tételekhez anyag- és munkaidő-normák, egységárak tartoznak, és ebből áll össze az árazott költségvetés." },
    { t: "p", text: "Ebben erős: egységes tételszövegek, normák, árazás, formázott kimenet. A normagyűjteményt rendszeresen frissítik." },
    { t: "tip", text: "A TERC abból dolgozik, amit beleadsz. Ha a mennyiség rossz, az ár is rossz lesz, csak szépen formázva." },

    { t: "h2", text: "Mennyibe kerül a TERC?" },
    { t: "table", head: ["Csomag", "Éves díj (nettó)", "Havonta kb."], rows: [
      ["TERC V.I.P. SILVER365", "175 000 Ft + ÁFA", "14 600 Ft + ÁFA"],
      ["TERC V.I.P. GOLD365", "239 900 Ft + ÁFA", "20 000 Ft + ÁFA"],
    ], caption: "A TERC 2026. január 5-től érvényes árlistája szerint, új éves licencre. A program hardverkulccsal működik, akciók idején olcsóbb lehet. A pontos ajánlatot a TERC-től kérd." },
    { t: "p", text: "Forrás és a frissítési díjak: [TERC V.I.P. árlista](https://www.terc.hu/oldal/terc-vip-arlista)." },
    { t: "p", text: "Egy AI-előfizetés ennek a töredéke, havi kb. 20 dollár ([melyik AI mennyibe kerül](/hu/tudastar/melyik-ai-kivitelezonek)). De ahogy lent látod, nem ugyanarra fizetsz." },

    { t: "h2", text: "Mit csinál az AI?" },
    { t: "p", text: "Az AI nem normákból áraz. Arra jó, hogy elolvassa és összevesse a dokumentumokat, mielőtt te árazni kezdesz." },
    { t: "ul", items: [
      "Végigolvassa a kiírást, a műszaki leírást és a szerződést.",
      "Összeveti a tételjegyzéket a tervvel: darabszám, méret, anyag.",
      "Megtalálja az elírt mértékegységet, a hiányzó adatot, a kimaradt tételt.",
      "Megírja a kérdéslevelet, minden kérdésnél a forrással.",
    ] },
    { t: "p", text: "Egy valódi, 60 tételes kiírásban így 11 hiba és 9 hiányzó adat jött elő. Egyiket sem a normák vagy az egységárak okozták, hanem maga a kiírás." },

    { t: "h2", text: "Ki mit csinál?" },
    { t: "table", head: ["Feladat", "TERC", "AI", "Te"], rows: [
      ["Kiírás elolvasása, ellentmondások keresése", "–", "Igen", "Jóváhagyod"],
      ["Mennyiség kimérése a tervből", "–", "Igen, forrással", "Ellenőrzöd"],
      ["Kérdéslevél megírása", "–", "Igen", "Elküldöd"],
      ["Tételek normái, egységárak", "Igen", "–", "Beállítod"],
      ["Árazott költségvetés", "Igen", "Első vázlat lehet", "Te döntöd el az árat"],
    ] },

    { t: "h2", text: "Egy ajánlat, a kettővel együtt" },
    { t: "steps", items: [
      { title: "Átnézés (AI)", text: "Beolvassa a kiírást és a terveket, és listázza a hibákat, hiányokat és ellentmondásokat, forrással." },
      { title: "Kérdések (te)", text: "Átnézed a listát, és elküldöd a kérdéslevelet. [Kérdéslevél-készítő](/hu/tudastar/kerdeslevel-ajanlatkeresre)" },
      { title: "Javított mennyiségek (te)", text: "A válaszok alapján rögzíted a végleges mennyiségeket." },
      { title: "Árazás (TERC)", text: "A már ellenőrzött mennyiségekkel árazol, a megszokott módon." },
    ] },
    { t: "tip", text: "Az AI nem a TERC helyére lép, hanem elé: azt nézi át, amit a TERC-be beírsz." },

    { t: "h2", text: "Mikor nem éri meg az AI?" },
    { t: "p", text: "Ha a kiírás rövid, egyértelmű, és évek óta ugyanattól a megrendelőtől jön ugyanabban a formában, valószínűleg nincs benne annyi meglepetés, hogy megérje." },
    { t: "p", text: "Ahol megéri: hosszú kiírás, sok terv, új megrendelő, fix ár. Ott egy kimaradt tétel többe kerül, mint az átnézés." },

    { t: "checklist", id: "terc-ai-dontes", title: "Megérné nálad egy AI-átnézés?", items: [
      "A kiírásaink több tucat vagy több száz tételesek.",
      "Gyakran kapunk tervet és tételjegyzéket együtt, és nem mindig egyeznek.",
      "Fix áron adunk ajánlatot.",
      "Volt már, hogy egy kimaradt tétel vagy rossz mennyiség a mi pénzünkbe került.",
      "Az átnézés napokat visz el, mielőtt árazni kezdünk.",
    ] },
    { t: "p", text: "Ha három vagy több igaz, érdemes kipróbálni egy valódi kiíráson." },
    { t: "note", title: "Próbáld ki a TERC mellett", text: "Az Ajánlat-előkészítő nem cseréli le a programodat. Átnézi a kiírást, mielőtt beárazod, és Excelben adja vissza az eredményt, amit tovább tudsz vinni. [Így működik](/hu/kiiras-ellenorzes), vagy [próbáld ki ingyen a saját anyagodon](/hu/ingyenes-proba)." },
  ],
  faq: [
    { q: "Kiváltja az AI a TERC-et?", a: "Nem. A TERC normákból és egységárakból áraz, az AI a kiírást és a terveket nézi át, mielőtt árazol. A kettő egymás mellett dolgozik." },
    { q: "Be lehet tölteni az AI eredményét a TERC-be?", a: "Az Ajánlat-előkészítő Excelben adja vissza az eredményt (tételek, mennyiségek, megjegyzések). Hogy ezt hogyan viszed tovább a saját programodba, az a használt verziótól és munkamódtól függ." },
    { q: "Mire jó a TERC normagyűjtemény?", a: "A tételekhez tartozó anyag- és munkaidő-normákat adja, ebből számolja a program az egységárakat. A pontos tartalomról a TERC Kft. oldala ad tájékoztatást." },
  ],
};
