/**
 * Tudástár: Hungarian-only articles for contractors (kivitelezők, költségvetés-készítők,
 * gyártók). Claude writes every article; Milán only approves. Rules:
 * - Only real numbers (from the anonymous test runs). Never name Garzon or any client.
 * - No invented stories, no invented clients.
 * - Every article ends by pointing to /hu/kiiras-ellenorzes and /hu/ingyenes-proba.
 *
 * Body blocks: paragraphs support inline links written as [text](/path).
 */

export type Block =
  | { t: "p"; text: string }
  | { t: "h2"; text: string }
  | { t: "h3"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "note"; title: string; text: string }
  | { t: "template"; title: string; text: string };

export type Article = {
  slug: string;
  title: string; // H1
  metaTitle: string; // <title>, under ~60 chars before " | Landscale"
  description: string; // meta description, ~150 chars
  excerpt: string; // card text on the index
  keywords: string[];
  published: string; // YYYY-MM-DD
  updated: string;
  readMinutes: number;
  body: Block[];
  faq: { q: string; a: string }[];
};

export const AUTHOR = { name: "Pirint Milán", url: "https://www.landscale.agency/hu/about" };

export const ARTICLES: Article[] = [
  {
    slug: "kiiras-ellenorzese-ajanlatadas-elott",
    title: "Kiírás ellenőrzése ajánlatadás előtt: 8 hiba, ami a hasznodat viszi el",
    metaTitle: "Kiírás ellenőrzése ajánlatadás előtt: 8 gyakori hiba",
    description: "Mit nézz át egy ajánlatkérésben, mielőtt beárazod? A 8 leggyakoribb hiba a kiírásban és a tételjegyzékben, és egy ellenőrzőlista, amivel nem marad ki semmi.",
    excerpt: "Rossz mértékegység, hiányzó melléklet, ellentmondó darabszám. A 8 leggyakoribb hiba, amit egy ajánlatkérésben érdemes megkeresni, mielőtt árat adsz.",
    keywords: ["kiírás ellenőrzése", "ajánlatkérés átnézése", "tételjegyzék hibák", "költségvetés ellenőrzése", "árazatlan költségvetés"],
    published: "2026-12-06",
    updated: "2026-12-06",
    readMinutes: 7,
    body: [
      { t: "p", text: "Fix áras ajánlatnál a kiírás minden hibája a te kockázatod. Ha egy tétel kimaradt, rossz mértékegységgel szerepel, vagy a terv mást mond, mint a tételjegyzék, azt aláírás után már nehéz behozni. Ilyenkor vagy pótmunka-vita lesz belőle, vagy egyszerűen kevesebb marad a projekten." },
      { t: "p", text: "Ez a cikk azt szedi össze, mit érdemes egy ajánlatkérésben megkeresni, mielőtt egyetlen tételt beáraznál. A példák egy valódi, 60 tételes bútor-közbeszerzés átnézéséből származnak. Abban a kiírásban 11 hiba és 9 hiányzó adat volt." },
      { t: "h2", text: "Miért éri meg árazás előtt átnézni a kiírást?" },
      { t: "p", text: "Mert az ajánlatkérő a kérdésedre még ajánlatadás előtt válaszol, utána viszont már nem. Közbeszerzésnél ez kiegészítő tájékoztatás kérése, magánmunkánál egy e-mail a tervezőnek vagy a generálkivitelezőnek. A tisztázott kérdés pénzben mérhető: vagy pontosabb árat adsz, vagy előre kizárod azt, amit nem vállalsz." },
      { t: "p", text: "Ráadásul nem csak te kérdezel. Ha egy hibát te veszel észre, a versenytársad pedig nem, akkor ő egy rossz alapra árazott ajánlatot ad be. Ez neked előny." },
      { t: "h2", text: "A 8 leggyakoribb hiba egy ajánlatkérésben" },
      { t: "h3", text: "1. Elírt mértékegység vagy nagyságrend" },
      { t: "p", text: "A legegyszerűbb és a legveszélyesebb. A 60 tételes kiírásban egy polc mélysége 600 cm-ként szerepelt, miközben a megengedett sáv 550–700 mm volt. Ránézésre egyértelmű, hogy elírás. De melyik a jó szám? Ha te 600 mm-rel árazol, a másik ajánlattevő pedig 600 cm-rel számol, két teljesen különböző ajánlat lesz belőle. Ezt kérdezd vissza, ne találgasd." },
      { t: "h3", text: "2. Hivatkozott, de hiányzó melléklet" },
      { t: "p", text: "„Lásd 4. számú melléklet”, csak éppen nincs 4. számú melléklet a csomagban. Ugyanebben a kiírásban egy hivatkozott dokumentum egyszerűen hiányzott. Ami a hiányzó mellékletben lenne, azt nem tudod beárazni, és ha nem kérdezel, a kockázat nálad marad." },
      { t: "h3", text: "3. Eltérő darabszám a terven és a tételjegyzékben" },
      { t: "p", text: "Például a rajzon 14 szekrény van, a tételjegyzékben 12. Melyik a jó? Ez az egyik leggyakoribb eltérés, mert a tervet és a tételjegyzéket sokszor más ember, más időpontban készíti. Minden tételnél érdemes megnézni, hogy a darabszám egyezik-e a rajzzal." },
      { t: "h3", text: "4. Méret, ami ellentmond a műszaki leírásnak" },
      { t: "p", text: "Például a tételjegyzékben 70 cm széles egy elem, a műszaki leírás szerint viszont 100 cm-es. Ilyenkor az a kérdés, melyik dokumentum az erősebb. Ezt a szerződéses feltételek szokták rögzíteni (a dokumentumok elsőbbségi sorrendje), és ha nem, akkor is érdemes írásban tisztázni." },
      { t: "h3", text: "5. Hiányzó adat, ami nélkül nem lehet árazni" },
      { t: "p", text: "Anyagminőség, felületkezelés, szín, terhelhetőség, vasalat típusa. A tétel szerepel, de pont az a paraméter hiányzik, ami az árat meghatározza. A 60 tételes kiírásban 9 ilyen hiányzó adat volt. Ezeket érdemes egy listába gyűjteni, és egyben elküldeni." },
      { t: "h3", text: "6. Kimaradt tétel" },
      { t: "p", text: "Ami a terven ott van, de a tételjegyzékben nincs. Egy családi ház tervezői költségvetésénél például teljesen kimaradt az egyik helyiség padlószigetelése. Ha nem veszed észre, vagy ingyen csinálod meg, vagy pótmunkaként kell utólag elfogadtatni, ami sosem kellemes beszélgetés." },
      { t: "h3", text: "7. Kétszer szereplő tétel" },
      { t: "p", text: "A fordítottja is előfordul: ugyanaz a munka két tételben, más megfogalmazással. Ha mindkettőt beárazod, drágább leszel a kelleténél, és elveszítheted a munkát." },
      { t: "h3", text: "8. Árat és kockázatot érintő szerződéses feltételek" },
      { t: "p", text: "Ez nem a tételjegyzék hibája, de ugyanúgy pénz. Kötbér mértéke, teljesítési határidő, fizetési határidő, jótállás, előleg. Érdemes ezeket egy helyre kigyűjteni, mielőtt árazol, mert egy szigorú kötbér vagy egy 60 napos fizetési határidő más árat indokol." },
      { t: "h2", text: "Ellenőrzőlista: így nézz át egy ajánlatkérést" },
      { t: "ol", items: [
        "Gyűjtsd össze a teljes csomagot, és nézd meg, megvan-e minden hivatkozott melléklet.",
        "Menj végig a tételjegyzéken, és minden tételnél nézd meg a mértékegységet és a nagyságrendet.",
        "Vesd össze a darabszámokat a tervrajzzal.",
        "Vesd össze a méreteket és az anyagokat a műszaki leírással.",
        "Írd ki azokat a tételeket, ahol hiányzik az árat meghatározó adat.",
        "Keresd a terven szereplő, de a tételjegyzékből hiányzó munkákat, és a kétszer szereplő tételeket.",
        "Gyűjtsd ki a szerződésből a kötbért, a határidőket, a fizetési feltételeket és a jótállást.",
        "Mindebből írj egy kérdéslevelet, és küldd el időben.",
      ] },
      { t: "p", text: "A kérdéslevél megírásáról külön cikk szól: [Kérdéslevél ajánlatkérésre, mintával](/hu/tudastar/kerdeslevel-ajanlatkeresre)." },
      { t: "h2", text: "Mennyi idő ez kézzel?" },
      { t: "p", text: "Egy 60 tételes kiírásnál, tervlapokkal, műszaki lapokkal és szerződéssel együtt, ez több száz bekezdés. A példában 497. Ezt valakinek végig kell olvasnia, és közben fejben tartania, mi szerepelt egy másik dokumentumban. Ezért szokott egy-egy kiírás átnézése napokig tartani, és ezért marad ki belőle mindig valami." },
      { t: "note", title: "Ezt csinálja a kiírás-ellenőrzés", text: "Az általam fejlesztett eszköz ugyanezt az első kört végzi el: beolvassa a teljes csomagot, összeveti a dokumentumokat, és a fenti hibákat forrással együtt listázza. A 60 tételes kiírást 110 másodperc alatt olvasta végig. Az eredményt a kollégád nézi át és hagyja jóvá, az árazás a tiéd marad. [Így működik](/hu/kiiras-ellenorzes), vagy [próbáld ki ingyen a saját anyagodon](/hu/ingyenes-proba)." },
    ],
    faq: [
      { q: "Mennyi idő átnézni egy ajánlatkérést?", a: "A mérettől függ. Egy 60 tételes kiírás tervlapokkal és szerződéssel együtt több száz bekezdés, kézzel ez gyakran napokig tart. Géppel az első átnézés percek alatt megvan, utána csak a megjelölt tételeket kell átnézni." },
      { q: "Mit tegyek, ha hibát találok a kiírásban?", a: "Írásban kérdezz vissza még ajánlatadás előtt. Közbeszerzésnél ez a kiegészítő tájékoztatás kérése, a kiírásban megadott csatornán és határidőn belül." },
      { q: "Melyik dokumentum az erősebb, ha a terv és a tételjegyzék ellentmond?", a: "Ezt általában a szerződéses feltételek rögzítik a dokumentumok elsőbbségi sorrendjében. Ha nincs ilyen, vagy nem egyértelmű, kérdezz vissza írásban." },
    ],
  },
  {
    slug: "kerdeslevel-ajanlatkeresre",
    title: "Kérdéslevél ajánlatkérésre: mit, kinek és mikor kérdezz (mintával)",
    metaTitle: "Kérdéslevél ajánlatkérésre: minta és útmutató",
    description: "Hogyan írj kérdéslevelet egy ajánlatkérésre vagy kiírásra? Mit érdemes kérdezni, kinek küldd, mikor, és egy minta, amit átírhatsz a saját kiírásodra.",
    excerpt: "Egy jó kérdéslevél pénzt ment: pontosabb árat adsz, és előre kizárod, amit nem vállalsz. Mit kérdezz, kinek és mikor, egy átírható mintával.",
    keywords: ["kérdéslevél ajánlatkérés", "kiegészítő tájékoztatás kérése", "kérdés ajánlatkérőnek minta", "tisztázó kérdések kiírás"],
    published: "2026-12-06",
    updated: "2026-12-06",
    readMinutes: 6,
    body: [
      { t: "p", text: "Egy ajánlatkérésben mindig van valami, ami nem egyértelmű. A kérdés az, hogy találgatsz, és a saját kockázatodra árazod be, vagy visszakérdezel. A kérdéslevél ez utóbbi: egy rövid, tételesen összeszedett lista azokról a pontokról, amik nélkül nem lehet pontos árat adni." },
      { t: "h2", text: "Mikor érdemes kérdéslevelet írni?" },
      { t: "p", text: "Mindig, ha a kiírás átnézése után van olyan tétel, amit nem tudsz egyértelműen beárazni. Tipikusan ilyenkor:" },
      { t: "ul", items: [
        "elírt mértékegység vagy nagyságrend (például 600 cm a megengedett 550–700 mm helyett),",
        "eltérő darabszám a tervrajzon és a tételjegyzékben,",
        "egymásnak ellentmondó méret a tételjegyzékben és a műszaki leírásban,",
        "hivatkozott, de a csomagból hiányzó melléklet,",
        "hiányzó anyagminőség, felületkezelés, típus,",
        "nem egyértelmű, mi tartozik a tételbe (szállítás, beépítés, bontás).",
      ] },
      { t: "p", text: "Hogy ezeket hogyan találd meg, arról szól ez a cikk: [Kiírás ellenőrzése ajánlatadás előtt](/hu/tudastar/kiiras-ellenorzese-ajanlatadas-elott)." },
      { t: "h2", text: "Kinek küldd?" },
      { t: "p", text: "Annak, aki a kiírásért felel, és a válasza kötelező erejű. Közbeszerzésnél ez az ajánlatkérő, és a kérdést a kiírásban megadott módon, általában az elektronikus rendszeren vagy a megadott e-mail címen kell feltenni. Magánmunkánál ez lehet a generálkivitelező, a tervező vagy a beruházó műszaki ellenőre. Ha belső kérdés (például melyik üzem gyártsa), azt ne keverd bele a külső levélbe." },
      { t: "h2", text: "Mikor küldd?" },
      { t: "p", text: "Minél előbb. Közbeszerzésnél a kiegészítő tájékoztatás kérését a Kbt. szabályozza, és a túl későn beküldött kérdésre az ajánlatkérő nem köteles válaszolni. A pontos határidő a kiírásban szerepel, ezt nézd meg az elején, ne az ajánlatadás előtti napon. Magánmunkánál nincs ilyen szabály, de a késői kérdésre ott is késői válasz jön." },
      { t: "h2", text: "Mitől jó egy kérdéslevél?" },
      { t: "ul", items: [
        "Minden kérdés egy konkrét helyre mutat: dokumentum, oldal, tételszám.",
        "Leírja, mi az ellentmondás, nem csak azt, hogy valami nem világos.",
        "Ahol lehet, felajánl egy értelmezést, amire elég igennel vagy nemmel válaszolni.",
        "Egy levélben van minden kérdés, sorszámozva, hogy a válasz is visszakereshető legyen.",
        "Rövid. Aki válaszol, annak is kevés ideje van.",
      ] },
      { t: "h2", text: "Kérdéslevél minta" },
      { t: "p", text: "Az alábbi mintát átírhatod a saját kiírásodra. A szögletes zárójeles részeket cseréld ki." },
      { t: "template", title: "Minta: kiegészítő tájékoztatás kérése", text: "Tárgy: Kiegészítő tájékoztatás kérése – [eljárás / projekt neve]\n\nTisztelt [Ajánlatkérő / Címzett]!\n\nA [projekt neve] ajánlatkérési dokumentációjának átnézése során az alábbi pontok tisztázását kérjük, hogy megalapozott ajánlatot tudjunk adni.\n\n1. [Tételjegyzék, 23. tétel] – A polc mélysége 600 cm-ként szerepel, a műszaki leírás [3.2 pont] szerint a megengedett sáv 550–700 mm. Kérjük, erősítsék meg, hogy a helyes érték 600 mm.\n\n2. [Műszaki leírás, 5. oldal] – A szöveg hivatkozik a 4. számú mellékletre, amely nem szerepel a kiadott dokumentumok között. Kérjük, küldjék meg a mellékletet.\n\n3. [Tervrajz A-04 / Tételjegyzék 31. tétel] – A tervrajzon 14 db, a tételjegyzékben 12 db szekrény szerepel. Kérjük, jelöljék meg, melyik mennyiség az irányadó.\n\n4. [Tételjegyzék, 40. tétel] – A tétel nem adja meg a felületkezelést. Kérjük, adják meg a kért felületet (például: laminált, festett, furnérozott).\n\nVálaszukat előre is köszönjük.\n\nÜdvözlettel:\n[Név, cég, elérhetőség]" },
      { t: "h2", text: "Gyakori hibák" },
      { t: "ul", items: [
        "Általános kérdés („kérjük a műszaki tartalom pontosítását”), amire nem lehet érdemben válaszolni.",
        "Hivatkozás nélküli kérdés, ahol a címzettnek kell kitalálnia, melyik tételről van szó.",
        "Kérdés helyett feltételezés az ajánlatban („a 600 cm-t 600 mm-nek vettük”), amit aztán senki nem fogad el.",
        "Túl késői küldés, amikor már nincs idő a válaszra.",
      ] },
      { t: "note", title: "A kérdéslevelet meg is írja", text: "A kiírás-ellenőrzés az átnézés után a kérdéslevél vázlatát is elkészíti, minden kérdésnél a forrással (dokumentum, oldal, sor), akár idegen nyelven is. Neked csak át kell nézned és elküldened. [Így működik](/hu/kiiras-ellenorzes), vagy [próbáld ki ingyen a saját anyagodon](/hu/ingyenes-proba)." },
    ],
    faq: [
      { q: "Mi a különbség a kérdéslevél és a kiegészítő tájékoztatás kérése között?", a: "Ugyanarról van szó. Közbeszerzésnél a hivatalos neve kiegészítő tájékoztatás kérése, magánmunkánál többnyire kérdéslevélnek vagy tisztázó kérdéseknek hívják." },
      { q: "Meddig lehet kérdezni egy közbeszerzésen?", a: "A Kbt. szabályozza, és a pontos határidő a kiírásban szerepel. A túl későn beküldött kérdésre az ajánlatkérő nem köteles válaszolni, ezért érdemes az elején megnézni." },
      { q: "Látják a többiek a kérdésemet?", a: "Közbeszerzésnél a választ minden ajánlattevő megkapja, a kérdező neve nélkül. Ezt érdemes figyelembe venni, amikor megfogalmazod." },
    ],
  },
  {
    slug: "tervezoi-koltsegvetes-ellenorzese",
    title: "Tervezői költségvetés ellenőrzése: hogyan vesd össze a tervvel",
    metaTitle: "Tervezői költségvetés ellenőrzése tervből",
    description: "Hogyan ellenőrizd a tervezői költségvetést a tervrajzok alapján? Mit mérj újra, hol szokott eltérés lenni, és hogyan dokumentáld, hogy később megvédhesd az árat.",
    excerpt: "A tervezői költségvetés nem tévedhetetlen. Hol szokott eltérni a tervtől, mit érdemes újramérni, és hogyan dokumentáld, hogy később is megvédhesd.",
    keywords: ["tervezői költségvetés ellenőrzése", "mennyiségkiírás tervből", "költségvetés ellenőrzés", "mennyiségek ellenőrzése tervrajz alapján"],
    published: "2026-12-06",
    updated: "2026-12-06",
    readMinutes: 6,
    body: [
      { t: "p", text: "Ha teljes tervcsomagból adsz fix árat egy családi házra vagy társasházra, a tervezői költségvetés (az árazatlan költségvetés) az alapod. A gond az, hogy ez a költségvetés sem tévedhetetlen. Ha egy mennyiség kevesebb benne, mint a terven, a különbözetet te fizeted." },
      { t: "h2", text: "Miért tér el a költségvetés a tervtől?" },
      { t: "ul", items: [
        "A terv módosult, a költségvetést nem frissítették utána.",
        "A mennyiségkiírást más készítette, mint a tervet, más feltételezésekkel.",
        "Egy helyiség vagy egy rétegrend egyszerűen kimaradt.",
        "Kerekítés, átlagolás, „nagyjából ennyi” becslések.",
      ] },
      { t: "p", text: "Egy valódi családi ház tervezői költségvetéséből például teljesen kimaradt az egyik helyiség padlószigetelése. A terven ott volt, a költségvetésben nem. Az ilyet csak úgy lehet észrevenni, ha a mennyiségeket a tervből is kiszámolod, és összeveted." },
      { t: "h2", text: "Mit mérj újra?" },
      { t: "p", text: "Mindent újramérni nincs időd, és nem is kell. Kezdd azokkal a tételekkel, ahol a legnagyobb a pénz és a legnagyobb az eltérés esélye:" },
      { t: "ol", items: [
        "Helyiségek alapterülete és a hozzájuk tartozó rétegrendek (aljzat, szigetelés, burkolat).",
        "Falfelületek és falazat, a nyílászárók levonásával.",
        "Nyílászárók darabszáma és mérete, a nyílászáró-konszignációval összevetve.",
        "Födémek és a statikai vaslisták.",
        "Gépészeti és villamos tételek darabszáma a szakági terveken.",
      ] },
      { t: "h2", text: "Hogyan vesd össze soronként?" },
      { t: "p", text: "A cél egy egyszerű táblázat: tétel, mennyiség a költségvetésben, mennyiség a tervből, eltérés, és honnan jött a szám. Három kategória lesz belőle:" },
      { t: "ul", items: [
        "Egyezik: nincs vele dolgod.",
        "Eltér: ezt kell megnézni, és ha a terv a jó, visszakérdezni vagy a saját mennyiségeddel árazni.",
        "Hiányzik: a terven van, a költségvetésben nincs. Ez a legdrágább kategória.",
      ] },
      { t: "h2", text: "Dokumentáld, honnan jön minden szám" },
      { t: "p", text: "Minden mennyiség mellé írd oda, melyik tervlapról és milyen számítással jött. Ez nem bürokrácia. Ha később vita van egy pótmunkáról vagy egy elszámolásról, ez a táblázat a bizonyítékod. Ahol a terv nem ad pontos adatot, és becsülnöd kell, ott írd le a feltételezést is (például: belmagasság 2,70 m a metszet alapján), hogy más is ellenőrizni tudja." },
      { t: "h2", text: "Mikor kérdezz vissza?" },
      { t: "p", text: "Ha az eltérés jelentős, vagy egy tétel hiányzik, kérdezz vissza ajánlatadás előtt, írásban. Hogy ezt hogyan érdemes megfogalmazni, arról itt írtam: [Kérdéslevél ajánlatkérésre, mintával](/hu/tudastar/kerdeslevel-ajanlatkeresre)." },
      { t: "note", title: "Ezt csinálja a Tervolvasó", text: "A Tervolvasó beolvassa az építészeti, statikai és gépészeti terveket, kiméri a mennyiségeket, és soronként összeveti a tervezői költségvetéssel. Minden szám mellé odaírja a tervlapot és a számítást, a rajzon pedig meg is jelöli. Az eredményt Excelben kapod, a megszokott formában. [Így működik](/hu/kiiras-ellenorzes), vagy [próbáld ki ingyen a saját anyagodon](/hu/ingyenes-proba)." },
    ],
    faq: [
      { q: "Kötelező a tervezői költségvetés mennyiségeivel árazni?", a: "Ez a kiírástól függ. Sok ajánlatkérés kötött tételjegyzékkel dolgozik, ilyenkor az eltérést kérdésként kell jelezni ajánlatadás előtt, nem a saját mennyiséggel átírni." },
      { q: "Mennyi idő egy családi ház mennyiségeit tervből ellenőrizni?", a: "Kézzel ez a tervcsomag méretétől függően akár napokig is tarthat. Ezért érdemes a nagy értékű tételekkel kezdeni, vagy géppel elvégeztetni az első kört." },
      { q: "Mit tegyek, ha hiányzó tételt találok?", a: "Jelezd írásban ajánlatadás előtt. Ha a kiírás engedi, árazd be a saját mennyiséged szerint, és írd le, honnan jött." },
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
