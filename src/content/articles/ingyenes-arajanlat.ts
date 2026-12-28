import type { Article } from "@/content/tudastar";

/**
 * Example numbers (6 quotes a month, 8 hours, 8 000 Ft, 25%) are the defaults of the
 * AjanlatKoltseg tool in Tools.tsx: change them together. The Excel is built by
 * scripts/make_ajanlatkoveto.py.
 */
export const ingyenesArajanlat: Article = {
  slug: "mennyibe-kerul-egy-ingyenes-arajanlat",
  title: "Mennyibe kerül egy ingyenes árajánlat? Számold ki, évente hány napot dolgozol ingyen",
  metaTitle: "Mennyibe kerül egy ingyenes árajánlat? Kalkulátor",
  description: "Az ügyfélnek ingyen van, neked nem. Kalkulátor kivitelezőknek: évente hány órád és mennyi pénzed megy el nem nyert ajánlatokra, és egy letölthető Excel, amivel követed.",
  excerpt: "Az ügyfélnek ingyen van, neked nem. Számold ki, évente hány munkanapod megy el olyan ajánlatokra, amikből semmi nem lesz, és töltsd le az Excelt, amivel követed.",
  keywords: ["ingyenes árajánlat", "árajánlat készítés költsége", "mennyi idő egy árajánlat", "ajánlat nyerési arány", "ajánlatkövető Excel", "árajánlat nyilvántartás"],
  published: "2026-12-28",
  updated: "2026-12-28",
  readMinutes: 8,
  tldr: [
    "Példa: havi 6 ajánlat, darabja 8 óra. Ez évente 72 munkanap. Ha négyből egyet nyersz meg, abból 54 nap ment el olyan munkára, amit nem kaptál meg.",
    "Ezt a pénzt valaki kifizeti. Vagy a megnyert ügyfeleid (ha beleszámolod), vagy te.",
    "Két dolgon tudsz javítani: kinek adsz teljes ajánlatot, és mennyi idő alatt készül el.",
    "Lent kiszámolod a saját számaiddal, és letölthetsz egy kész Excelt, ami egész évben követi.",
  ],
  body: [
    { t: "p", text: "„Az árajánlat ingyenes és kötelezettségmentes.” Ott van szinte minden kivitelező oldalán." },
    { t: "p", text: "Az ügyfélnek tényleg ingyen van. Neked viszont ott van benne a telefon, az út, a felmérés, a mennyiségek, az árazás és a levél. Csak erről nem jön számla." },
    { t: "p", text: "Számoljuk ki, mennyi ez egy év alatt. A legtöbben nagyot tévednek, ha tippelniük kell." },

    { t: "h2", text: "Mennyi az annyi?" },
    { t: "p", text: "Írd át a számokat a sajátodra. Ha nem tudod pontosan, tippelj: ez is többet mond, mint a semmi." },
    { t: "tool", tool: "ajanlat" },
    { t: "tip", text: "A példában szereplő cég évente több mint három hónapot dolgozik ajánlatokon. Ebből nagyjából három és fél hét ment olyanra, amiből munka is lett." },

    { t: "h2", text: "Hová tűnik az a sok óra?" },
    { t: "p", text: "Mert senki nem egyben látja. Egy ajánlat ritkán egy délután: inkább tíz darabka, két helyszín között és este a konyhaasztalnál." },
    { t: "table", head: ["Lépés", "Amit könnyű elfelejteni"], rows: [
      ["Első telefon, levelek", "A visszahívások és a hiányzó adatok utáni futkosás"],
      ["Helyszíni felmérés", "Az út oda-vissza, nem csak az a fél óra ott"],
      ["Mennyiségek kiszámolása", "Tervről ez sokszor a leghosszabb rész, és itt a legkönnyebb hibázni"],
      ["Árak bekérése", "Az alvállalkozó és a kereskedő válaszára várni kell, közben kiesel belőle"],
      ["Árazás, összeállítás", "Az utolsó ellenőrzés, mert egy kihagyott tétel a te pénzed"],
      ["Utánkövetés", "Két-három hívás, aminek a fele „még gondolkodunk”"],
    ] },
    { t: "p", text: "Mérd le a következő háromnál. Írd fel az órákat egy papírra, amikor épp csinálod. Utólag mindenki kevesebbre emlékszik." },

    { t: "h2", text: "Ki fizeti ki a vesztes ajánlatokat?" },
    { t: "p", text: "Vagy a megnyert ügyfeleid, vagy te. Más nincs." },
    { t: "p", text: "Ha egy ajánlat neked 64 000 Ft-ba kerül, és négyből egyet nyersz meg, akkor minden megnyert munkára 256 000 Ft ajánlatköltség jut. Ha ez nincs benne a [rezsióradíjadban](/hu/tudastar/rezsioradij-kiszamitasa), akkor a hasznodból megy el." },
    { t: "p", text: "Van erre egy egyszerű ökölszabály: oszd el egy ajánlat költségét azzal, amennyi hasznod átlagosan egy munkán van. Ennyi az a nyerési arány, ami alatt ráfizetsz." },
    { t: "table", head: ["Egy ajánlat költsége", "Várható haszon a munkán", "Legalább ennyit kell megnyerned"], rows: [
      ["64 000 Ft", "1 000 000 Ft", "15-ből egyet (6,4%)"],
      ["64 000 Ft", "300 000 Ft", "5-ből egyet (21%)"],
      ["64 000 Ft", "120 000 Ft", "2-ből egynél is többet (53%)"],
    ], caption: "Példaszámok. A lényeg: ugyanaz az alapos ajánlat egy nagy munkánál megéri, egy kicsinél nem." },
    { t: "tip", text: "Kis munkára nem jár nagy ajánlat. Oda egy gyors, sávos ár kell, nem egy teljes este." },

    { t: "h2", text: "Hány ajánlatból jó egyet megnyerni?" },
    { t: "p", text: "Magyar családi házas adatot nem találtam rá, ezért nem írok be egy jól hangzó számot." },
    { t: "p", text: "Amerikai adat van. [Az ENR építőipari szaklap összeállítása](https://www.enr.com/articles/23952-bid-hit-ratios-provide-valuable-road-map) szerint magánmegrendelésnél nagyjából öt versenyajánlatból lesz egy munka. Ott, ahol az ügyfél csak tárgyal valakivel, és nem versenyeztet, három-négyből." },
    { t: "p", text: "Ennél fontosabb a saját számod, és az, hogy merre mozog. Lehet, hogy ajánlásból minden másodikat megnyered, egy hirdetésből pedig húszból egyet. Amíg nem írod fel, ezt nem tudod." },

    { t: "download", title: "Ajánlatkövető 2027: ingyenes Excel", text: "Beírod az ajánlatot, az óráidat és hogy mi lett belőle. A táblázat kiszámolja a nyerési arányodat, egy megnyert munka ajánlatköltségét, és azt, honnan jönnek a jó munkák. A harmadik lapon hét kérdés segít eldönteni, adj-e rá ajánlatot.", href: "/letoltes/ajanlatkoveto-2027.xlsx", label: "Excel letöltése" },
    { t: "p", text: "Nem kell hozzá e-mail-cím, és nincs benne makró. Januárban a legkönnyebb elkezdeni: egy év múlva tizenkét hónapnyi saját adatod lesz, amit senki más nem tud megmondani neked." },

    { t: "h2", text: "Kinek ne adj teljes ajánlatot?" },
    { t: "p", text: "Nem az a cél, hogy kevesebb munkád legyen. Hanem az, hogy ne ugyanannyi órát kapjon az, aki csak nézelődik, mint aki márciusban építkezne." },
    { t: "p", text: "Két perc telefon elég hozzá. Ezt nézd meg, mielőtt nekiülsz:" },
    { t: "checklist", id: "adjak-e-ajanlatot", title: "Adjak rá teljes ajánlatot?", items: [
      "Olyan munka, amiben jók vagyunk, és most is ilyet keresünk.",
      "Belefér az időnkbe, amikor az ügyfél kéri.",
      "Van terv, felmérés vagy legalább pontos leírás.",
      "Tudjuk, ki dönt, és nagyjából mikor.",
      "Az ügyfél hallotta már a nagyságrendet, és nem ijedt meg tőle.",
      "Van okunk azt hinni, hogy nem csak az ár dönt.",
      "Legfeljebb három-négy céget kérdeznek meg.",
    ] },
    { t: "p", text: "Öt vagy több pipa: adj rá rendes ajánlatot. Három-négy: előbb egy telefon és egy nagyságrendi ár. Kevesebb: köszönd meg, és mondd le szépen. A határokat igazítsd magadhoz." },
    { t: "template", title: "Nagyságrendi ár, mielőtt órákat töltesz vele", text: `Szia [Név]!

Köszönöm a megkeresést. Mielőtt kimegyek felmérni, egy nagyságrendet mondok, hogy lássuk, egy irányba gondolkodunk-e.

Egy ekkora [munka megnevezése] nálunk jellemzően [összeg] Ft-tól indul. Ebben benne van: [2–3 tétel]. Nincs benne: [2–3 tétel].

A pontos árhoz [terv / felmérés / néhány adat] kell. Ha ez a nagyságrend rendben van, a héten tudok menni: [két időpont].

Üdv,
[Név], [telefon]` },
    { t: "template", title: "Udvarias nem, ami nyitva hagyja az ajtót", text: `Szia [Név]!

Köszönöm, hogy ránk gondoltál. Őszintén: erre a munkára [ebben az időszakban / ebben a méretben] nem tudnánk jó ajánlatot adni, és nem szeretnélek feltartani.

Ha [olyan munka, amit szívesen vállaltok] kerül elő, keress nyugodtan.

Üdv,
[Név]` },

    { t: "h2", text: "Kérhetsz pénzt az ajánlatért?" },
    { t: "p", text: "Az egyszerű ajánlatért ritkán. A részletes költségvetésért igen, ha előre megmondod." },
    { t: "p", text: "A kettő nem ugyanaz. Az ajánlat egy ár arra, amit te csinálnál. Egy tételes költségvetés mennyiségekkel az ügyfélnek önmagában is ér valamit: azzal bárki mástól is tud árat kérni." },
    { t: "steps", items: [
      { title: "Nagyságrendi ár: ingyen", text: "Telefonon vagy levélben, tíz perc alatt. Mindenkinek jár, aki rendesen kérdez." },
      { title: "Ajánlat: ingyen, de szűrve", text: "Felmérés után, annak, akinél a legtöbb pipa megvan." },
      { title: "Tételes költségvetés: díjért", text: "Fix díj, előre, írásban. Ha tőled rendeli meg a munkát, jóváírod az árából." },
    ] },
    { t: "p", text: "Aki komolyan gondolja, annak a jóváírás miatt nem kerül többe. Aki csak ingyen mennyiségeket szeretne, az itt kiesik." },

    { t: "h2", text: "Hogyan legyen gyorsabb, de ne pontatlanabb?" },
    { t: "p", text: "Az árazásból nem érdemes spórolni: ott van a tudásod. A gépies részből igen." },
    { t: "ul", items: [
      "Sablon. Az ajánlat szövegének nagy része minden munkánál ugyanaz. [Ez legyen benne](/hu/tudastar/kivitelezoi-arajanlat-tartalma).",
      "Egységár-lista. A húsz leggyakoribb tételedet számold ki egyszer rendesen, és frissítsd negyedévente. [Így számolj egységárat](/hu/tudastar/egysegar-kalkulacio-lepesrol-lepesre).",
      "Kérdések egyben. Ne ötször írj vissza a hiányzó adatok miatt. [Itt egy kérdéslevél-készítő](/hu/tudastar/kerdeslevel-ajanlatkeresre).",
      "Mennyiségek. Ha tervből dolgozol, ezt a részt ma már egy program is elő tudja készíteni. Neked az ellenőrzés és az ár marad.",
    ] },
    { t: "p", text: "Az utolsó az, amin én dolgozom. A [Tervolvasó](/hu/tervolvaso) kiolvassa a mennyiségeket az építési tervből, és Excelben adja vissza. Nem tökéletes, és át kell nézned, de nem nulláról indulsz." },
    { t: "note", title: "Próbáld ki egy vesztes ajánlatodon", text: "Vegyél elő egy tavalyi tervet, amit kiszámoltál, de nem te kaptad meg a munkát. Küldd el, lefuttatom, és összeveted a saját mennyiségeiddel. Így egy elveszett ajánlat is jó lesz még valamire. Az első ingyenes: [itt kérheted](/hu/ingyenes-proba). Ha kiírásból dolgozol, nem tervből, [ezt nézd meg](/hu/kiiras-ellenorzes)." },
  ],
  faq: [
    { q: "Mennyi idő egy árajánlat elkészítése?", a: "A munkától függ: egy kisebb javítás árát egy-két óra alatt össze lehet rakni, egy családi ház tételes költségvetése több nap is lehet. A saját számodat úgy tudod meg, ha a következő három ajánlatnál felírod az órákat, az úttal és a levelezéssel együtt." },
    { q: "Kérhet pénzt a kivitelező az árajánlatért?", a: "Igen, ha előre megmondja. Az egyszerű ajánlat a legtöbb helyen ingyenes, a tételes, mennyiségekkel kiszámolt költségvetésért viszont lehet díjat kérni. Írd le előre az összeget, és azt, hogy megrendelésnél jóváírod-e." },
    { q: "Hány ajánlatból jó egyet megnyerni?", a: "Magyar családi házas adatot nem találtunk. Amerikai szaklapadat szerint magánmegrendelésnél, versenyben kb. öt ajánlatból egy, tárgyalásos munkánál három-négyből egy a jellemző. A saját arányod és a változása többet mond, mint bármelyik átlag." },
    { q: "Hogyan számoljam bele az áramba az ajánlatadás költségét?", a: "Számold ki, évente mennyibe kerülnek az ajánlataid, és tedd a rezsihez, mint az autót vagy a könyvelőt. Így minden megnyert munka visz belőle egy részt, és nem a hasznodból megy el." },
  ],
};
