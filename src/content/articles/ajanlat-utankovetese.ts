import type { Article } from "@/content/tudastar";

export const utankovetes: Article = {
  slug: "ajanlat-utankovetese",
  title: "Ajánlat utánkövetése: mit írj, ha az ügyfél nem válaszol (3 sablonlevéllel)",
  metaTitle: "Ajánlat utánkövetése: mikor és mit írj, sablonlevelekkel",
  description: "Elküldted az árajánlatot, és csend van. Mikor és hogyan keresd meg újra az ügyfelet, mit ne írj, és három másolható utánkövető levél kivitelezőknek.",
  excerpt: "A csend nem nem. Mikor keresd meg újra az ügyfelet, mit írj, hogy válaszoljon, mit ne, és három másolható levél, a „megkapta?”-nál jobb.",
  keywords: ["árajánlat utánkövetése", "ajánlat után nem válaszol", "follow up levél minta", "árajánlat utáni levél", "ügyfél nem válaszol ajánlatra"],
  published: "2026-12-10",
  updated: "2026-12-10",
  readMinutes: 7,
  tldr: [
    "Ha az ügyfél nem válaszol, az ritkán jelent nemet. Legtöbbször elfoglalt, másokkal egyeztet, vagy nem tudja, mit kérdezzen.",
    "Egy rövid, könnyen megválaszolható levél többet ér, mint a „megkapta az ajánlatot?”.",
    "Egy egyszerű ütemezés elég: pár nap, egy hét, két hét, utána egy lezáró levél.",
    "Lent három másolható levél, egy válasz arra, hogy „drága”, és egy lista, mit ne csinálj.",
  ],
  body: [
    { t: "p", text: "Egy árajánlat megírása órákba, nagyobb munkánál napokba kerül. Utána a legtöbben elküldik, és várnak. Ha nem jön válasz, továbblépnek." },
    { t: "p", text: "Pedig az ügyfél sokszor csak azért nem válaszol, mert nem tudja, mit kérdezzen, vagy mert három ajánlatot kért, és a harmadikra még vár. Aki ilyenkor jelentkezik, azt jegyzik meg." },

    { t: "h2", text: "Miért nem válaszol az ügyfél?" },
    { t: "table", head: ["Ok", "Mit jelent neked"], rows: [
      ["Még a többi ajánlatra vár", "Még nem döntött. Maradj a fejében."],
      ["Nem érti az ajánlat egy részét", "Egy kérdés választja el a döntéstől. Tedd könnyűvé, hogy feltegye."],
      ["Drágának tartja, de kínos megmondani", "Inkább nem szól. Egy egyenes kérdéssel kiderül."],
      ["Közbejött valami (pénz, időzítés, család)", "Később visszatér, ha te jutsz eszébe."],
      ["Mást választott", "Jó tudni. A lezáró levél ezt is kideríti."],
    ] },
    { t: "tip", text: "A cél nem az, hogy rábeszéld. Hanem az, hogy kiderüljön, hol tart, és ha kérdése van, neked tegye fel." },

    { t: "h2", text: "Mikor írj?" },
    { t: "steps", items: [
      { title: "Az ajánlat elküldésekor", text: "Írd bele, mikor jelentkezel: „A jövő héten csütörtökön felhívom, hogy átbeszéljük.” Így az utánkövetés nem tolakodás, hanem megígért lépés." },
      { title: "2–3 munkanap múlva", text: "Egy rövid kérdés: megkapta-e, és van-e kérdése valamelyik tételre. Ha telefonon jobban elérhető, hívd fel." },
      { title: "Kb. egy hét múlva", text: "Adj valami hasznosat: egy időpontot, ami még szabad, egy fontos részletet az ajánlatból, vagy egy kérdést a döntéséhez." },
      { title: "Kb. két hét múlva", text: "Lezáró levél: barátságosan megkérdezed, aktuális-e még. Erre jön a legtöbb válasz, akkor is, ha nem." },
    ] },
    { t: "p", text: "Ezek kiindulópontok, nem szabályok. Egy sürgős csőtörésnél napok sincsenek, egy jövő tavaszi építkezésnél hetek is beleférnek." },

    { t: "h2", text: "Három levél, amit másolhatsz" },
    { t: "template", title: "1. levél: 2–3 nap múlva", text: `Tárgy: Re: Árajánlat – [munka rövid neve, pl. fürdőszoba felújítás]

Szia [Név]! / Kedves [Név]!

Csak jelzem, hogy a [dátum]-án küldött ajánlattal kapcsolatban bármilyen kérdésre szívesen válaszolok. Ha valamelyik tétel nem egyértelmű, vagy más megoldáson is gondolkodik, írjon, és átnézzük.

Üdv,
[Név], [telefon]` },
    { t: "template", title: "2. levél: kb. egy hét múlva", text: `Tárgy: Re: Árajánlat – [munka rövid neve]

Szia [Név]!

Az ajánlattal kapcsolatban egy gyakorlati dolog: [márciusban még két hetem szabad / a csempét most még a jelenlegi áron tudom megrendelni / az ajánlat [dátum]-ig érvényes].

Ha szeretné, egy 10 perces telefonon átbeszéljük, mi van benne az árban és mi nincs. Mikor lenne jó?

Üdv,
[Név], [telefon]` },
    { t: "template", title: "3. levél: lezáró, kb. két hét múlva", text: `Tárgy: Re: Árajánlat – [munka rövid neve]

Szia [Név]!

Nem szeretném feleslegesen keresni, ezért csak annyit kérdeznék: aktuális még a munka?

Ha már mást választott, az is teljesen rendben van, és köszönöm, ha egy szóban jelzi. Ha csak később lesz aktuális, szóljon, és frissítem az ajánlatot.

Üdv,
[Név]` },
    { t: "tip", text: "A lezáró levél azért működik, mert könnyű rá válaszolni: egy „igen, még aktuális” vagy egy „köszönöm, mást választottunk” elég. Mindkettő többet ér a csendnél." },

    { t: "h2", text: "Ha azt mondja: drága" },
    { t: "p", text: "Ne engedj azonnal. Először derítsd ki, mihez képest drága. Lehet, hogy egy másik ajánlatból kimaradt valami, ami nálad benne van." },
    { t: "template", title: "Válasz arra, hogy „drága”", text: `Köszönöm, hogy megírta. Hogy jól tudjam összevetni: a másik ajánlatban benne van [a bontás és a sitt elszállítása / a vízszigetelés / az anyag]?

Nálam ezek benne vannak, ezért elsőre magasabbnak tűnhet. Ha szeretné, megmutatom, melyik tétel mit tartalmaz, vagy megnézzük, hol lehet egyszerűbb megoldással olcsóbban.` },
    { t: "p", text: "Ha valóban engedni akarsz, ne az árat vágd, hanem a tartalmat: egyszerűbb anyag, kevesebb tétel, más ütemezés. Az árengedmény indok nélkül azt üzeni, hogy az első ár sem volt komoly." },

    { t: "h2", text: "Mit ne csinálj" },
    { t: "checklist", id: "utankovetes-tilos", title: "Kerüld az utánkövetésnél", items: [
      "Csak annyit írni: „Megkapta az ajánlatot?” Erre igennel lehet felelni, és ennyi.",
      "Minden levélben ugyanazt írni, csak sürgetőbben.",
      "Kérés nélkül, azonnal kedvezményt adni.",
      "Napi szinten keresni. Kétnaponta is sok.",
      "Megsértődni a csenden. Az ügyfél nem neked tartozik válasszal, hanem magának döntéssel.",
      "Elfelejteni, kinek mikor írtál. Vezess egy egyszerű listát: ügyfél, ajánlat dátuma, utolsó megkeresés, következő lépés.",
    ] },

    { t: "h2", text: "Kiírásnál és közbeszerzésnél másképp" },
    { t: "p", text: "Ha egy generálkivitelezőnek vagy egy beruházónak adtál ajánlatot egy kiírásra, az utánkövetés inkább kapcsolattartás: megkérdezheted, mikor várható döntés, és van-e kérdése az ajánlatodra." },
    { t: "p", text: "Közbeszerzésnél nincs utánkövetés a szokásos értelemben: az eljárás a Kbt. szabályai szerint, az EKR-ben megy, az eredményről az ajánlatkérő írásban tájékoztat. Ott a te dolgod az, hogy a hiánypótlásra és a felvilágosítás-kérésre időben válaszolj. [Az első közbeszerzésed lépésről lépésre](/hu/tudastar/elso-epitesi-kozbeszerzes-lepesrol-lepesre)" },

    { t: "h2", text: "Az ajánlat maga is utánkövet" },
    { t: "p", text: "A legjobb utánkövetés egy olyan ajánlat, amire nem kell rákérdezni. Ha benne van, mire vonatkozik az ár, mi nincs benne, meddig érvényes és mikor tudsz kezdeni, az ügyfélnek kevesebb kérdése marad. [Mit tartalmazzon egy kivitelezői árajánlat?](/hu/tudastar/kivitelezoi-arajanlat-tartalma)" },
    { t: "note", title: "Több idő az ügyfelekre", text: "Ha az ajánlatok megírása annyi időt visz el, hogy az utánkövetésre már nem jut, az Ajánlat-előkészítő az első kört elvégzi: átnézi a kiírást, megírja a kérdéseket, és első árvázlatot készít a saját áraidból. Neked a döntés és az ügyfél marad. [Így működik](/hu/kiiras-ellenorzes), vagy [próbáld ki ingyen](/hu/ingyenes-proba)." },
  ],
  faq: [
    { q: "Mennyi idő után keressem meg újra az ügyfelet az ajánlat után?", a: "Jó kiindulópont: 2–3 munkanap után egy rövid kérdés, kb. egy hét után egy hasznos információ vagy időpont, kb. két hét után egy lezáró levél. Sürgős munkánál hamarabb, hosszú távú munkánál ritkábban." },
    { q: "Mit írjak, ha nem válaszol az ajánlatra?", a: "Ne csak azt kérdezd, megkapta-e. Ajánlj fel segítséget egy tételhez, adj egy konkrét információt (szabad időpont, érvényesség), vagy kérdezd meg egyenesen, aktuális-e még a munka. Az utolsó kérdésre jön a legtöbb válasz." },
    { q: "Adjak kedvezményt, ha drágának tartja?", a: "Először derítsd ki, mihez képest drága: lehet, hogy egy másik ajánlatból kimaradt valami. Ha engedni akarsz, inkább a tartalmon változtass (egyszerűbb anyag, kevesebb tétel), ne csak az árat csökkentsd indok nélkül." },
  ],
};
