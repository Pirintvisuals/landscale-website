import type { Article } from "@/content/tudastar";

/** The introduction to assistants; ai-asszisztens-rossz-ar.ts is the follow-up. Prices in the example are made up and labelled so. */
export const aiAsszisztensKivitelezoknek: Article = {
  slug: "ai-asszisztens-kivitelezoknek",
  title: "AI-asszisztens kivitelezőknek: mit csinál, kinek éri meg, és mi kell hozzá?",
  metaTitle: "AI-asszisztens kivitelezőknek: mit tud, kinek éri meg?",
  description: "Az AI-asszisztens a weboldaladon válaszol az érdeklődőnek, kikérdezi, és induló árat mond, amíg te dolgozol. Mit tud, mit nem, kinek éri meg, és hogyan vezesd be.",
  excerpt: "Este tízkor is válaszol az érdeklődőnek, kikérdezi, és reggelre ott van nálad minden adata. Mit tud, mit nem, és kinek nem éri meg.",
  keywords: ["AI asszisztens kivitelezőknek", "AI asszisztens weboldalra", "chatbot kivitelezőknek", "AI árajánló asszisztens", "AI recepciós", "automatikus árajánlat weboldalon"],
  published: "2026-12-28",
  updated: "2026-12-28",
  readMinutes: 7,
  tldr: [
    "Az AI-asszisztens egy beszélgetőablak a weboldaladon. Megkérdezi az érdeklődőt, mit szeretne, induló árat mond, és elkéri a számát.",
    "Nem helyetted dolgozik, hanem amikor te nem érsz rá: munka közben, este, hétvégén.",
    "Akkor éri meg, ha rendszeresen jön érdeklődő, és van néhány munkád, aminek meg tudod mondani az induló árát.",
    "Nem váltja ki a felmérést, és nem ad végleges ajánlatot. Ha valaki ezt ígéri, ne vedd meg.",
  ],
  body: [
    { t: "p", text: "Délután kettő, a tetőn állsz, és csörög a telefon. Nem veszed fel. Este visszahívod, és kiderül, hogy a másik cég már ajánlatot is küldött." },
    { t: "p", text: "Ezt nem lehet azzal megoldani, hogy többet telefonálsz. Egy részét viszont ki lehet adni, és erre való az AI-asszisztens." },

    { t: "h2", text: "Mi az az AI-asszisztens?" },
    { t: "p", text: "Egy beszélgetőablak a weboldaladon. Az érdeklődő beírja, mit szeretne, az asszisztens pedig magyarul, rendes mondatokban válaszol, és visszakérdez." },
    { t: "p", text: "Nem ugyanaz, mint a ChatGPT. A ChatGPT mindenről beszél, de rólad semmit nem tud. Az asszisztenst a te cégedre állítják be: a te munkáidra, a te áraidra és arra, hogy meddig mész el dolgozni." },
    { t: "table", head: ["", "Kapcsolati űrlap", "AI-asszisztens"], rows: [
      ["Mit kapsz reggel?", "„Fürdőfelújítás érdekelne, mennyi?”", "Méret, cím, mit cserélnének, mikorra, fotó, telefonszám"],
      ["Mit kap az ügyfél?", "„Köszönjük, hamarosan jelentkezünk”", "Azonnal választ és egy induló árat"],
      ["Ki szűr?", "Te, telefonon", "Az első kör már megvolt, mire felhívod"],
    ] },

    { t: "h2", text: "Hogy néz ki egy beszélgetés?" },
    { t: "p", text: "Kitalált példa, kitalált árral. Este tíz, valaki a telefonjáról nézi az oldaladat:" },
    { t: "template", title: "Példa: fürdőszoba-felújítás", text: `Ügyfél: Jó estét, mennyibe kerül egy fürdőszoba felújítása?

Asszisztens: Jó estét! A cég AI-asszisztense vagyok. Pár kérdés, és tudok mondani egy induló árat. Nagyjából mekkora a fürdő? Elég annyi is, hogy kicsi, közepes vagy nagy.

Ügyfél: kicsi, olyan 4-5 nm

Asszisztens: Köszönöm. A csövek is cserére szorulnak, vagy csak a burkolat és a szaniterek? Ha nem tudja, az sem baj.

Ügyfél: nem tudom, 80-as évekbeli panel

Asszisztens: Akkor ezt a felmérésen nézzük meg. Egy ekkora fürdő munkadíja nálunk 1,2 millió forinttól indul. Ebben nincs benne a csempe, a szaniter és a sittszállítás. Ha megadja a számát, holnap délelőtt visszahívjuk.` },
    { t: "p", text: "Három dolog történt. Az ügyfél nem várt reggelig. Megtudta, honnan indul az ár, tehát ha így is megadja a számát, komolyan gondolja. Te pedig nem nulláról kezded a hívást." },

    { t: "h2", text: "Mit lehet rábízni?" },
    { t: "ul", items: [
      "Az ismétlődő kérdéseket: hol dolgoztok, mikor tudtok kezdeni, mennyi a garancia.",
      "Az első kikérdezést: mekkora, hol, mikorra, van-e terv vagy fotó.",
      "Az induló árat azoknál a munkáknál, ahol te is fejből rávágod.",
      "Az udvarias nemet: ha túl messze van, vagy nem vállaltok olyat.",
      "Időpontfoglalást felmérésre, ha össze van kötve a naptáraddal.",
    ] },
    { t: "p", text: "Ha nálad nem a weboldalon, hanem telefonon jönnek az emberek, arra is van megoldás: az [AI-recepciós](/hu/services/ai-receptionist) a hívást veszi fel." },

    { t: "h2", text: "Mit ne bízz rá?" },
    { t: "ul", items: [
      "Végleges árat és határidőt. Ezt te mondod ki, felmérés vagy terv után.",
      "Alkudozást.",
      "Reklamációt. Akinek beázik a teteje, az emberrel akar beszélni, és igaza van.",
      "Egész ház költségvetését. Ahhoz terv kell és mennyiségek, arra egy másik program való, a [Tervolvasó](/hu/tervolvaso).",
    ] },
    { t: "tip", text: "Az asszisztens nem a munkát nyeri meg helyetted. Azt éri el, hogy legyen kihez kimenned." },

    { t: "h2", text: "Kinek éri meg, és kinek nem?" },
    { t: "table", head: ["Megéri, ha…", "Még ne, ha…"], rows: [
      ["Hetente többen is írnak vagy hívnak, és nem mindenkire jut időd", "Havonta pár érdeklődőd van. Előbb legyen kinek válaszolnia"],
      ["Van 3–10 gyakori munkád, amihez tudsz induló árat", "Minden munkád teljesen egyedi"],
      ["Sok a „csak érdeklődöm” hívás", "Csak ajánlásból jönnek, és mindet ismered"],
      ["Van weboldalad, amit meg is néznek", "Nincs weboldalad. [Azzal kezdd](/hu/tudastar/weboldal-keszitese-ai-val-kivitelezonek)"],
    ] },
    { t: "p", text: "Tipikusan jó helyen van fürdő- és lakásfelújításnál, klímánál, fűtésnél, kazánnál, tetőjavításnál. Családi ház generálkivitelezésénél árat ne mondjon, de a kikérdezésre ott is jó." },
    { t: "p", text: "Nem tudod, mennyit viszel el feleslegesen felméréssel és ajánlattal? [Itt egy kalkulátor, ami kiszámolja](/hu/tudastar/mennyibe-kerul-egy-ingyenes-arajanlat)." },

    { t: "h2", text: "Mit kérdezzen a te szakmádban?" },
    { t: "p", text: "Az a szabály, hogy csak olyat, amire az ügyfél a kanapéról is tud válaszolni." },
    { t: "table", head: ["Munka", "Ezt kérdezze", "Ezt ne"], rows: [
      ["Fürdőszoba", "Kicsi, közepes vagy nagy? Mikor épült a ház? Fotó", "Hány méter cső kell, milyen a szigetelés"],
      ["Klíma", "Hány szobába? Hányadik emelet? Hova kerülne a kültéri?", "Csőhossz, idomok száma"],
      ["Tető", "Javítás vagy csere? Hány szintes a ház? Fotó az utcáról", "Hajlásszög, szarufatávolság"],
      ["Festés", "Hány szoba? Üres vagy bútorozott?", "Falfelület négyzetméterben"],
    ] },

    { t: "h2", text: "Mi kell hozzá tőled?" },
    { t: "checklist", id: "ai-asszisztens-elokeszites", title: "Ezt készítsd elő", items: [
      "A 3–10 leggyakoribb munkád, mindegyikhez egy induló ár.",
      "Mindegyikhez az is, hogy mi nincs benne az árban.",
      "A tíz kérdés, amit minden ügyfél feltesz, a te válaszaiddal.",
      "Hol dolgozol, és mi az a munka, amit nem vállalsz.",
      "Kihez menjen a megkeresés: e-mail-cím vagy telefonszám.",
      "Egy ember, aki negyedévente átnézi az árakat.",
    ] },
    { t: "p", text: "Az utolsó a legfontosabb. [Egy klímaszerelő pont ezért szüntette meg a saját kalkulátorát](/hu/tudastar/kivitelezok-kifogasai-ai-ellen): nem volt ideje frissíteni." },

    { t: "h2", text: "Hogyan vezesd be?" },
    { t: "steps", items: [
      { title: "Egy munkával kezdd", text: "Azzal, amiből a legtöbb megkeresés jön. Ne az összeset akard egyszerre." },
      { title: "Teszteld magadon", text: "Írj neki úgy, mint a legnehezebb ügyfeled. [Itt van tíz kérdés hozzá](/hu/tudastar/ai-asszisztens-rossz-arat-mond)." },
      { title: "Olvasd el az első hónap beszélgetéseit", text: "Ott látod, mit kérdeznek valójában, és hol akad el." },
      { title: "Utána bővítsd", text: "Ha az első munkánál bevált, jöhet a második. Ha nem, kevés idő ment rá." },
    ] },

    { t: "h2", text: "És ha rosszat mond?" },
    { t: "p", text: "Jogos kérdés, mert te felelsz érte. Röviden: ne találhasson ki árat, a számolást képlet végezze, és legyen kész mondata arra, amit nem tud. A részletek egy külön cikkben vannak: [mi van, ha az AI-asszisztens rossz árat mond az ügyfelemnek?](/hu/tudastar/ai-asszisztens-rossz-arat-mond)" },

    { t: "note", title: "Nézd meg a saját munkáidon", text: "Ilyen asszisztenseket építek kivitelezőknek, és több már élesben fut: [itt vannak a munkáim](/hu/case-studies). Mindegyik a cég saját áraival és kérdéseivel dolgozik. [Kérj ingyenes bemutatót](/hu/services/ai-estimator), és megmutatom, hogyan nézne ki a tiéd. Ha úgy látom, hogy neked még nem éri meg, azt is megmondom." },
  ],
  faq: [
    { q: "Mi a különbség a chatbot és az AI-asszisztens között?", a: "A régi chatbot gombokból és előre megírt válaszokból áll. Az AI-asszisztens megérti a szabadon beírt mondatot is, elgépelve, ékezet nélkül, és arra kérdez vissza, ami az adott munkához kell." },
    { q: "Ad az AI-asszisztens végleges árajánlatot?", a: "Nem, és ne is adjon. Induló árat mond a te árlistádból, és hozzáteszi, mi nincs benne. A végleges ajánlatot te adod, felmérés vagy terv alapján, írásban." },
    { q: "Kell hozzá új weboldal?", a: "Nem. Az asszisztens a meglévő oldaladra is felkerülhet. Új oldal akkor kell, ha a mostani telefonon használhatatlan, vagy senki nem látogatja." },
    { q: "Nem riasztja el az ügyfeleket, hogy géppel beszélnek?", a: "Mondja meg az elején, hogy AI, és legyen mindig ott a telefonszámod is. Így az választ, aki ír: aki emberrel akar beszélni, felhív, aki este tízkor gyors választ szeretne, az megkapja." },
    { q: "Mennyi időm megy el vele havonta?", a: "Az első hónapban több, mert érdemes elolvasni a beszélgetéseket. Utána az árak negyedéves átnézése marad, meg az, ha új munkát veszel fel a kínálatodba." },
  ],
};
