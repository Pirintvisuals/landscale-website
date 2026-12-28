import type { Article } from "@/content/tudastar";

/*
 * State of the rules on 2026-12-28. Sources:
 * - 298/2026. (X. 27.) Korm. rendelet (njt.jog.gov.hu), text in force from 2026-11-17, read directly.
 *   Used: 1. § (building or buying), 2. § (bekerülési költség, hasznos alapterület, új lakás), 4., 11., 12. §,
 *   14. § (100 M / 150 M, budget accepted), 15. § (1.5 M/m2), 16. § (permit), 23. § (70% invoices),
 *   24. § (invoice rules, 6 months), 25. §, 31.-32. § (50 M, 25 years, 3% / 5%), 35. § (10%),
 *   41.-42. § (60 days), 47. § (payout by completion, afterwards; 30% advance; own money first).
 * - Planned renovation programme: wekerle.kormany.hu (preliminary, no decree found).
 * Practical advice (payment schedule, VAT wording, extra work) is ours, not from the decree.
 * Example numbers are made up: 90 M / 120 m2 = 750 000 Ft/m2; 70% of 20 M = 14 M.
 */
export const wekerlePlusz: Article = {
  slug: "wekerle-plusz-kivitelezoknek",
  title: "Wekerle Plusz kivitelezőknek: mit kér a bank, és mikor jön a pénz?",
  metaTitle: "Wekerle Plusz kivitelezőknek: számla, ütemezés",
  description:
    "Wekerle Plusz hitelből építkezik a megrendelőd? Milyen költségvetés és számla kell tőled, mikor fizet a bank, és hogyan igazítsd hozzá a fizetési ütemet.",
  excerpt:
    "A bank utólag, a készültség szerint fizet, és számlákat kér. Megmutatjuk, mit jelent ez az ajánlatodban és a szerződésedben.",
  keywords: [
    "wekerle plusz kivitelezőknek",
    "wekerle plusz építés",
    "wekerle plusz számla",
    "wekerle plusz költségvetés",
    "wekerle plusz folyósítás készültségi fok",
    "wekerle plusz felújítás",
  ],
  published: "2026-12-28",
  updated: "2026-12-28",
  readMinutes: 7,
  tldr: [
    "A Wekerle Plusz új ház építésére is felvehető: legfeljebb 50 millió Ft, legfeljebb 3% kamat, legfeljebb 25 év.",
    "Építésnél a bank alaphelyzetben utólag, a készültség szerint fizet. Az induláshoz a megrendelő saját pénze kell.",
    "Minden részlet előtt számlákat kell bemutatni, az adott készültséghez tartozó költség legalább 70%-áról.",
    "Felújításra ez a hitel nem való. A tervezett energetikai felújítási program egy másik dolog.",
  ],
  body: [
    { t: "p", text: "Ez a cikk a 2026. december 28-i állapotot mutatja. Az alapja a [298/2026. kormányrendelet](https://njt.jog.gov.hu/jogszabaly/2026-298-20-22). A hitelről mindig a bank dönt, ezért a megrendelőd a saját bankjánál kérdezzen rá a részletekre." },

    { t: "h2", text: "A legfontosabb számok építésnél" },
    { t: "table", head: ["Kérdés", "Mit mond a rendelet?"], rows: [
      ["Mekkora a hitel?", "Legfeljebb 50 millió Ft"],
      ["Mennyi a kamat?", "Új lakásnál legfeljebb 3%, használtnál legfeljebb 5%"],
      ["Milyen hosszú?", "Legfeljebb 25 év"],
      ["Mennyi önerő kell?", "Legalább 10%, megfelelő pótfedezettel lehet kivétel"],
      ["Mennyibe kerülhet a családi ház?", "Legfeljebb bruttó 150 millió Ft lehet a bekerülési költség"],
      ["Mennyi lehet egy négyzetméter?", "Legfeljebb bruttó 1,5 millió Ft a hasznos alapterületre számolva"],
      ["Mennyi idő alatt dönt a bank?", "Építésnél 60 nap, a hiánypótlás ideje ezen felül van"],
    ] },
    { t: "p", text: "A hitelt 18 és 45 év közötti igénylők kérhetik, az első saját lakásukhoz. Vannak kivételek, például ha a korábbi lakás legfeljebb 30 millió forintot ért." },

    { t: "h2", text: "Mire jó, és mire nem?" },
    { t: "ul", items: [
      "Jó: új családi ház építésére, vagy lakás és ház vásárlására.",
      "Jó: olyan új házra, ami meglévő alapra épül, ha szakértői vélemény szerint az alap felhasználható.",
      "Nem erre való: felújításra vagy meglévő épület átalakítására. A rendelet szerint új lakás az, ami az alapozástól kezdve újonnan épül.",
    ] },

    { t: "h2", text: "Mit kér a bank, amiben te is benne vagy?" },
    { t: "h3", text: "1. Költségvetést" },
    { t: "p", text: "A megrendelő csak akkor köthet hitelszerződést, ha a bank elfogadta az építési költségvetést. Ez legtöbbször a te ajánlatodból készül. Egy egysoros végösszeg ide kevés." },
    { t: "p", text: "Két tétel nem számít bele a bekerülési költségbe: a telek ára, valamint a beépített és a szabadon álló berendezési tárgyak. Ezeket tedd külön sorba. A tervezés, az engedélyezés, a műszaki ellenőrzés, a földmunka és a közműbekötés viszont beleszámíthat." },
    { t: "p", text: "Hogy mi legyen egy rendes ajánlatban, azt a [kivitelezői árajánlat tartalmáról](/hu/tudastar/kivitelezoi-arajanlat-tartalma) szóló cikkben szedtük össze." },
    { t: "h3", text: "2. Engedélyt" },
    { t: "p", text: "A hitel végleges építési engedéllyel, vagy egyszerű bejelentésnél az arról szóló igazolással kérhető. Ha a megrendelőnél még csak vázlatterv van, a hitel is messzebb van." },
    { t: "h3", text: "3. Számlákat" },
    { t: "p", text: "Minden részlet előtt számlák kellenek, az addig elért készültséghez tartozó költség legalább 70%-áról. A megrendelő egy összesítőt is ad mellé." },
    { t: "ul", items: [
      "A számla a megrendelő nevére szóljon.",
      "Aki kiállítja, legyen működő adóalany, amikor a számlát beadják a banknak.",
      "A számla legfeljebb 6 hónappal lehet korábbi, mint az építési engedély.",
      "Ha a banknak kétsége van, megkérdezheti az adóhivatalt.",
    ] },
    { t: "tip", text: "Az építő cégben a megrendelőnek nem lehet része, és a cég tulajdonosa nem lehet a közeli hozzátartozója vagy élettársa. Magánszemélyként vagy egyéni vállalkozóként sem építhetsz így a gyerekednek vagy a testvérednek. Ezt a megrendelőnek írásban kell vállalnia." },

    { t: "h2", text: "Mikor jön a pénz?" },
    { t: "p", text: "Ez a rész érint téged a legjobban. A sorrend építésnél:" },
    { t: "steps", items: [
      { title: "Először a saját pénz megy el", text: "A bank akkor kezd fizetni, ha a megrendelő az önerejét már beépítette. Ha más, nem támogatott hitel is van, az vagy előbb, vagy egyszerre jön." },
      { title: "Elkészül egy szakasz", text: "Te elvégzed a munkát, és kiállítod a számlát." },
      { title: "A bank ellenőriz", text: "A helyszínen megnézi, meddig jutott az építkezés, és átnézi a számlákat." },
      { title: "Megjön a részlet", text: "A készültséggel arányos összeg, utólag." },
      { title: "Az utolsó részlet a végén jön", text: "Csak akkor, ha a megrendelő bemutatta a használatbavételi engedélyt vagy az azt helyettesítő igazolást, és a bank lakhatónak találta a házat." },
    ] },
    { t: "p", text: "Egy kivétel van: a megrendelő kérheti, hogy a bank előre fizessen. Ehhez másik fedezet kell, és az első részlet legfeljebb a hitel 30%-a lehet." },

    { t: "h2", text: "Kitalált példa" },
    { t: "p", text: "Egy 120 m² hasznos alapterületű ház bekerülési költsége bruttó 90 millió Ft. A számok csak a számolást mutatják, nem árak." },
    { t: "table", head: ["Mit nézünk?", "Számolás", "Eredmény"], rows: [
      ["Négyzetméterár", "90 000 000 / 120", "750 000 Ft, a határ alatt van"],
      ["Hitel legfeljebb", "–", "50 millió Ft"],
      ["Más forrásból kell", "90 – 50", "40 millió Ft, és ez megy el először"],
      ["Számla az első részlethez, ha 20 millió Ft értékű munka készült el", "20 millió × 70%", "legalább 14 millió Ft"],
    ] },
    { t: "p", text: "A hasznos alapterületbe a terasznak, az erkélynek és a loggiának csak a fele számít. A garázs és a pince nem számít bele. Ha a tervből számolod, erre figyelj." },

    { t: "h2", text: "Hogyan igazítsd hozzá a szerződést?" },
    { t: "p", text: "Ez már a mi gyakorlati tanácsunk, nem a rendelet szövege." },
    { t: "ul", items: [
      "Olyan szakaszokra bontsd a fizetést, amiket a bank is elfogad. A megrendelő kérje el a bank szakaszait, mielőtt aláírtok.",
      "Írd le, mikor kell fizetni, ha a bank késik. Az nem jó, hogy „ha megjön a hitel”, mert azt te nem tudod befolyásolni.",
      "Az anyagelőleget a megrendelő saját pénzéből kérd, ne a hitelre várj vele.",
      "Az utolsó részlet későn jön. Ezért ne hagyj nagy összeget a végére.",
      "A pótmunkát külön, írásban rendezzétek. A hitel az elfogadott költségvetéshez igazodik, ezért ne számíts arra, hogy a plusz költséget is fedezi.",
    ] },
    { t: "p", text: "A pótmunka és a többletmunka közti különbségről [itt írtunk](/hu/tudastar/potmunka-vs-tobbletmunka). Ezzel pedig gyorsan megírhatod a pótmunkáról szóló levelet:" },
    { t: "tool", tool: "potmunka" },

    { t: "h2", text: "Másolható levél a megrendelőnek" },
    { t: "template", title: "Mielőtt szerződünk: kérdések a hitelről", text: `Tárgy: Wekerle Plusz, kérdések a szerződés előtt

Szia [Név]!

Mielőtt véglegesítjük a szerződést, kérlek, kérdezd meg a bankodtól ezeket:

1. Milyen formában kérik a költségvetést?
2. Hány részletben fizetnek, és melyik szakasz után?
3. Mennyi idő telik el a helyszíni szemle és az utalás között?
4. Mekkora önerőnek kell elfogynia az első részlet előtt?
5. Kell valami különleges dolog a számláimra?

A válaszok alapján a fizetési ütemet hozzáigazítom a bank szakaszaihoz.

Üdv,
[Neved]` },

    { t: "h2", text: "Mi a helyzet a felújítással?" },
    { t: "p", text: "Külön program készül a családi házak energetikai felújítására. A név hasonló, ezért a megrendelők könnyen összekeverik a kettőt." },
    { t: "table", head: ["", "Wekerle Plusz hitel", "Energetikai felújítási program"], rows: [
      ["Mire jó?", "Új ház építése, lakás vagy ház vásárlása", "Meglévő családi ház felújítása"],
      ["Hol tart?", "Már elérhető", "A tervek szerint 2027 februárjában indul"],
      ["Mekkora összeg?", "Legfeljebb 50 millió Ft hitel", "A tervek szerint legfeljebb 15 millió Ft"],
      ["Van benne támogatás?", "Az állam a kamatból fizet egy részt", "A tervek szerint 30–50% vissza nem térítendő rész"],
      ["Van életkori határ?", "18–45 év", "A tervek szerint nincs"],
    ], caption: "A felújítási program adatai előzetesek. Forrás: wekerle.kormany.hu" },
    { t: "p", text: "A felújítási programról kormányrendeletet 2026. december 28-án még nem találtunk. Addig ne ígérj támogatást a megrendelőnek, és ne árazz úgy, mintha már biztos lenne. Hogy mire készülhetsz előre, azt az [évkezdő ellenőrzőlistában](/hu/tudastar/evkezdo-ellenorzolista-kivitelezoknek) találod." },

    { t: "note", title: "Felújítással foglalkozol?", text: "Erről a programról az [AronDigital](https://www.arondigital.co/hu/#wekerle) tud többet mondani. Ez egy tőlünk független cég, Áron vezeti. Az oldalán összeszedte a program tervezett feltételeit. Abban segít a kivitelezőknek, hogy a támogatás iránt érdeklődők őket találják meg. A támogatás igénylését nem ő intézi." },

    { t: "h2", text: "Ellenőrzőlista aláírás előtt" },
    { t: "checklist", id: "wekerle-plusz", title: "Wekerle Pluszból épül a ház", items: [
      "Megvan az építési engedély vagy az egyszerű bejelentés igazolása.",
      "A költségvetés tételes, és külön sorban van benne a berendezés.",
      "A négyzetméterár bruttó 1,5 millió Ft alatt van.",
      "Tudom, hány részletben és mikor fizet a bank.",
      "Tudom, miből fizeti a megrendelő az első szakaszt.",
      "A szerződésben benne van, mi történik, ha a bank késik.",
      "A számlák a megrendelő nevére szólnak.",
      "Nem vagyok a megrendelő közeli hozzátartozója vagy élettársa, és neki nincs része a cégemben.",
    ] },
    { t: "note", title: "Tételes költségvetés kell a bankhoz?", text: "A [Tervolvasó](/hu/tervolvaso) a tervekből készít mennyiségeket, a [kiírás-ellenőrzés](/hu/kiiras-ellenorzes) pedig megkeresi, mi hiányzik. Küldj egy projektet, és [ingyen kipróbálhatod](/hu/ingyenes-proba). Az eredményt nézd át, mielőtt a megrendelőnek adod." },
  ],
  faq: [
    { q: "Lehet Wekerle Pluszból családi házat építeni?", a: "Igen. Új családi ház építésére legfeljebb 50 millió Ft vehető fel, legfeljebb 3%-os kamattal. A bekerülési költség legfeljebb bruttó 150 millió Ft, négyzetméterenként pedig legfeljebb bruttó 1,5 millió Ft lehet." },
    { q: "Használható a Wekerle Plusz felújításra?", a: "Nem erre való. A kölcsön építésre vagy vásárlásra vehető igénybe. Az energetikai felújításra külön program készül, ami a tervek szerint 2027 februárjában indul." },
    { q: "Mikor fizet a bank építkezésnél?", a: "Alaphelyzetben utólag, a készültséggel arányosan. Előtte a megrendelőnek el kell költenie a saját pénzét. Az utolsó részlet a használatbavételi engedély vagy az azt helyettesítő igazolás bemutatása után jön." },
    { q: "Mennyi számlát kell bemutatni?", a: "Az adott készültséghez tartozó, a bank által elfogadott költség legalább 70%-áról kell számla a megrendelő nevére, és egy összesítő is kell hozzá." },
    { q: "Építhetek a családtagomnak Wekerle Pluszból?", a: "Közeli hozzátartozónak vagy élettársnak nem, ha te vagy a kivitelező, vagy tiéd a kivitelező cég. A rendelet ezt kizárja. Kétség esetén a bank tud választ adni." },
  ],
};
