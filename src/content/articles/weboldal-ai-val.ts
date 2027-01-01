import type { Article } from "@/content/tudastar";

/** Prices read on the providers' own pages on 2026-12-28 (Wix, Lovable, Rackhost, Nethely). */
export const weboldalAiVal: Article = {
  slug: "weboldal-keszitese-ai-val-kivitelezonek",
  title: "Weboldal AI-val kivitelezőként: meg tudod csinálni magad, és mennyibe kerül?",
  metaTitle: "Weboldal készítése AI-val kivitelezőknek, árakkal",
  description: "Meg tudod csinálni egy hétvége alatt, havi pár ezer forintból. Wix, Lovable, ChatGPT, Gemini vagy Claude: melyiket ajánlom, árak, lépések, másolható prompt.",
  excerpt: "Igen, meg tudod csinálni magad. Mennyibe kerül, melyik programot ajánlom és melyiket nem, másolható prompt, és a kötelező adatok.",
  keywords: ["weboldal készítés AI-val", "weboldal kivitelezőknek", "ingyenes weboldal készítés", "weboldal készítés házilag", "AI weboldal készítő", "weboldal ára"],
  published: "2026-12-28",
  updated: "2027-01-01",
  readMinutes: 8,
  tldr: [
    "Igen, egy egyszerű bemutatkozó oldalt egy hétvége alatt össze tudsz rakni AI-val, programozás nélkül.",
    "Reális költség: havi 17–25 dollár vagy euró, plusz a domain, ami az első évben kb. 600–1 200 Ft, utána 3 000–3 700 Ft évente.",
    "Melyikkel? A legjobb eredményt messze a Claude adja, de ahhoz kell egy kis szakértelem. ChatGPT-vel és Geminivel egyszerűbb. A Wixet és a Lovable-t nem ajánlom.",
    "Az AI a kinézetet jól megoldja. A saját fotóidat, a referenciáidat és azt, hogy miért téged hívjanak, nem tudja kitalálni.",
    "Lent másolható prompt, és a lista, amit törvény szerint ki kell tenned.",
  ],
  body: [
    { t: "p", text: "Weboldalkészítéssel is foglalkozom, szóval az lenne a kényelmes válasz, hogy hagyd rám. De nem mindenkinek kell hozzá ember." },
    { t: "p", text: "Ha kis cég vagy, és egy rendes bemutatkozó oldal kell, amit az ügyfél megnéz, mielőtt felhív, azt ma már magad is meg tudod csinálni." },

    { t: "h2", text: "Mennyibe kerül, ha te csinálod?" },
    { t: "table", head: ["Mi kell", "Ára", "Mire figyelj?"], rows: [
      ["Wix (oldalkészítő, AI-val)", "Ingyen, vagy 17 $/hó-tól", "Az ingyenesen Wix-felirat és Wix-cím van, saját domain csak a fizetősön"],
      ["Lovable (leírod, megépíti)", "Ingyen, vagy 25 €/hó", "Az ingyenes napi pár módosítás, saját domain nélkül"],
      ["ChatGPT, Gemini vagy Claude", "Ingyen, vagy kb. 20 $/hó", "Szöveget és kész oldalt is ír, de azt neked kell feltenni egy tárhelyre"],
      [".hu domain", "Az első évben kb. 600–1 200 Ft, utána 3 000–3 700 Ft évente", "A megújítás ára számít, nem az akció"],
    ], caption: "A szolgáltatók oldalain látott árak 2026. december 28-án. A Wix ára éves fizetésnél értendő, a domain ára bruttó, két magyar szolgáltatónál. Változhatnak." },

    { t: "p", text: "Három évre kiszámolva, a rejtett díjakkal együtt itt van: [mennyibe kerül egy AI-val készült weboldal](/hu/tudastar/mennyibe-kerul-egy-ai-weboldal)." },

    { t: "h2", text: "Melyiket mennyire ajánlom?" },
    { t: "p", text: "Ez az én véleményem, nem mérés. Weboldalakat készítek, és ezeket az eszközöket ebből a szemszögből nézem: milyen lesz az oldal, amit az ügyfeled meglát." },
    { t: "table", head: ["Eszköz", "Ajánlom?", "Miért?"], rows: [
      ["Claude", "Igen, ezt a leginkább", "Messze ezzel lehet a legjobbat csinálni, tényleg profi oldalt is. Cserébe kell hozzá egy kis szakértelem"],
      ["ChatGPT, Gemini", "Igen, kezdésnek", "Egész egyszerűen kapsz egy valamennyire testre szabott oldalt. Egy szint fölött viszont megáll"],
      ["Lovable", "Nem", "Ez a legegyszerűbb mind közül, de az eredményen nagyon látszik, hogy AI csinálta"],
      ["Wix", "Ma már nem nagyon", "Sablonból indulsz, és abba kell beleférned. Ugyanennyi munkával ma már jobbat kapsz mással"],
    ] },
    { t: "p", text: "Miért baj, ha látszik rajta az AI? Mert az ügyfeled ugyanazon az estén három-négy kivitelezőt néz meg. Ha a tiéd ugyanúgy néz ki, mint a többi, akkor az ár alapján dönt." },
    { t: "p", text: "A Claude-nál a különbséget az adja, aki használja: tudni kell, mit kérj tőle, mit dobj vissza, és hogyan kerüljön ki az oldal a saját domainedre. Ha ez nem a te világod, [ezt a részt bízd rám](/hu/services/website-design)." },
    { t: "tip", text: "Egyszerű bemutatkozó oldal: ChatGPT vagy Gemini. Ha az oldalról ügyfeleket is akarsz: Claude, vagy valaki, aki ért hozzá." },

    { t: "h2", text: "Mit készíts elő, mielőtt leülsz?" },
    { t: "p", text: "Itt dől el, jó lesz-e. Aki anyag nélkül kezd neki, annak az AI kitalál egy céget: szép lesz, és semmi köze nem lesz hozzád." },
    { t: "checklist", id: "weboldal-anyag", title: "Ezt szedd össze előbb", items: [
      "8–15 saját fotó kész munkákról. Telefonnal, nappal, vízszintesen.",
      "Az a 3–4 munka, amiből többet szeretnél. Nem az összes, amit elvállalsz.",
      "Hol dolgozol: megyék, városok, meddig mész el.",
      "2–3 mondat valódi ügyféltől, engedéllyel.",
      "Mit kérsz az ügyféltől az árhoz: terv, méret, fotó.",
      "Telefonszám, e-mail-cím, cégadatok.",
    ] },

    { t: "h2", text: "Hogyan csináld meg?" },
    { t: "steps", items: [
      { title: "Domain", text: "Vedd meg a cégneved .hu címét. A te nevedre szóljon, ne annak a nevére, aki segít." },
      { title: "Szöveg", text: "Az elsőt írasd az AI-val, a lenti prompttal. Utána olvasd fel hangosan, és ami nem úgy szól, ahogy te mondanád, írd át." },
      { title: "Oldal", text: "Kezdésnek egy oldal elég: mit csinálsz, hol, képek, vélemények, elérhetőség. Tíz aloldal félkészen rosszabb." },
      { title: "Fotók", text: "Csak sajátot. Az AI-val készült „referenciafotót” az ügyfél észreveszi, és onnantól a többit sem hiszi el." },
      { title: "Telefon-teszt", text: "Nyisd meg a saját telefonodon. A számodra egy koppintással lehessen rámenni." },
      { title: "Google", text: "Kapcsold össze az oldalt a Google Cégprofiloddal, és kérj véleményt a valódi ügyfeleidtől. Helyi keresésnél ez sokszor többet hoz, mint maga az oldal." },
    ] },
    { t: "prompts", items: [
      { title: "Weboldal szövege", text: `Írd meg egy magyar kivitelező cég egyoldalas weboldalának szövegét.

Cég: [név]
Amit csinálunk: [3–4 munka]
Amiből többet szeretnénk: [1 munka]
Hol dolgozunk: [megyék, városok]
Kik az ügyfeleink: [pl. családi házat építők]
Miért minket választanak: [2–3 valódi dolog, pl. saját csapat, írásos ütemterv]
Amit az árhoz kérünk: [terv, méret, fotó]

Szabályok:
- Rövid mondatok, hétköznapi magyar, magázás.
- Ne írj olyat, amit nem adtam meg: se évszámot, se referenciát, se díjat, se véleményt.
- Ne használj ilyeneket: „álmai otthona”, „minőség és precizitás”, „kulcsrakész megoldások”.
- Ami hiányzik, azt a végén sorold fel kérdésként.

Részek: főcím, 2 mondatos bevezető, szolgáltatások, így dolgozunk 4 lépésben, gyakori kérdések (5 db), kapcsolat.` },
      { title: "Az oldal elkészítése", text: `Készíts egy egyoldalas weboldalt az alábbi szövegből, egyetlen HTML-fájlban.

Szöveg: [ide a kész szöveg]
Színek: [a céged színei, vagy a logód]
Képek: a helyüket jelöld, a saját fotóimat teszem be.

Szabályok:
- Először telefonra tervezd, utána gépre.
- A telefonszám mindig látszódjon, és egy koppintással lehessen hívni.
- Ne legyen rajta lila színátmenet, ikonokkal teli kártyasor, és semmi, amitől sablonnak néz ki.
- Ne találj ki számokat, logókat és véleményeket.

Mielőtt nekiállsz, kérdezz meg három dolgot, ami a legjobban befolyásolja a kinézetet.` },
      { title: "Őszinte kritika a kész oldalról", text: `Bemásolom a weboldalam szövegét. Olvasd úgy, mint egy ügyfél, aki három kivitelezőt nézeget este a telefonján.

1. Mi az, amit 5 másodperc után nem ért?
2. Mi az, amit bármelyik másik cég is leírhatna magáról?
3. Milyen kérdése marad, ami miatt nem hív fel?

Ne dicsérj. Mindháromra adj konkrét javítást.

[ide a szöveg]` },
    ] },

    { t: "h2", text: "Mit kell kötelezően kitenni?" },
    { t: "p", text: "Ezt az AI nem szokta magától megcsinálni. Az [elektronikus kereskedelmi törvény](https://net.jogtar.hu/jogszabaly?docid=a0100108.tv) 4. §-a szerint egy céges oldalon könnyen megtalálhatónak kell lennie:" },
    { t: "ul", items: [
      "a neved vagy a cég neve, és a székhely (ha nincs, a lakcím),",
      "elérhetőség, főleg egy rendszeresen nézett e-mail-cím,",
      "a nyilvántartó bíróság vagy hatóság, és a nyilvántartási számod,",
      "az adószámod, ha ÁFA-alany vagy,",
      "engedélyhez kötött tevékenységnél az engedélyező hatóság és a szám, szabályozott szakmánál a kamara és a képesítés,",
      "a tárhelyszolgáltató neve, címe és e-mail-címe.",
    ] },
    { t: "p", text: "Ha van kapcsolati űrlap, adatkezelési tájékoztató is kell. Ez általános ismertető, nem jogi tanács: ha bizonytalan vagy, kérdezz meg egy ügyvédet." },

    { t: "h2", text: "Bünteti a Google az AI-val írt oldalt?" },
    { t: "p", text: "Önmagában azért nem, mert AI írta. A Google azt bünteti, ha valaki tömegesen gyárt értéktelen oldalakat, hogy a keresőben előrébb kerüljön." },
    { t: "p", text: "A gond inkább az, hogy a nyers AI-szöveg pont olyan, mint a többi száz cégé. Attól nem büntetnek meg, csak nem emlékszik rád senki." },
    { t: "tip", text: "Egy saját fotó egy valódi tetőről, két mondattal arról, mi volt a nehéz benne, többet ér, mint egy oldalnyi szép szöveg." },

    { t: "h2", text: "Mikor nem éri meg magad csinálni?" },
    { t: "table", head: ["Csináld magad, ha…", "Kérj segítséget, ha…"], rows: [
      ["Főleg ajánlásból élsz, és csak kell egy cím, amit megnézhetnek", "A weboldalról akarsz új ügyfeleket szerezni"],
      ["Egy-két szolgáltatásod van", "Több szakma, több város, sok referencia"],
      ["Van egy szabad hétvégéd, és nem bánod a pepecselést", "Egy hétvégéd többet hoz a munkán, mint amibe az oldal kerül"],
      ["Elég egy telefonszám és egy űrlap", "Árajánló, időpontfoglalás vagy más rendszer is kell mellé"],
    ] },
    { t: "p", text: "A leggyakoribb rossz vége nem az, hogy csúnya lesz. Hanem az, hogy nyolcvan százalékig elkészül, és ott marad. Adj neki egy határidőt: ha két hétvége alatt nincs kint, add oda valakinek." },
    { t: "note", title: "Két út, ha elakadtál", text: "**Megcsinálom helyetted:** nézd meg, [milyen oldalakat készítek kivitelezőknek](/hu/services/website-design), és [mi készült már el](/hu/case-studies). **Magad csinálod, de kell egy külső szem:** [küldd el a linket](/hu/contact), és megírom, mi az a három dolog, amit elsőként javítanék rajta. Ez ingyen van." },
  ],
  faq: [
    { q: "Melyik AI a legjobb weboldalkészítésre?", a: "Szerintem messze a Claude: azzal lehet a legprofibb oldalt csinálni, de kell hozzá egy kis szakértelem. A ChatGPT és a Gemini egyszerűbb, és egy bemutatkozó oldalhoz elég. A Lovable a legkönnyebb, de az eredménye nagyon AI-szerű, ezért nem ajánlom, és ma már a Wixet sem." },
    { q: "Lehet ingyen weboldalt készíteni AI-val?", a: "Igen, a Wix és a Lovable ingyenes csomagjával is ki lehet tenni egy oldalt. Az ingyenes változatnál viszont nem a saját domained lesz a cím, és a Wixnél a szolgáltató felirata is látszik. Céges oldalhoz a saját domain miatt fizetős csomag kell." },
    { q: "Mennyi idő alatt készül el egy AI-val csinált weboldal?", a: "Az első változat akár egy óra. Az, hogy a te cégedről szóljon, inkább egy hétvége: a fotók, a szolgáltatások és a szövegek átírása viszi el az időt, nem a program." },
    { q: "Rosszabb helyre kerül a Google-ben, ha AI írta a szöveget?", a: "Azért nem, mert AI írta. A Google a tömegesen gyártott, értéktelen tartalmat szűri. Ha a szöveg konkrét, igaz és a te munkáidról szól, nincs vele gond." },
    { q: "Kell weboldal, ha van Facebook-oldalam?", a: "Ha csak ajánlásból élsz, elmehetsz nélküle. De aki Google-ben keres, vagy AI-tól kérdez kivitelezőt, az a Facebook-oldaladat kisebb eséllyel találja meg, és a weboldal a tiéd marad akkor is, ha a Facebook változtat valamin." },
  ],
};
