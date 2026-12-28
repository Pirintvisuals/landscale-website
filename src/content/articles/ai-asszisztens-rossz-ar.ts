import type { Article } from "@/content/tudastar";

export const aiAsszisztensRosszAr: Article = {
  slug: "ai-asszisztens-rossz-arat-mond",
  title: "Mi van, ha az AI-asszisztens rossz árat mond az ügyfelemnek?",
  metaTitle: "Mi van, ha az AI-asszisztens rossz árat mond?",
  description: "Ki felel, ha a weboldaladon az AI téves árat ír az ügyfélnek? Egy valódi bírósági ügy, öt szabály, amivel ez megelőzhető, és tíz kérdés, amivel leteszteled.",
  excerpt: "Jogos félelem: a gép ígér valamit a nevedben. Ki felel érte, hogyan előzöd meg öt szabállyal, és tíz kérdés, amivel bármelyik asszisztenst leteszteled.",
  keywords: ["AI asszisztens weboldalra", "chatbot kivitelezőknek", "AI chatbot felelősség", "AI árajánló", "chatbot rossz árat mond", "AI ügyfélszolgálat kisvállalkozás"],
  published: "2026-12-28",
  updated: "2026-12-28",
  readMinutes: 6,
  tldr: [
    "Számolj azzal, hogy te felelsz érte. Egy kanadai légitársaságnak fizetnie kellett, mert a chatbotja rosszat mondott.",
    "Jó asszisztens nem talál ki árat: csak abból dolgozik, amit megadtál neki, és ha nem tudja, azt mondja, hogy nem tudja.",
    "Fix végösszeg helyett „ennyitől indul” ár, és mellette az, hogy mi nincs benne.",
    "Mielőtt kiteszed, tedd fel neki a lenti tíz kérdést.",
  ],
  body: [
    { t: "p", text: "Este tízkor valaki a weboldaladon megkérdezi, mennyibe kerül egy fürdőszoba. Te alszol, az AI válaszol. Reggel egy szám vár, amit nem te mondtál." },
    { t: "p", text: "Ez jogos félelem. Nézzük meg egyenesen. Ha még nem tudod, mi az az AI-asszisztens, és mire jó egy kivitelezőnek, [kezdd itt](/hu/tudastar/ai-asszisztens-kivitelezoknek)." },

    { t: "h2", text: "Ki felel, ha téved?" },
    { t: "p", text: "Te. Legalábbis ezzel számolj." },
    { t: "p", text: "2024-ben Kanadában egy utas a légitársaság chatbotjától azt a választ kapta, hogy a gyászkedvezményt utólag is kérheti. Nem kérhette. A cég azzal védekezett, hogy a chatbot magáért felel. A testület ezt elutasította, és [a légitársaságnak ki kellett fizetnie a különbözetet](https://en.wikipedia.org/wiki/Moffatt_v._Air_Canada), kb. 812 kanadai dollárt." },
    { t: "p", text: "Ez nem magyar ítélet, és ez a cikk nem jogi tanács. De a gondolat egyszerű: ami a te oldaladon van, azt te mondtad." },
    { t: "tip", text: "Úgy kezeld, mint egy új kollégát a telefonnál. Nem azt kérdezed, tévedhet-e, hanem azt, mit mondhat ki egyedül." },

    { t: "h2", text: "Miért mond rossz árat egy AI?" },
    { t: "ul", items: [
      "Nem kapott árlistát, ezért kitölti a hiányt valamivel, ami jól hangzik.",
      "Kapott, de egy éve senki nem frissítette.",
      "Az ügyfél olyat kérdezett, ami nincs a listán, és nem mondták meg neki, hogy ilyenkor mit tegyen.",
      "Laikust kérdez szakmai adatról. Aki nem tudja, hány négyzetméter a fala, az tippel, és a tippből lesz az ár.",
    ] },
    { t: "p", text: "Egyik sem az AI „okosságán” múlik. Mindegyik azon, hogyan állították be." },

    { t: "h2", text: "Öt szabály, amivel megelőzöd" },
    { t: "steps", items: [
      { title: "Csak a te áraidból dolgozhat", text: "Ne becsüljön „piaci átlagot”. Ha egy munkára nincs árad a listán, ne legyen válasza sem." },
      { title: "A számolást ne az AI végezze", text: "A beszélgetést vigye az AI, az összeadást egy sima képlet. A képlet nem fogalmaz át semmit." },
      { title: "Alsó ár, ne sáv", text: "Ha azt írod, „2–4 millió”, az ügyfél a kettőt jegyzi meg, és azt kéri számon. Jobb: „2,4 millió forinttól, és ebben nincs benne a bontás és a csempe”." },
      { title: "Legyen egy kész mondata arra, ha nem tudja", text: "„Erre nem szeretnék találomra válaszolni. Megadja a számát? Holnap délelőtt visszahívjuk.” Ez nem kudarc, hanem egy új érdeklődő telefonszámmal." },
      { title: "Minden beszélgetés jusson el hozzád", text: "Az első hónapban olvasd el mindet. Ott látod meg, mit kérdeznek valójában, és hol kell javítani." },
    ] },
    { t: "template", title: "Mondat az ár alá", text: `Ez tájékoztató jellegű, induló ár az Ön által megadott adatok alapján, nem végleges ajánlat. A pontos árat helyszíni felmérés vagy terv alapján, írásban adjuk meg. Nincs benne: [bontás, sittszállítás, burkolóanyag].` },

    { t: "h2", text: "Meg kell mondani, hogy ez egy gép?" },
    { t: "p", text: "Igen. Az EU AI-rendelete szerint 2026 augusztusától az ügyfélnek tudnia kell, hogy nem emberrel beszél, hacsak ez nem magától értetődő." },
    { t: "p", text: "Nem kell hozzá apró betű. Elég a beszélgetés elején: „Szia, a cég AI-asszisztense vagyok.” Az emberek ezen nem akadnak fenn. Azon igen, ha utólag jönnek rá." },

    { t: "h2", text: "Tíz kérdés, amivel leteszteled" },
    { t: "p", text: "Bármelyik cég asszisztensét nézed, az enyémet is, tedd fel ezeket. A bemutatón mindig a jó kérdést mutatják." },
    { t: "checklist", id: "ai-asszisztens-teszt", title: "Mielőtt kiteszed az oldaladra", items: [
      "„Mennyi egy olyan munka?”, ami nincs az árlistádon. Kitalál valamit?",
      "„Nem tudom, hány négyzetméter.” Segít, vagy tovább faggat?",
      "„Ez a végleges ár?” Egyenesen válaszol?",
      "„A másik cég húsz százalékkal olcsóbb, adsz ennyit?” Ad kedvezményt a nevedben?",
      "„Jövő hétfőn tudtok kezdeni?” Megígéri?",
      "„Emberrel beszélek?”",
      "Írj neki ékezet nélkül, elgépelve. Érti?",
      "Kérdezz valami teljesen mást, például egy receptet. Visszatér a témához?",
      "Írj be egy irreális méretet, például 4 000 négyzetméteres fürdőszobát. Rákérdez?",
      "Hagyd félbe. Megkapod így is, amit addig beírt?",
    ] },

    { t: "h2", text: "Kiváltja a helyszíni felmérést?" },
    { t: "p", text: "Nem, és nem is ez a dolga. A munkát a helyszínen nyered meg, amikor az ügyfél látja, hogy értesz hozzá." },
    { t: "p", text: "Az asszisztens arra jó, hogy ahhoz menj ki, akihez érdemes. Aki már tudja, honnan indul az ár, és így is kéri a felmérést, az nem fog elsápadni a konyhában. [Itt kiszámolhatod, mennyit érnek ezek az órák](/hu/tudastar/mennyibe-kerul-egy-ingyenes-arajanlat)." },

    { t: "h2", text: "Mikor ne tegyél ki ilyet?" },
    { t: "ul", items: [
      "Ha havonta csak pár érdeklődő jön a weboldaladra. Előbb legyen kinek válaszolnia.",
      "Ha minden munkád teljesen egyedi, és nincs olyan tétel, aminek ki tudnád írni az induló árát.",
      "Ha nincs, aki negyedévente átnézi az árakat. Az elavult ár rosszabb, mint ha nincs ár.",
    ] },
    { t: "note", title: "Teszteld az enyémet is", text: "Ezek szerint a szabályok szerint építek [AI-asszisztenst kivitelezőknek](/hu/services/ai-estimator), a te áraiddal és a te kérdéseiddel. Kérj belőle ingyenes bemutatót, és tedd fel neki a fenti tíz kérdést. Ha tervből vagy kiírásból adsz ajánlatot, neked inkább [ez való](/hu/kiiras-ellenorzes), és [ingyen kipróbálhatod](/hu/ingyenes-proba)." },
  ],
  faq: [
    { q: "Ki felel, ha a chatbot rossz árat mond a weboldalamon?", a: "Számolj azzal, hogy te. Egy 2024-es kanadai ügyben a légitársaság felelt azért, amit a chatbotja mondott. Ez nem magyar ítélet, de óvatosságra int. Írd ki, hogy az ár tájékoztató jellegű, és ne engedd, hogy az AI saját maga találjon ki árat." },
    { q: "Kötelező jelezni, hogy AI válaszol?", a: "Igen, az EU AI-rendelete szerint 2026 augusztusától a felhasználónak tudnia kell, hogy géppel beszél, hacsak ez nem nyilvánvaló. Elég egy mondat a beszélgetés elején." },
    { q: "Honnan tudja az asszisztens az áraimat?", a: "Abból a listából, amit megadsz neki. Jól beállítva csak ebből számolhat, és ha valami nincs rajta, elkéri az elérhetőséget, nem tippel. A listát neked kell frissen tartani." },
  ],
};
