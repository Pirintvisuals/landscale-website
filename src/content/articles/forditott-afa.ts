import type { Article } from "@/content/tudastar";

/**
 * Based on NAV 2026/4. adózási kérdés (Áfa tv. 142. § (1) b)) and practitioner commentary, Dec 2026:
 * reverse charge needs (1) both parties domestic VAT taxpayers, not alanyi mentes; (2) építési-szerelési
 * munka aimed at creating, extending, altering, demolishing or changing the use of real estate;
 * (3) the work / whole investment requires a building permit, tudomásulvételi eljárás or egyszerű
 * bejelentés; the buyer declares (3) in writing in advance; checked separately at every link of a
 * subcontractor chain. Examples in the table are deliberately hedged ("jellemzően"). Never present
 * this as tax advice; keep the könyvelő note.
 */
export const forditottAfa: Article = {
  slug: "forditott-afa-epitoipar",
  title: "Fordított ÁFA az építőiparban: mikor kell, mikor nem, és mi kerül a számlára",
  metaTitle: "Fordított ÁFA építőipar: kell vagy nem? 3 kérdéses teszt",
  description: "Nem minden építési számla fordított ÁFÁ-s. Válaszolj 3 kérdésre, és kiderül, a tiéd az-e. Példák alvállalkozóval és magánszeméllyel, és mi kerüljön a számlára.",
  excerpt: "Három feltétel, és ha egy is hiányzik, normál ÁFA. Mikor fordított az adózás építési munkánál, mit kérj a megrendelőtől, és mi kerül a számlára.",
  keywords: ["fordított áfa építőipar", "fordított adózás építőipar", "fordított áfa feltételei", "építési szerelési munka fordított áfa", "fordított adózás alvállalkozó", "fordított áfa számla"],
  published: "2026-12-10",
  updated: "2026-12-10",
  readMinutes: 8,
  tldr: [
    "Fordított ÁFA-nál a számlán nincs ÁFA: azt a megrendelő vallja be és fizeti meg.",
    "Építési munkánál három feltétel kell együtt: mindkét fél ÁFA-alany, a munka az ingatlan létrehozására, bővítésére, átalakítására vagy bontására irányul, és engedély- vagy bejelentés-köteles.",
    "Magánszemély megrendelőnek soha nem fordított. Alvállalkozói láncban minden szinten külön kell vizsgálni.",
    "Lent egy 3 kérdéses eligazító, példák, és egy nyilatkozatkérő levél a megrendelőnek. A számlázás előtt mindig egyeztess a könyvelőddel.",
  ],
  body: [
    { t: "p", text: "A fordított ÁFA az a téma, ahol a legtöbb kivitelező egyszerűen a könyvelőjére bízza a döntést. Ez jó, de árazáskor és szerződéskötéskor már neked kell tudnod, milyen ÁFÁ-val számolsz." },
    { t: "p", text: "Egy rosszul kiállított számla mindkét félnek gondot okoz: utólag javítani kell, és a megrendelő sem tudja levonni az ÁFÁ-t. Ez a cikk a főszabályt mutatja meg, egyszerűen." },

    { t: "h2", text: "Mi a fordított ÁFA?" },
    { t: "p", text: "Normál esetben te számítod fel az ÁFÁ-t a számlán, és te fizeted be. Fordított adózásnál a számlán nincs felszámított ÁFA: a megrendelő számítja ki, vallja be, és ha jogosult rá, ugyanabban a bevallásban le is vonja." },
    { t: "p", text: "Neked ettől kevesebb pénz megy át a számládon, de a nettó ár ugyanaz. Az ajánlatban ezért mindig a nettó árat és az ÁFA módját is írd le." },

    { t: "h2", text: "A három feltétel" },
    { t: "p", text: "A NAV 2026/4. számú adózási kérdése szerint építési munkánál akkor kell fordított adózást alkalmazni, ha mindhárom feltétel teljesül. Ha egy is hiányzik, normál ÁFÁ-val számlázol." },
    { t: "steps", items: [
      { title: "Mindkét fél belföldi ÁFA-alany", text: "Te és a megrendelőd is belföldön nyilvántartásba vett ÁFA-alany vagytok, és egyikőtök sem alanyi adómentes. Magánszemély megrendelőnél ezért soha nem fordított." },
      { title: "A munka az ingatlan állapotát változtatja meg", text: "Építési-szerelési munka, ami az ingatlan létrehozására, bővítésére, átalakítására, elbontására vagy rendeltetésének megváltoztatására irányul. Ami az ingatlan állapotán nem változtat, az jellemzően nem ide tartozik." },
      { title: "Engedély- vagy bejelentés-köteles", text: "A munka, vagy az egész beruházás, építési engedélyhez, tudomásulvételi eljáráshoz vagy egyszerű bejelentéshez kötött. Ezt a megrendelőnek kell előre, írásban nyilatkoznia." },
    ] },
    { t: "tip", text: "A harmadik feltételt nem te döntöd el, hanem a megrendelő nyilatkozata. Kérd el írásban, mielőtt az első számlát kiállítod." },
    { t: "tool", tool: "afa" },

    { t: "h2", text: "Példák" },
    { t: "table", head: ["Helyzet", "Jellemzően", "Miért"], rows: [
      ["Fürdőszoba-felújítás magánszemélynek", "Normál ÁFA", "A megrendelő nem ÁFA-alany"],
      ["Alvállalkozóként falazol egy építési engedélyes társasházon, a generálkivitelezőnek", "Fordított", "Mindkét fél ÁFA-alany, új épület, engedélyköteles beruházás"],
      ["Egyszerű bejelentéssel épülő családi ház, egy ÁFA-alany fővállalkozónak dolgozol", "Fordított", "Egyszerű bejelentés is feltételnek számít"],
      ["Irodai burkolatcsere egy cégnek, engedély és bejelentés nélkül", "Normál ÁFA", "Nem engedély- vagy bejelentés-köteles"],
      ["Csőtörés javítása egy cég telephelyén", "Normál ÁFA", "Javítás, ami nem változtatja meg az ingatlan állapotát a fenti módon, és nem engedélyköteles"],
    ], caption: "Egyszerűsített példák. Határesetben, és mindig a számlázás előtt, egyeztess a könyvelőddel." },

    { t: "h2", text: "Alvállalkozói lánc" },
    { t: "p", text: "Ha a fővállalkozó fordított ÁFÁ-val számláz a beruházónak, abból nem következik automatikusan, hogy az alvállalkozók is így számláznak neki. A feltételeket a lánc minden szintjén külön kell megvizsgálni." },
    { t: "ul", items: [
      "Ha az alvállalkozó alanyi adómentes, felé nem fordított a számlázás.",
      "Ha a munkád egy engedélyköteles beruházás része, a feltételt az egész beruházásra kell nézni, nem csak a te részedre.",
      "A nyilatkozatot a közvetlen megrendelődtől kérd, ne a beruházótól.",
    ] },

    { t: "h2", text: "Mit kérj a megrendelőtől?" },
    { t: "p", text: "A legegyszerűbb, ha a szerződésbe beleírjátok, vagy egy rövid levélben előre megkéred a nyilatkozatot. Ez a levél segít." },
    { t: "template", title: "Nyilatkozatkérés fordított adózáshoz", text: `Tárgy: [Projekt neve] – nyilatkozat az ÁFA módjához

Tisztelt [Név]!

A [projekt neve, helyszín] munkáinak számlázása előtt kérem, szíveskedjenek írásban nyilatkozni arról, hogy a munka, illetve a beruházás:
- építési engedélyhez, építési hatósági tudomásulvételi eljáráshoz vagy egyszerű bejelentéshez kötött-e,
- és ha igen, kérem az engedély vagy a bejelentés azonosítóját (ha van).

Kérem továbbá a cég adószámát a számlázáshoz.

A nyilatkozat alapján tudjuk eldönteni, hogy a számlát fordított adózással vagy normál ÁFÁ-val állítjuk ki.

Köszönöm,
[Név], [cég]` },

    { t: "h2", text: "Mi kerül a számlára?" },
    { t: "ul", items: [
      "Felszámított ÁFA nélkül, a nettó összeg.",
      "A „fordított adózás” szöveg.",
      "A megrendelő adószáma.",
      "A szokásos adatok: teljesítés dátuma, a munka megnevezése, mennyiség, egységár.",
    ] },
    { t: "p", text: "A számlázóprogramok többségében van külön „fordított adózás” beállítás, ami ezeket automatikusan kezeli. A pontos tartalmi követelményekről a könyvelőd vagy a számlázóprogramod súgója ad biztos választ." },

    { t: "h2", text: "Árazásnál és a szerződésben" },
    { t: "checklist", id: "forditott-afa", title: "ÁFA, mielőtt ajánlatot adsz vagy szerződsz", items: [
      "Az ajánlatban nettó árat adok, és leírom, milyen ÁFA-módot feltételezek.",
      "Tudom, hogy a megrendelő ÁFA-alany-e, és nem alanyi adómentes-e.",
      "Tudom, hogy a munka vagy a beruházás engedély- vagy bejelentés-köteles-e.",
      "A megrendelő nyilatkozatát írásban, előre megkértem.",
      "Alvállalkozóként a saját közvetlen megrendelőm felé vizsgáltam, nem a beruházó felé.",
      "A számlázás előtt egyeztettem a könyvelőmmel.",
    ] },
    { t: "p", text: "Az ajánlat felépítéséről: [Mit tartalmazzon egy kivitelezői árajánlat?](/hu/tudastar/kivitelezoi-arajanlat-tartalma). Az alvállalkozói árkérésben is kérd az ÁFA módját: [Árkérés alvállalkozótól](/hu/tudastar/arkeres-alvallalkozotol-beszallitotol)." },

    { t: "note", title: "Nem adótanácsadás", text: "Ez a cikk a főszabályt mutatja be egyszerűsítve, a NAV 2026/4. számú adózási kérdése alapján. Az adószabályok változnak, és a határesetek bonyolultak. Konkrét számlázás előtt mindig egyeztess a könyvelőddel, a pontos szöveget az ÁFA-törvény 142. §-ában és a [NAV oldalán](https://nav.gov.hu/print/ado/adozasi_kerdes/20264.-adozasi-kerdes---hatosagi-engedelyhez-es-bejelenteshez-kotottsegre-vonatkozo-feltetel-a-belfoldi-forditott-adozas-ala-tartozo-ugyletek-eseteben) találod." },
    { t: "note", title: "A szerződéses feltételek egy helyen", text: "Az Ajánlat-előkészítő a kiírásból és a szerződéstervezetből kigyűjti az árat érintő feltételeket: fizetés, kötbér, jótállás, és hogy mit mond a dokumentáció az ÁFÁ-ról és az engedélyekről, forrással. [Így működik](/hu/kiiras-ellenorzes), vagy [próbáld ki ingyen](/hu/ingyenes-proba)." },
  ],
  faq: [
    { q: "Mikor kell fordított ÁFA-val számlázni az építőiparban?", a: "A NAV álláspontja szerint akkor, ha mindkét fél belföldi ÁFA-alany (és egyik sem alanyi adómentes), a munka az ingatlan létrehozására, bővítésére, átalakítására, bontására vagy rendeltetésének megváltoztatására irányul, és a munka vagy a beruházás építési engedélyhez, tudomásulvételi eljáráshoz vagy egyszerű bejelentéshez kötött." },
    { q: "Magánszemélynek lehet fordított ÁFA-val számlázni?", a: "Nem. A magánszemély nem ÁFA-alany, ezért neki mindig normál ÁFÁ-val kell számlázni." },
    { q: "Ha a fővállalkozó fordított ÁFA-val számláz, az alvállalkozó is?", a: "Nem automatikusan. A feltételeket a lánc minden szintjén külön kell vizsgálni: például ha az alvállalkozó alanyi adómentes, felé nem fordított a számlázás." },
    { q: "Mi kerül a fordított ÁFA-s számlára?", a: "Felszámított ÁFA nélküli nettó összeg, a „fordított adózás” szöveg és a megrendelő adószáma, a szokásos számlaadatok mellett. A pontos követelményeket egyeztesd a könyvelőddel." },
  ],
};
