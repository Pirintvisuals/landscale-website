import type { Article } from "@/content/tudastar";

export const arkeres: Article = {
  slug: "arkeres-alvallalkozotol-beszallitotol",
  title: "Árkérés alvállalkozótól és beszállítótól: így kapsz összehasonlítható ajánlatokat",
  metaTitle: "Árkérés alvállalkozótól: minta levél és összehasonlítás",
  description: "Hogyan kérj árat alvállalkozótól vagy beszállítótól, hogy az ajánlatok összehasonlíthatók legyenek és időben megjöjjenek? Minta levél, összehasonlító tábla, buktatók.",
  excerpt: "Három ajánlat, háromféle tartalom, és egyik sem hasonlítható a másikhoz. Mit írj az árkérésbe, hogyan vesd össze a válaszokat, és mire figyelj a legolcsóbbnál.",
  keywords: ["árkérés alvállalkozótól", "ajánlatkérés minta", "árajánlat kérés levél", "alvállalkozói ajánlat összehasonlítása", "beszállítói árajánlat kérés"],
  published: "2026-12-10",
  updated: "2027-01-01",
  readMinutes: 8,
  tldr: [
    "Az ajánlatok azért nem hasonlíthatók össze, mert mindenki mást árazott be. Ezt az árkérés dönti el, nem az ajánlat.",
    "Adj meg mindent, amire árat kérsz: tervek, mennyiségek, mi része és mi nem, határidők, fizetés, és a formátum, amiben a választ kéred.",
    "A saját megrendelőd feltételei (kötbér, fizetési határidő, jótállás) az alvállalkozó árába is kerüljenek bele. Különben a különbséget te viseled.",
    "Lent egy másolható árkérő levél, egy összehasonlító tábla és egy lista, mit nézz meg a legolcsóbb ajánlatnál.",
  ],
  body: [
    { t: "p", text: "Egy kiírás beárazásakor a legtöbb fővállalkozó nem mindent saját kézzel áraz: a gépészetre, a villanyra, a nyílászárókra vagy egy speciális szakmunkára árat kér. Ezen múlik a saját ajánlata." },
    { t: "p", text: "A gond nem az, hogy drága az alvállalkozó. Hanem az, hogy az ajánlatok mást tartalmaznak, későn jönnek, vagy kiderül, hogy valami kimaradt belőlük, és akkor már a te árad áll a kiírásban." },

    { t: "h2", text: "Miért nem lehet összehasonlítani az ajánlatokat?" },
    { t: "table", head: ["Amit kapsz", "Ami mögötte van"], rows: [
      ["Egyik ajánlat 20%-kal olcsóbb", "Kihagyott valamit: szállítást, bontást, egy szintet, a próbaüzemet"],
      ["Az egyik tételes, a másik egy összeg", "Nem látod, mit árazott be, így nem tudod összevetni"],
      ["Más mennyiségekre adtak árat", "Mindenki a saját mérésére árazott, mert nem adtál meg mennyiséget"],
      ["Az egyik nettó, a másik bruttó", "Fordított ÁFA vagy normál, nem derül ki első ránézésre"],
      ["Az egyik 30 napig érvényes, a másik 8-ig", "Mire a te ajánlatod nyer, az alvállalkozóé lejárt"],
    ] },
    { t: "tip", text: "Ha három ajánlat háromféle, az nem az alvállalkozók hibája. Az árkérés hagyott nekik szabad kezet." },

    { t: "h2", text: "Mi kerüljön az árkérésbe?" },
    { t: "steps", items: [
      { title: "A munka tárgya és helyszíne", text: "Egy-két mondat: mit, hol, mekkora munka. Ha van, hivatkozz a projekt nevére és a kiírásra." },
      { title: "A dokumentumok", text: "Link a szakág tervlapjaihoz, a műszaki leíráshoz és a rá vonatkozó költségvetési tételekhez. Ne az egész csomagot küldd, csak azt, ami az ő munkájához kell. [Hogyan küldd el](/hu/tudastar/tervlapok-kuldese-emailben)" },
      { title: "A mennyiségek", text: "A kiírás tételei és mennyiségei, Excelben, üres ároszlopokkal. Így mindenki ugyanarra áraz, és soronként össze tudod vetni." },
      { title: "Mi része és mi nem", text: "Szállítás, beépítés, bontás, sitt, állvány, próbaüzem, dokumentáció, engedélyek. Írd le, mit kérsz bele, és mit adsz te." },
      { title: "Határidők", text: "Meddig kéred az ajánlatot, és mikor lenne a munka. Hagyj magadnak időt összevetni, mielőtt a saját ajánlatodat beadod." },
      { title: "A feltételek, amik rád is vonatkoznak", text: "Kötbér, fizetési határidő, jótállás, biztosítékok. Ha a megrendelőd 60 napra fizet, és szigorú kötbért köt ki, az alvállalkozó árában is legyen benne." },
      { title: "A válasz formája", text: "Tételesen, a megküldött Excelben, nettó áron, az ÁFA módját feltüntetve, érvényességi idővel. Ha nem kéred, nem kapod." },
    ] },

    { t: "h2", text: "Árkérő levél, amit másolhatsz" },
    { t: "template", title: "Árkérés alvállalkozónak", text: `Tárgy: Árkérés – [projekt neve], [szakág, pl. épületgépészet] – határidő: [dátum]

Szia [Név]!

Ajánlatot adunk a [projekt neve, helyszín] kivitelezésére, és ehhez kérnék árat a [szakág] munkákra.

Dokumentumok: [link a mappához]
- [gépész tervek (G-01 – G-06)]
- [műszaki leírás, 4. fejezet]
- [a szakág költségvetési tételei Excelben, üres ároszlopokkal]

Kérem, az árat:
- tételesen, a mellékelt Excelben, anyag és díj külön oszlopban,
- nettó áron, az ÁFA módjának feltüntetésével,
- legalább [60] napos érvényességgel adja meg.

Az árban legyen benne: [szállítás, beépítés, próbaüzem, megvalósulási dokumentáció].
Nem kell benne lennie: [a bontásnak és a sitt elszállításának, ezt mi végezzük].

Feltételek, amelyek a fő szerződésből rá is vonatkoznak:
- teljesítés: [várhatóan 2027. március–április]
- fizetés: [a teljesítésigazolástól számított 30 nap]
- késedelmi kötbér: [napi 0,5%, legfeljebb 10%]
- jótállás: [36 hónap]

Az ajánlatot [dátum]-ig kérném. Ha valami nem egyértelmű vagy hiányzik, kérdezz bátran, a kérdéseket összegyűjtve továbbítom a megrendelőnek.

Köszönöm,
[Név], [cég], [telefon]` },
    { t: "tip", text: "Ha az alvállalkozó kérdez, és a válasz a megrendelőtől jön, küldd tovább mindenkinek, akitől árat kértél. Így mindenki ugyanarra áraz." },

    { t: "h2", text: "Az ajánlatok összevetése" },
    { t: "p", text: "Ha mindenki ugyanabban az Excelben árazott, az összevetés egy oszlop egymás mellé másolása. Ha nem, először alakítsd át őket egy közös formára. Ez a tábla segít." },
    { t: "table", head: ["Szempont", "A ajánlat", "B ajánlat", "C ajánlat"], rows: [
      ["Nettó összeg", "…", "…", "…"],
      ["Minden tétel be van árazva?", "Igen / nem: melyik hiányzik", "", ""],
      ["Ugyanazokra a mennyiségekre?", "", "", ""],
      ["Benne van: szállítás, beépítés, próbaüzem…", "", "", ""],
      ["Kizárások (ami nincs benne)", "", "", ""],
      ["ÁFA módja", "Normál / fordított", "", ""],
      ["Érvényesség", "", "", ""],
      ["Fizetési feltétel", "", "", ""],
      ["Vállalja a kötbért és a jótállást?", "", "", ""],
      ["Összehasonlítható összeg (a hiányokkal korrigálva)", "", "", ""],
    ], caption: "Az utolsó sor a lényeg: ha egy ajánlatból kimaradt a szállítás, tedd hozzá a becsült árát, és úgy hasonlítsd össze." },

    { t: "p", text: "Ha fordítva van, és az ügyfeled hasonlít téged máshoz, ehhez adj neki [összehasonlító táblázatot](/hu/tudastar/ket-ajanlat-ugyanarra-a-hazra)." },

    { t: "h2", text: "A legolcsóbb ajánlatnál" },
    { t: "checklist", id: "arkeres-legolcsobb", title: "Mielőtt a legolcsóbbat beárazod", items: [
      "Minden tétel be van árazva, nincs üres vagy „nem releváns” sor.",
      "Ugyanazokra a mennyiségekre adott árat, mint a többiek.",
      "Benne van minden, amit az árkérésben kértem (szállítás, beépítés, próbaüzem).",
      "A kizárásai között nincs olyan, amit nekem kellene megoldanom.",
      "Az érvényessége kitart addig, amíg a saját ajánlatom elbírálása tart.",
      "Vállalja a fő szerződés kötbérét, fizetési határidejét és jótállását.",
      "Ha sokkal olcsóbb a többinél, megkérdeztem, miből jön ki. A válasz megnyugtató.",
    ] },
    { t: "p", text: "Az alvállalkozó ára a te ajánlatodban a te árad lesz. Ha kimaradt belőle valami, a megrendelő felé te felelsz érte, és a különbözetet te fizeted. Erről bővebben: [Pótmunka vagy többletmunka?](/hu/tudastar/potmunka-vs-tobbletmunka)" },

    { t: "h2", text: "Mennyi idő kell az alvállalkozónak?" },
    { t: "p", text: "Ha a kiírásra két hét van, és te az utolsó héten kérsz árat, az alvállalkozó vagy kapkodva áraz, vagy nem is válaszol. Kérj árat minél hamarabb, akkor is, ha még nem nézted át a teljes kiírást: a mennyiségeket később is pontosíthatod." },
    { t: "tip", text: "Az árkérés kiküldése legyen az első napi teendők között, a kiírás letöltése után. Ez a leghosszabb átfutású lépés az ajánlatadásban." },

    { t: "note", title: "Szakágakra bontva, forrással", text: "Az Ajánlat-előkészítő a kiírást szakágakra bontja, és minden szakághoz kigyűjti a tételeket, a mennyiségeket és a vonatkozó tervlapokat. Ebből az árkérés Excelje percek alatt összeáll, és már az átnézett, javított mennyiségekkel megy ki. [Így működik](/hu/kiiras-ellenorzes), vagy [próbáld ki ingyen a saját anyagodon](/hu/ingyenes-proba)." },
  ],
  faq: [
    { q: "Mit írjak egy árajánlat-kérésbe?", a: "A munka tárgyát és helyszínét, a dokumentumokat (tervek, műszaki leírás, tételek Excelben), mi része és mi nem az árnak, a határidőket, a rá vonatkozó szerződéses feltételeket, és hogy milyen formában kéred az ajánlatot." },
    { q: "Hogyan hasonlítsam össze az alvállalkozói ajánlatokat?", a: "Legjobb, ha mindenki ugyanabban az Excelben áraz. Ha nem, vesd össze tételenként: minden tétel be van-e árazva, ugyanazokra a mennyiségekre-e, mi a kizárás, az ÁFA módja, az érvényesség és a fizetés. A hiányzó részeket becsüld meg, és úgy hasonlítsd össze az összegeket." },
    { q: "Mi van, ha az alvállalkozó ára alacsonyabb, mert kihagyott valamit?", a: "A megrendelő felé a fővállalkozó felel, így a kimaradt részt neked kell kifizetned. Ezért kérdezz rá, ha egy ajánlat jelentősen olcsóbb, és a kizárásait vesd össze a saját árkérésed tartalmával." },
  ],
};
