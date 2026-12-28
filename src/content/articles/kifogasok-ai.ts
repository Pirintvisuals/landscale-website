import type { Article } from "@/content/tudastar";

/**
 * Milán's own experience from talks with contractors, anonymised: trade and what the tool did are fine,
 * but no names, towns, project sizes, dates or amounts. Keep it that way, and add only objections that really came up.
 */
export const kifogasokAi: Article = {
  slug: "kivitelezok-kifogasai-ai-ellen",
  title: "„Ez ugyanaz, mint az Excel”: öt kifogás az AI ellen, amiben a kivitelezőknek igazuk volt",
  metaTitle: "Öt kifogás az AI ellen, amiben a kivitelezőknek igaza volt",
  description: "Kivitelezőknek mutattam AI-programokat, és megmondták, mi a baj velük. Öt kifogás, amiben igazuk volt, mit változtattam miattuk, és mit kérdezz te, mielőtt fizetsz.",
  excerpt: "Kivitelezőknek mutattam AI-programokat, ők meg megmondták, mi a baj velük. Miben volt igazuk, mit változtattam miatta, és mit kérdezz, mielőtt bármire fizetsz.",
  keywords: ["AI az építőiparban tapasztalatok", "megéri az AI kivitelezőknek", "AI építőipar vélemények", "AI program kivitelezőknek", "digitalizáció építőipar"],
  published: "2026-12-28",
  updated: "2026-12-28",
  readMinutes: 8,
  tldr: [
    "Öt kifogás, amit egy házépítő cég költségvetésesétől, egy klímaszerelőtől és költségvetés-készítőktől kaptam. Mindegyiknél leírom, mit mutattam nekik, és miért volt igazuk.",
    "A legfontosabb tanulság: ne azt kérdezd, mit tud az AI, hanem hogy melyik estédet adja vissza.",
    "Ha valaki nem a te munkádon mutatja be, hanem egy szép példán, még nem láttál semmit.",
    "A végén egy lista: mit kérdezz bárkitől, aki AI-t akar neked eladni. Tőlem is.",
  ],
  body: [
    { t: "p", text: "Programokat építek építőipari cégeknek. Kétfélét: olyat, ami a tervrajzból kiolvassa a mennyiségeket, és olyat, ami a cég weboldalán válaszol az érdeklődőknek, és ad nekik egy induló árat." },
    { t: "p", text: "Mielőtt ezek jók lettek, megmutattam őket olyanoknak, akik ebből élnek. Többen is megmondták, mi a baj velük. Leírom, ki mondta, mit mutattam neki, és miért volt igaza. Neveket nem írok." },

    { t: "h2", text: "1. „Ez ugyanaz, mint az Excel”" },
    { t: "p", text: "**Ki mondta?** Egy családi házakat építő cégnél az az ember, aki az összes ajánlatot és költségvetést készíti." },
    { t: "p", text: "**Mit mutattam neki?** Egy költségvetés-készítő programot. Előre fel volt töltve egy ház tételeivel, meg lehetett adni a mennyiségeket és az árakat, a program pedig számolt és összesített. Azzal mutattam be, hogy gyorsabb, mint a táblázat." },
    { t: "p", text: "**Miért volt igaza?** Mert ezt az Excel is tudja, és az övé évek óta pontosan úgy működik, ahogy ő gondolkodik. Én a cég weboldala alapján találtam ki, mi kellhet nekik. Egyetlen valódi költségvetésüket sem láttam előtte." },
    { t: "p", text: "Amikor megkérdeztem, mi segítene, azt mondta: az, ha a program elolvasná a tervrajzokat, és kiírná a mennyiségeket. Az árazást ő megoldja. Nem az Excel vitte el az idejét, hanem az, ami előtte van." },
    { t: "note", title: "Mi lett belőle?", text: "A [Tervolvasó](/hu/tervolvaso) ezt csinálja: a tervből kigyűjti a mennyiségeket, és Excelben adja oda. A te táblázatod, a te áraid maradnak. [Egy saját terveden ingyen kipróbálhatod](/hu/ingyenes-proba)." },

    { t: "h2", text: "2. „Ha ártól–ig sávot írok ki, az alsóhoz fognak kötni”" },
    { t: "p", text: "**Ki mondta?** Egy klímaszerelő, aki maga jár felmérni. Nem lett az ügyfelem, de amikor megkerestem, részletesen leírta, miért nem kéri. A következő két kifogás is tőle jött." },
    { t: "p", text: "**Mit ajánlottam neki?** Árajánlót a weboldalára: az ügyfél beírja, mit szeretne, és azonnal kap egy becsült árat. Így nem kell minden érdeklődőhöz kimenni." },
    { t: "p", text: "**Miért volt igaza?** Mert az ügyfél a kisebb számot jegyzi meg. A felmérésen kiderül, hogy hosszabb cső kell, nincs a közelben áram, és takarócsatorna is kell. Az ár felmegy, és jön a mondat: „de a kalkulátor mást mondott”. Onnantól magyarázkodik, pedig semmit nem rontott el." },
    { t: "p", text: "A megoldást is ő mondta: legyen kiírva, mennyi az alapszerelés, meddig érvényes (hány méter csőig, milyen magasságig), és hogy minden más egyedi ár." },
    { t: "note", title: "Mi lett belőle?", text: "Sáv helyett induló ár, és mellette tételesen az, ami nincs benne. Egy induló árról mindenki tudja, hogy onnan csak felfelé lehet menni. A többi szabályt itt írtam le: [mi van, ha az AI rossz árat mond?](/hu/tudastar/ai-asszisztens-rossz-arat-mond)" },

    { t: "h2", text: "3. „Az ügyfél úgysem tudja, hány méter cső kell”" },
    { t: "p", text: "**Mire mondta?** Ugyanarra a weboldalas árajánlóra. Ahhoz, hogy pontos árat adjon, az ilyen program szakmai adatokat kér: csőhossz, takarócsatorna, tápellátás." },
    { t: "p", text: "**Miért volt igaza?** Az ügyfél lemér négy métert a fal mentén. A valóságban öt-hat kell, mert a falban és a készülék mögött is megy cső. A csatorna idomairól pedig nem tud, ezért nullával számol. Minden kérdésre válaszolt, és mégis rossz ár jött ki." },
    { t: "p", text: "A pontos kérdés tehát nem ad pontos árat, ha olyan válaszol rá, aki nem szakember." },
    { t: "note", title: "Mi lett belőle?", text: "Az [ügyféllel beszélgető asszisztens](/hu/tudastar/ai-asszisztens-kivitelezoknek) csak olyat kérdezzen, amit a kanapéról is meg lehet válaszolni: hány szoba, mekkora, hova kerülne a kültéri egység, van-e ott konnektor. A méterek a szakember dolga a felmérésen." },

    { t: "h2", text: "4. „És ki fogja ezt frissíteni?”" },
    { t: "p", text: "**Mire mondta?** Megint a weboldalas árajánlóra, de itt már tapasztalatból beszélt. Volt a saját oldalán egy árkalkulátor és egy webshop is. Mindkettőt megszüntette." },
    { t: "p", text: "**Miért volt igaza?** Változik a cső, a kábel és a csatorna ára, a gyártók pár hetes akciókat futtatnak, szezonban pedig nincs ideje árakat átírni. Egy elavult kalkulátor a végén neki kerül pénzbe: vagy olcsón vállalja, vagy vitatkozik." },
    { t: "note", title: "Mi lett belőle?", text: "Ez ma az első kérdések egyike, nem az utolsó: ki lesz a gazdája, és mennyi idő jut rá havonta. Kevés ár legyen benne, egy helyen, és az, amit ritkán kell átírni. Ha nincs gazdája, ne vedd meg, tőlem se." },

    { t: "h2", text: "5. „Szép, de az én terveimen is működik?”" },
    { t: "p", text: "**Mire mondják?** A Tervolvasóra. Ez az a program, ami a feltöltött tervlapokból kiolvassa a mennyiségeket: falak, födém, tető, burkolatok, nyílászárók. A bemutatón egy olyan házat látsz, amin már sokat dolgoztunk." },
    { t: "p", text: "**Miért van igazuk?** Mert azon a házon könnyű jónak lenni. Egy új irodától jövő tervnek más a rajzstílusa, máshogy jelöli a rétegrendet, és az első futás ezért gyengébb." },
    { t: "p", text: "Egy költségvetés-készítőnél az eredményt a saját, kész költségvetése mellé tettük, sorról sorra. Volt, ami egyezett, és volt, ami nem. Az eltérések egy részét nem az olvasás okozta: ő más szabály szerint mér, és volt olyan tétel, amihez a szükséges tervlap nem is volt a csomagban. Ezt egy szép bemutatóból soha nem tudtuk volna meg." },
    { t: "note", title: "Mi lett belőle?", text: "Olyan munkával kezdünk, amihez már van kész költségvetésed. Nem nekem kell hinned, hanem egymás mellé teszed a kettőt. [Itt leírtam, hol volt pontos, és hol tévedett](/hu/tudastar/tervolvaso-pontossag-csaladi-haz), a próbát pedig [itt kérheted, ingyen](/hu/ingyenes-proba)." },

    { t: "h2", text: "Miben nem volt igazuk?" },
    { t: "p", text: "Egy dologban nem értek egyet azokkal, akik ezek miatt legyintenek: hogy akkor várni kell, amíg „kiforrja magát”." },
    { t: "p", text: "Nem kell átállni semmire. Egyetlen, unalmas, ismétlődő részfeladatot kell kiadni, amit utána úgyis átnézel. Ha nem válik be, két hét ment el. Ha beválik, minden héten visszakapsz egy estét. [Így vezesd be lépésenként](/hu/tudastar/ai-bevezetese-kivitelezo-cegnel)." },
    { t: "tip", text: "Ne azt kérdezd, mit tud az AI. Azt kérdezd, melyik estédet adja vissza." },

    { t: "h2", text: "Mit kérdezz attól, aki AI-t akar neked eladni?" },
    { t: "checklist", id: "ai-elado-kerdesek", title: "Tőlem is kérdezd meg", items: [
      "Kipróbálhatom a saját munkámon, mielőtt fizetek?",
      "Miben szokott tévedni? Ha azt mondja, semmiben, állj fel.",
      "Jelzi a program, ha valamiben nem biztos?",
      "Megkapom az eredményt olyan formában, amit nélküle is használni tudok, például Excelben?",
      "Ki frissíti, és mennyi időmbe kerül havonta?",
      "Mi lesz a feltöltött terveimmel?",
      "Mennyibe kerül összesen az első évben?",
      "Mi történik, ha abbahagyom?",
    ] },
    { t: "note", title: "Van egy hatodik kifogásod?", text: "Küldj egy régi munkát, amihez megvan a kész költségvetésed, és nézzük meg azon. Az első próba ingyenes, és ha nem jó semmire, azt is megmondom: [itt kérheted](/hu/ingyenes-proba). Ha kiírásból árazol, [erről olvass](/hu/kiiras-ellenorzes)." },
  ],
  faq: [
    { q: "Megéri az AI egy kis kivitelező cégnek?", a: "Akkor igen, ha van egy ismétlődő, időigényes feladatod, amit utána úgyis átnézel: levelek, kiírás átolvasása, mennyiségek kigyűjtése. Ha csak azért vennéd, mert mindenki erről beszél, akkor nem." },
    { q: "Kiváltja az AI az Excelt a költségvetésben?", a: "Nem kell kiváltania. A jól használt AI az Excel elé dolgozik: kigyűjti, amit te beírnál, és a megszokott táblázatodban folytatod." },
    { q: "Honnan tudom, hogy működik az én munkáimon?", a: "Csak próbából. Vegyél elő egy lezárt munkát, amihez megvan a saját költségvetésed, futtasd le rajta a programot, és hasonlítsd össze tételenként. Egy előre elkészített bemutató erről nem mond semmit." },
  ],
};
