import type { Article } from "@/content/tudastar";

/**
 * Source: TERC Kft. notice "Tájékoztatás a TERC-ETALON átmeneti leállásáról", published 2026-12-15
 * (https://www.terc.hu/hu/cikk/tajekoztatas-a-terc-etalon-atmeneti-leallasarol): a heightened
 * cyberattack threatened safe operation, the service was shut down as a precaution to protect user
 * data, etalon.terc.hu is unreachable, no restart date given, updates promised on that page.
 * The notice does NOT say whether data was lost or leaked: never claim either way.
 * UPDATE THIS ARTICLE when the service is back (status line, tldr, FAQ "Mikor indul újra?").
 */
export const tercEtalonLeallas: Article = {
  slug: "terc-etalon-leallas",
  title: "Leállt a TERC-ETALON: mit lehet addig csinálni a költségvetéssel?",
  metaTitle: "Leállt a TERC-ETALON: mit tegyél, amíg nem elérhető?",
  description: "A TERC-ETALON kibertámadás miatt átmenetileg nem elérhető. Mit tudni a leállásról, mit csinálj a beadási határidővel, és melyik munkát tudod addig is elvégezni nélküle.",
  excerpt: "Az ETALON kibertámadás miatt áll. Mit tudni, mit csinálj a határidős ajánlattal, és mit végezhetsz el addig is: mennyiségek, kiírás, árkérés.",
  keywords: ["terc etalon leállt", "terc etalon nem elérhető", "terc etalon nem működik", "etalon.terc.hu", "terc etalon kibertámadás", "terc etalon hiba"],
  published: "2026-12-16",
  updated: "2026-12-16",
  readMinutes: 5,
  tldr: [
    "A TERC 2026. december 15-én közölte: az ETALON-t egy kibertámadás miatt, óvintézkedésként leállították. Újraindulási időpontot nem adtak meg.",
    "Ha határidős ajánlatod van, ne várj az utolsó napig: kérj most határidő-hosszabbítást. Lent egy másolható levél.",
    "Az árazás előtti munka nagy része ETALON nélkül is megy: kiírás átnézése, mennyiségek a tervből, kérdések, árkérés az alvállalkozóktól.",
    "Ha újraindul, első dolgod: nézd át, hiánytalan-e a legutóbb mentett költségvetésed, és ments róla saját másolatot.",
  ],
  body: [
    { t: "note", title: "Állapot: 2026. december 16.", text: "A TERC-ETALON a TERC közleménye szerint jelenleg nem érhető el. A friss hírek a [TERC hivatalos oldalán](https://www.terc.hu/hu/cikk/tajekoztatas-a-terc-etalon-atmeneti-leallasarol) jelennek meg. Ezt a cikket frissítjük, amikor a szolgáltatás újraindul." },

    { t: "h2", text: "Mi történt?" },
    { t: "p", text: "A TERC Kft. 2026. december 15-én közleményt adott ki. Eszerint a TERC-ETALON-t fokozott kibertámadás érte, ami veszélyeztette a biztonságos működést. A felhasználók adatainak védelmében a szolgáltatást átmenetileg, óvintézkedésként leállították, ezért az etalon.terc.hu jelenleg nem érhető el." },
    { t: "p", text: "A közlemény szerint a szakemberek vizsgálják a helyzetet, és dolgoznak a rendszer biztonságos helyreállításán. Időpontot nem írtak, csak annyit, hogy a lehető leghamarabb újraindítják, és a fejleményekről ugyanott tájékoztatnak." },
    { t: "tip", text: "Ha nem nyílik meg az ETALON, nem nálad van a hiba. Felesleges új böngészővel, másik géppel próbálkozni." },

    { t: "h2", text: "Mit tudsz, és mit nem?" },
    { t: "table", head: ["Kérdés", "Amit a közlemény mond"], rows: [
      ["Miért áll?", "Kibertámadás miatt, óvintézkedésként állították le."],
      ["Mikor indul újra?", "Nincs megadva. „A lehető leghamarabb.”"],
      ["Megvannak a költségvetéseim?", "A közlemény erről nem mond semmit. Az adatok a TERC szerverén vannak, most nem férsz hozzájuk."],
      ["Kiszivárgott valami?", "A közlemény erről sem mond semmit. Ne higgy olyan hírnek, ami nem a TERC-től jön."],
      ["Hol lesz a friss hír?", "A TERC közleményénél, a terc.hu oldalon."],
    ], caption: "A TERC 2026. december 15-i közleménye alapján." },

    { t: "h2", text: "Ha határidős ajánlatod van" },
    { t: "p", text: "Ez a legsürgősebb. Ha a beadás a következő napokra esik, és a költségvetés az ETALON-ban van, ne az utolsó napon szólj. Az ajánlatkérő a határidő előtt még tud mozogni, utána már nem." },
    { t: "steps", items: [
      { title: "Nézd meg, mi van meg nálad", text: "Van-e a költségvetésről PDF, Excel vagy nyomtatott példány. Ha van, abból tovább tudsz dolgozni, kézzel vagy táblázatban." },
      { title: "Kérj határidő-hosszabbítást most", text: "Írásban, röviden, a tényekkel. A kibertámadás nem a te hibád, és ezt a TERC közleménye igazolja. Lent egy másolható levél." },
      { title: "Közbeszerzésnél a kiegészítő tájékoztatás útján kérdezz", text: "Ott a kérdéseket és kéréseket a dokumentációban megadott módon és határidőig lehet feltenni. Erről bővebben: [Kérdéslevél ajánlatkérésre](/hu/tudastar/kerdeslevel-ajanlatkeresre)." },
      { title: "Ha nincs hosszabbítás, egyszerűsíts", text: "Árazd a főbb tételeket táblázatban, saját egységárakkal. Az [egységár-kalkuláció lépésről lépésre](/hu/tudastar/egysegar-kalkulacio-lepesrol-lepesre) ebben segít." },
    ] },
    { t: "template", title: "Határidő-hosszabbítás kérése", text: `Tárgy: [Projekt neve] – kérés az ajánlattételi határidő meghosszabbítására

Tisztelt [Ajánlatkérő neve]!

A [projekt neve] ajánlatát a TERC-ETALON költségvetés-készítő programban készítjük. A programot a TERC Kft. 2026. december 15-i közleménye szerint kibertámadás miatt átmenetileg leállították, és jelenleg nem érhető el. Újraindulásának időpontját a TERC nem közölte.

A közlemény elérhető itt: https://www.terc.hu/hu/cikk/tajekoztatas-a-terc-etalon-atmeneti-leallasarol

Ezért tisztelettel kérjük, hogy az ajánlattételi határidőt [javasolt új dátum]-ig meghosszabbítani szíveskedjenek. Ha erre nincs mód, kérjük, jelezzék, és az ajánlatot a meglévő anyagok alapján adjuk be.

Köszönjük a megértését.

Üdvözlettel:
[Név]
[Cég]
[Telefon]` },

    { t: "h2", text: "Amit ETALON nélkül is meg tudsz csinálni" },
    { t: "p", text: "Az ETALON árazni segít. De egy ajánlat munkájának jó része az árazás előtt van, és az most is mehet. Ha az ETALON újraindul, ezekkel a lépésekkel kész leszel, és csak be kell vinned az adatokat." },
    { t: "table", head: ["Munka", "Mire figyelj", "Segítség"], rows: [
      ["Kiírás átnézése", "Hiányzó tételek, ellentmondások a tervekkel, szerződéses feltételek", "[Kiírás ellenőrzése ajánlatadás előtt](/hu/tudastar/kiiras-ellenorzese-ajanlatadas-elott)"],
      ["Mennyiségek a tervből", "Helyiségenként, szerkezetenként, saját táblázatban", "[Mennyiségszámítás tervből](/hu/tudastar/mennyisegszamitas-tervbol)"],
      ["Tervolvasás", "Mértékegységek, jelölések, a tervlapok közti ellentmondások", "[Tervolvasás ajánlatadáshoz](/hu/tudastar/tervolvasas-ajanlatadashoz)"],
      ["Kérdések az ajánlatkérőnek", "Amit nem értesz vagy hiányzik, most kérdezd meg", "[Kérdéslevél ajánlatkérésre](/hu/tudastar/kerdeslevel-ajanlatkeresre)"],
      ["Árkérés alvállalkozóktól, beszállítóktól", "Ugyanarra a tartalomra kérj árat mindenkitől", "[Árkérés alvállalkozótól](/hu/tudastar/arkeres-alvallalkozotol-beszallitotol)"],
      ["Saját díjak", "Rezsióradíj, árrés, hogy az árazás gyors legyen", "[Rezsióradíj kiszámítása](/hu/tudastar/rezsioradij-kiszamitasa)"],
    ] },
    { t: "tip", text: "A mennyiségeket és az alvállalkozói árakat táblázatban gyűjtsd, tételszámmal. Így az újraindulás után gyorsan be tudod vinni őket." },

    { t: "h2", text: "Biztonság: mire figyelj most?" },
    { t: "p", text: "Egy nagy kibertámadás után gyakoriak a csaló levelek, amik a megtámadott cég nevében jönnek. Ezek ellen magad is tudsz védekezni." },
    { t: "checklist", id: "terc-etalon-biztonsag", title: "Amíg áll az ETALON", items: [
      "Nem kattintok olyan e-mailben lévő linkre, ami „TERC-ETALON újraindítás”, „jelszó-visszaállítás” vagy „fiók megerősítése” címmel jön, ha nem vártam.",
      "A friss híreket közvetlenül a terc.hu oldalon nézem meg, nem levélből.",
      "Ha az ETALON-jelszavamat máshol is használom (e-mail, bank, más program), ott lecserélem.",
      "Nem adok meg jelszót vagy kártyaadatot senkinek, aki telefonon vagy levélben a TERC nevében kéri.",
      "Feljegyzem, melyik ajánlatom milyen állapotban volt a leállás előtt.",
    ] },

    { t: "h2", text: "Ha újraindul" },
    { t: "ol", items: [
      "Nyisd meg a legutóbb szerkesztett költségvetéseidet, és nézd meg, hiánytalanok-e: tételszám, mennyiségek, árak.",
      "Ha a TERC jelszócserét kér, tedd meg, de a linket a terc.hu oldalról indítsd, ne levélből.",
      "Ments a fontos költségvetésekről saját másolatot (PDF vagy Excel), és ezt tedd szokássá minden beadás előtt.",
      "Vidd be azt, amit a leállás alatt táblázatban előkészítettél.",
    ] },
    { t: "tip", text: "A tanulság nem az, hogy az online program rossz. Hanem az, hogy egy beadás előtti költségvetésről mindig legyen nálad is egy példány." },

    { t: "note", title: "Ez nem a TERC hivatalos közleménye", text: "A cikk a TERC Kft. 2026. december 15-i nyilvános közleményén alapul. A Landscale nem áll kapcsolatban a TERC Kft.-vel. A szolgáltatás állapotáról mindig a [terc.hu](https://www.terc.hu/hu/cikk/tajekoztatas-a-terc-etalon-atmeneti-leallasarol) a hiteles forrás." },
    { t: "note", title: "Ha addig is haladnál a kiírással", text: "Az Ajánlat-előkészítő a kiírásból és a tervekből összegyűjti a tételeket, a mennyiségeket és a kérdéses pontokat, program nélkül is. [Így működik](/hu/kiiras-ellenorzes), vagy [próbáld ki a saját kiírásodon](/hu/ingyenes-proba)." },
  ],
  faq: [
    { q: "Miért nem elérhető a TERC-ETALON?", a: "A TERC 2026. december 15-i közleménye szerint a szolgáltatást fokozott kibertámadás érte, ezért a felhasználók adatainak védelmében átmenetileg, óvintézkedésként leállították." },
    { q: "Mikor indul újra a TERC-ETALON?", a: "A TERC nem adott meg időpontot, csak annyit, hogy a lehető leghamarabb újraindítják. A friss információ a terc.hu oldalon, a közleménynél jelenik meg." },
    { q: "Elvesztek a költségvetéseim?", a: "A közlemény erről nem mond semmit. Az adatok a TERC szerverén vannak, a leállás alatt nem férsz hozzájuk. Újraindulás után nézd át a legutóbb mentett költségvetéseidet." },
    { q: "Mit tegyek, ha közeleg az ajánlattételi határidő?", a: "Kérj írásban határidő-hosszabbítást, hivatkozva a TERC közleményére. Ha nincs rá mód, a meglévő PDF vagy Excel példányból, illetve táblázatban, saját egységárakkal tudod befejezni az ajánlatot." },
    { q: "Le kell cserélnem a jelszavamat?", a: "A közlemény ezt nem kéri. Ha viszont az ETALON-jelszavadat máshol is használod, ott érdemes lecserélni. Ha a TERC jelszócserét kér, a linket a terc.hu oldalról indítsd, ne e-mailből." },
  ],
};
