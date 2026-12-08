import type { Article } from "@/content/tudastar";

export const aiMegbizhatosag: Article = {
  slug: "ai-megbizhatosag-koltsegvetes-ellenorzes",
  title: "Mennyire lehet megbízni az AI-ban a költségvetés ellenőrzésénél?",
  metaTitle: "AI a költségvetés ellenőrzésében: mennyire megbízható?",
  description: "Hol téved az AI egy kiírás vagy költségvetés átnézésénél, hol erős, és hogyan ellenőrizd gyorsan az eredményét. Őszinte válasz kivitelezőknek.",
  excerpt: "„Ha mindent ellenőrizni kell, nem nyertem semmit.” Hol téved az AI, hol erős, és miért gyors az ellenőrzés, ha minden találat mellett ott a forrás.",
  keywords: ["AI költségvetés ellenőrzés", "mesterséges intelligencia építőipar", "AI megbízhatóság", "AI kiírás ellenőrzés", "AI hibázik"],
  published: "2026-12-08",
  updated: "2026-12-08",
  readMinutes: 5,
  tldr: [
    "Az AI téved. Aki mást mond, az eladni akar valamit.",
    "A jó kérdés nem az, hogy hibázik-e, hanem az, hogy gyorsan észreveszed-e, ha igen.",
    "Ha minden találat mellett ott a forrás (dokumentum, oldal, sor), az ellenőrzés percekig tart, nem napokig.",
    "Lent egy táblázat arról, hol erős és hol gyenge, és egy lista, hogyan ellenőrizd.",
  ],
  body: [
    { t: "p", text: "Az egyik legjobb kifogás, amit kivitelezőtől hallottam: egy nagy generálkivitelezésnél több ezer tétel van, az AI ennek a felét sem érti meg, és az ellenőrzés ugyanannyi munka, mintha kézzel csinálnám." },
    { t: "p", text: "Ebben sok igazság van. Érdemes végiggondolni, mikor igaz, és mikor nem." },

    { t: "h2", text: "Hol téved az AI?" },
    { t: "table", head: ["Gyenge pont", "Mi történik", "Mit tegyél"], rows: [
      ["Kitalált adat", "Magabiztosan ír egy számot, ami nincs a dokumentumban", "Csak olyan eredményt fogadj el, aminek látod a forrását"],
      ["Szkennelt, rossz minőségű PDF", "Nem tudja rendesen kiolvasni a szöveget, kihagy oldalakat", "Kérj kereshető PDF-et vagy Excelt, ha lehet"],
      ["Kézzel írt, firkált tervek", "Félreolvassa a méreteket", "Ezeket a tételeket nézd meg külön"],
      ["Szakmai mérlegelés", "Nem tudja, mi szokás nálatok, mi fér bele", "Ez a te dolgod marad"],
      ["Hatalmas, többszakmás projekt", "Minél több a dokumentum, annál több az ellenőrizni való", "Szakaszonként vagy szakmánként futtasd"],
    ] },

    { t: "h2", text: "Hol erős?" },
    { t: "ul", items: [
      "Fáradhatatlanul végigolvas több száz bekezdést. Egy valódi, 60 tételes kiírásnál 497-et.",
      "Összeveti, ami két külön dokumentumban van: terv és tételjegyzék, tételjegyzék és műszaki leírás.",
      "Az unalmas hibákat is megtalálja: elírt mértékegységet, hiányzó mellékletet, kétszer szereplő tételt.",
      "Mindig ugyanúgy dolgozik, péntek délután is.",
    ] },
    { t: "tip", text: "Az ember a szakmai döntésben jobb, az AI a végigolvasásban. A kettő együtt jobb, mint bármelyik külön." },

    { t: "h2", text: "Miért nem ugyanannyi az ellenőrzés?" },
    { t: "p", text: "Ha az AI csak annyit mond, hogy „a 23. tétel hibás”, akkor tényleg mindent újra kell nézned. Az valóban nem nyereség." },
    { t: "p", text: "Ha viszont azt mondja, hogy a 23. tételben 600 cm szerepel, a műszaki leírás 3.2 pontja szerint a megengedett sáv 550–700 mm, akkor egy pillantás, és tudod, igaza van-e." },
    { t: "steps", items: [
      { title: "Kézzel", text: "Minden tételt végigolvasol, és fejben tartod, mit írt a másik dokumentum. Ez több száz bekezdésnél napokig tart." },
      { title: "AI-jal, forrás nélkül", text: "Kapsz egy listát, de nem tudod, honnan jött. Mindent újra kell nézned. Nincs nyereség." },
      { title: "AI-jal, forrással", text: "Csak a megjelölt tételeket nézed meg, a hivatkozott helyen. Ami jó, elfogadod, ami nem, kihúzod." },
    ] },

    { t: "h2", text: "Így ellenőrizd az eredményt" },
    { t: "checklist", id: "ai-eredmeny-ellenorzes", title: "Mielőtt elfogadod, amit az AI talált", items: [
      "Minden találat mellett ott van a forrás: dokumentum, oldal, tételszám.",
      "Szúrópróbaszerűen megnéztem 3–5 találatot az eredeti dokumentumban.",
      "A számokat (mennyiség, méret, ár) mindig az eredetiből vettem át, nem az AI szövegéből.",
      "Megnéztem, minden oldalt be tudott-e olvasni (szkennelt PDF-nél ez nem biztos).",
      "Amit nem talált meg, azért nem vagyok nyugodtabb: a felelősség az enyém marad.",
    ] },

    { t: "h2", text: "Kinek nem éri meg?" },
    { t: "p", text: "Ha egyszakmás, rövid ajánlatokat adsz, vagy a kiírásaid mindig ugyanolyanok, valószínűleg nem éri meg." },
    { t: "p", text: "Akkor éri meg, ha a kiírások hosszúak, sok a terv, és fix áron adsz ajánlatot. Ott egyetlen kimaradt tétel többe kerül, mint az egész átnézés." },
    { t: "p", text: "Ha a saját programod mellé gondolkodsz: [TERC vagy AI?](/hu/tudastar/terc-vagy-ai-koltsegvetes)" },
    { t: "note", title: "Döntsd el a saját kiírásodon", text: "Ne nekem higgy, hanem a saját anyagodnak. Küldj egy már leárazott kiírást, lefuttatom, és összevetjük azzal, amit ti találtatok benne. Bizalmasan, kötelezettség nélkül. [Ingyenes próba](/hu/ingyenes-proba)" },
  ],
  faq: [
    { q: "Téved az AI a költségvetés ellenőrzésénél?", a: "Igen, tévedhet: kitalálhat adatot, rosszul olvashat szkennelt PDF-et, és nem ismeri a szakmai szokásokat. Ezért csak olyan eredményt érdemes elfogadni, aminek látod a forrását." },
    { q: "Ha ellenőrizni kell, mit nyerek vele?", a: "Azt, hogy nem mindent kell végigolvasnod, csak a megjelölt tételeket, a hivatkozott helyen. Forrás nélkül valóban nincs nyereség, forrással az ellenőrzés töredéke a kézi átnézésnek." },
    { q: "Nagy generálkivitelezésnél is működik?", a: "Minél nagyobb és többszakmás a projekt, annál több az ellenőrizni való. Ilyenkor érdemes szakaszonként vagy szakmánként futtatni, és a nagy értékű tételekkel kezdeni." },
  ],
};
