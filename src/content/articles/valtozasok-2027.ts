import type { Article } from "@/content/tudastar";

/*
 * State of the rules on 2026-12-28. Sources:
 * - New kata: NAV 102. füzet (published 2026-12-18), read directly. 2026. évi LXXVI. törvény.
 * - Wages: kormany.hu (agreement); BDO (2026-12-17): the decree had not appeared yet.
 * - ÁFA limit 22 M, átalányadó 45%, 5% lakásáfa, eÁFA dates: cskik.hu, officina.hu, adozona.hu (secondary).
 * - Construction products: 108/2026. (VII. 17.) Korm. rendelet, via beton.hu (apply from 2027-01-01).
 * - Prices: KSH gyorstájékoztató, 2026. szeptember.
 * - Wekerle Plusz and the planned renovation programme: wekerle.kormany.hu.
 * Re-check the "Még nem végleges" table when the wage decree is published.
 * Kata example: 15% x 10 M = 1.5 M; minus 12 x 100 000 = 300 000 extra.
 */
export const valtozasok2027: Article = {
  slug: "valtozasok-2027-kivitelezoknek",
  title: "Mi változik 2027-ben a kivitelezőknek? Új kata, bérek, ÁFA, építési termékek",
  metaTitle: "Mi változik 2027-ben a kivitelezőknek?",
  description:
    "Új kata cégeknek is, 22 milliós ÁFA-határ, magasabb bérminimum, új szabály az építési termékekre. Mi dőlt el, és mi nem végleges még 2027-re?",
  excerpt:
    "Táblázatban, ami már eldőlt, és külön, ami még csak bejelentés. Az új kata kidolgozott példával, kivitelezői szemmel.",
  keywords: [
    "változások 2027 kivitelezőknek",
    "új kata 2027",
    "építőipar 2027 változások",
    "alanyi adómentesség 2027",
    "építési termék teljesítménynyilatkozat 2027",
    "bérminimum 2027 építőipar",
  ],
  published: "2026-12-28",
  updated: "2026-12-28",
  readMinutes: 6,
  tldr: [
    "Január 1-jétől van új kata, amivel cégnek is számlázhatsz. Ha már az év első napjától ezt akarod, december 31-ig kell bejelentened.",
    "Az alanyi ÁFA-mentesség határa 20 millióról 22 millió forintra nő.",
    "A megállapodás szerint a garantált bérminimum bruttó 396 000 Ft lesz. Az erről szóló kormányrendeletet a cikk írásakor még nem találtuk meg.",
    "Új szabályokat kell alkalmazni arra, milyen igazolással építhetsz be egy terméket.",
  ],
  body: [
    { t: "p", text: "Ez a cikk a 2026. december 28-i állapotot mutatja. Külön vettük, ami már eldőlt, és ami még csak megállapodás vagy bejelentés." },

    { t: "h2", text: "Ami már eldőlt" },
    { t: "table", head: ["Mi változik?", "Eddig", "2027-től", "Kit érint?"], rows: [
      ["Új kata", "Kata csak magánszemély ügyfelekkel", "Cégnek is számlázhatsz, havi 100 000 Ft (mellékállásban 50 000 Ft)", "Egyéni vállalkozók"],
      ["Alanyi ÁFA-mentesség határa", "20 millió Ft", "22 millió Ft", "Kisebb vállalkozások"],
      ["Átalányadó költséghányada", "45%", "Marad 45%, a tervezett 50% elmaradt", "Átalányadózók"],
      ["Új lakás 5%-os ÁFÁ-ja", "Határidős szabály", "Határidő nélkül marad", "Új lakást építők"],
      ["Építési termékek igazolása", "Régi szabályok", "Új előírásokat kell alkalmazni január 1-jétől", "Mindenki, aki anyagot épít be"],
      ["eÁFA", "Választható", "A legnagyobb adózóknak július 1-jétől kötelező, szinte mindenki másnak 2028-tól", "ÁFA-s cégek"],
    ], caption: "Az adózási döntés előtt kérdezd meg a könyvelődet: a te helyzetedet ő látja." },

    { t: "h2", text: "Ami még nem végleges" },
    { t: "table", head: ["Mi várható?", "Mit tudunk most?", "Mi hiányzik még?"], rows: [
      ["Minimálbér: bruttó 347 000 Ft", "Megállapodás van róla (2026: 322 800 Ft)", "A kihirdetett kormányrendelet"],
      ["Garantált bérminimum: bruttó 396 000 Ft", "Megállapodás van róla (2026: 373 200 Ft)", "A kihirdetett kormányrendelet"],
      ["Családi házak energetikai felújítása", "Tervezett indulás: február. Legfeljebb 15 millió Ft hitel, 30–50% támogatással", "A végleges feltételek"],
      ["Társasházak felújítási programja", "Tervezett indulás: március", "A végleges felhívás"],
    ] },
    { t: "p", text: "A béremelés az óradíjadat is megmozdítja. Erről külön cikk szól: [óradíj és ajánlati árak újraszámolása 2027-re](/hu/tudastar/oradij-es-ajanlati-arak-2027)." },

    { t: "h2", text: "Új kata: mit jelent egy kivitelezőnek?" },
    { t: "p", text: "A legfontosabb: az új katával cégnek is számlázhatsz. Vagyis alvállalkozóként is szóba jöhet. De négy szabályra figyelj." },
    { t: "steps", items: [
      { title: "22 millió Ft éves bevétel", text: "Az e feletti részre 40% különadót fizetsz. Ha nem egész évben vagy katás, a keret arányosan kisebb." },
      { title: "15% a céges bevételre", text: "Ezt csak akkor fizeted, ha a céges bevételed 15%-a több, mint az éves tételes adód. Főállásban, egész évre ez 8 millió Ft céges bevétel felett kezdődik." },
      { title: "50%-os szabály", text: "Ha az éves bevételed legalább fele ugyanattól a cégtől (és a hozzá kapcsolt cégektől) jön, a katád az év utolsó napjával megszűnik." },
      { title: "A saját munkáltatód", text: "Ha a mostani munkáltatódtól kapsz bevételt, vagy attól, akinél az elmúlt 24 hónapban dolgoztál, a katád megszűnik." },
    ] },
    { t: "tip", text: "Ha szinte csak egy fővállalkozónak dolgozol, az 50%-os szabály miatt ez a kata valószínűleg nem neked való. Ezt nézd meg először." },

    { t: "h3", text: "Példa: festő, aki cégeknek is dolgozik" },
    { t: "p", text: "Főállású, egész évben katás. Az éves bevétele 14 millió Ft, ebből 10 millió jön cégektől, több különbözőtől." },
    { t: "ul", items: [
      "Tételes adó: 12 × 100 000 = 1 200 000 Ft.",
      "A céges bevétel 15%-a: 1 500 000 Ft. Ez 300 000 Ft-tal több, mint a tételes adó, ezért ennyi a kiegészítő adó.",
      "22 millió alatt van, 40%-os adó nincs.",
      "Összesen: 1 500 000 Ft az évre.",
    ] },
    { t: "p", text: "Ez példa, nem ajánlás. Ha sok anyagot veszel és számlázol tovább, az átalányadó vagy a cég jobb lehet. Számoltasd ki a könyvelőddel." },

    { t: "h3", text: "Mi van, ha lekésed december 31-ét?" },
    { t: "p", text: "Év közben is átléphetsz, ha megfelelsz a feltételeknek. Ilyenkor a bejelentés utáni hónap első napjától leszel katás. A bejelentés a T101E nyomtatványon megy, a NAV [online kitöltőjében](https://onya.nav.gov.hu/)." },
    { t: "p", text: "A régi kata sem szűnik meg most: 2028 végéig maradhat, továbbra is csak magánszemély ügyfelekkel." },

    { t: "h2", text: "ÁFA: 22 millió a határ" },
    { t: "p", text: "Ha alanyi adómentes vagy, 2027-ben 22 millió forintig maradhatsz az. Ha most váltanál erre, a bejelentés határideje főszabály szerint december 31." },
    { t: "p", text: "A fordított ÁFA építőipari szabályainál nem találtunk 2027-es változást. Hogy mikor kell alkalmazni, azt itt írtuk le: [fordított ÁFA az építőiparban](/hu/tudastar/forditott-afa-epitoipar)." },

    { t: "h2", text: "Építési termékek: mivel igazold, amit beépítesz?" },
    { t: "p", text: "A 108/2026. kormányrendelet új előírásait 2027. január 1-jétől kell alkalmazni. A [Beton újság összefoglalója](https://www.beton.hu/modosultak-az-epitesi-termekek-betervezesere-es-beepitesere-vonatkozo-nem-harmonizalt-szabalyok/) szerint néhány kivétellel csak olyan terméket lehet beépíteni, amelynek a teljesítménye igazolt." },
    { t: "ul", items: [
      "Az egyik út: magyar nyelvű teljesítménynyilatkozat, vagy az új uniós rendelet szerinti teljesítmény- és megfelelőségi nyilatkozat.",
      "A másik út: magyar termékszabvány vagy Nemzeti Műszaki Értékelés, szintén magyar nyelvű nyilatkozattal.",
    ] },
    { t: "p", text: "A gyakorlatban: már az árkérésnél kérd el a nyilatkozatot a kereskedőtől. Mintaszöveget az [évkezdő ellenőrzőlistában](/hu/tudastar/evkezdo-ellenorzolista-kivitelezoknek) találsz." },

    { t: "h2", text: "Honnan jöhet munka 2027-ben?" },
    { t: "p", text: "A [Wekerle Plusz](https://wekerle.kormany.hu/) hitel már elérhető. Családi ház építésére is használható, legfeljebb 50 millió forintig, 3%-os kamattal. Hogy ez mit jelent a számláidnál és a fizetési ütemnél, azt [külön cikkben](/hu/tudastar/wekerle-plusz-kivitelezoknek) írtuk le." },
    { t: "p", text: "Az energetikai felújítási program a tervek szerint februárban indul. Az előzetes tájékoztató szerint minden költséget számlával kell igazolni. Vagyis a megrendelőnek tételes, rendes számla kell majd tőled." },
    { t: "p", text: "Az árak közben nőnek. A [KSH szerint](https://www.ksh.hu/gyorstajekoztatok/epi/epi2609.html) 2026 harmadik negyedévében az építőipari termelői árak 5,5%-kal voltak magasabbak, mint egy évvel korábban. A speciális szaképítésben 6,2% volt az emelkedés." },

    { t: "h2", text: "Mit nézz meg most?" },
    { t: "checklist", id: "valtozasok-2027", title: "Öt kérdés az év elejére", items: [
      "Tudom, melyik adózási formában kezdem 2027-et, és beszéltem róla a könyvelőmmel.",
      "Megnéztem, mekkora rész jön egyetlen megrendelőtől.",
      "Tudom, hogy a 22 milliós ÁFA-határ alatt maradok-e.",
      "Tudom, kinek a bérét kell emelnem, ha megjelenik a rendelet.",
      "Az anyagokhoz magyar nyelvű nyilatkozatot kérek a kereskedőtől.",
    ] },
    { t: "note", title: "Tavaszra sok ajánlatkérés gyűlik össze?", text: "A [Tervolvasó](/hu/tervolvaso) a tervekből készít mennyiségeket, a [kiírás-ellenőrzés](/hu/kiiras-ellenorzes) pedig megkeresi, mi hiányzik az ajánlatkérésből. Egy saját munkán [ingyen kipróbálhatod](/hu/ingyenes-proba)." },
  ],
  faq: [
    { q: "Számlázhat egy katás kivitelező cégnek 2027-ben?", a: "Az új kata szerint igen. Ha a céges bevétel 15%-a több, mint az éves tételes adó, a különbözetet kiegészítő adóként be kell fizetni. Főállásban, egész évre ez 8 millió Ft céges bevétel felett kezdődik. A régi kata továbbra is csak magánszemély ügyfelekkel használható." },
    { q: "Meddig kell bejelenteni az új katát?", a: "Aki már működő egyéni vállalkozó, és 2027. január 1-jétől szeretné, annak 2026. december 31-ig. Év közben is választható, ilyenkor a bejelentést követő hónap első napjától él." },
    { q: "Mennyi az alanyi adómentesség határa 2027-ben?", a: "22 millió forint. 2026-ban 20 millió forint volt." },
    { q: "Mennyi lesz a garantált bérminimum 2027-ben?", a: "A megállapodás szerint bruttó 396 000 Ft, a minimálbér pedig bruttó 347 000 Ft. A kihirdetett kormányrendeletet 2026. december 28-án még nem találtuk meg, ezért bérszámfejtés előtt ellenőrizd." },
    { q: "Változik a fordított ÁFA az építőiparban 2027-ben?", a: "Nem találtunk olyan forrást, amely 2027-es változásról írna. Kétség esetén kérdezd meg a könyvelődet vagy a NAV-ot." },
  ],
};
