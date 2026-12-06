import type { Article } from "@/content/tudastar";

export const rezsioradij: Article = {
  slug: "rezsioradij-kiszamitasa",
  title: "Rezsióradíj kiszámítása: így jön ki, mennyit kérj egy óráért",
  metaTitle: "Rezsióradíj kiszámítása kivitelezőknek, kalkulátorral",
  description: "Hogyan számold ki a rezsióradíjat úgy, hogy minden költséged benne legyen? A leggyakoribb hiba a 168 óra, és egy kalkulátor a saját számaidra.",
  excerpt: "A legtöbben 168 munkaórával osztanak, és így minden órán ráfizetnek. Mi kerül a rezsióradíjba, és egy kalkulátor a saját számaidra.",
  keywords: ["rezsióradíj kiszámítása", "rezsióradíj", "óradíj kalkulátor kivitelező", "rezsióradíj számítás", "építőipari óradíj"],
  published: "2026-12-06",
  updated: "2026-12-06",
  readMinutes: 5,
  tldr: [
    "A rezsióradíj = minden havi költséged osztva a ténylegesen kiszámlázható órákkal, plusz a haszon.",
    "A leggyakoribb hiba: 168 órával osztani. A valóságban ennél jóval kevesebb órát tudsz kiszámlázni.",
    "A bér mellé a járulék, az autó, a szerszám, a könyvelő és a biztosítás is bekerül.",
    "Lent egy kalkulátor, ami azt is megmutatja, mennyit fizetsz rá óránként, ha 168-cal számolsz.",
  ],
  body: [
    { t: "p", text: "A rezsióradíj az az összeg, amit egy szakember egy órájáért kérsz, anyag nélkül." },
    { t: "p", text: "Ha túl alacsony, minden munkán ráfizetsz egy kicsit, és csak az év végén derül ki. Ha túl magas, elveszíted a munkákat." },

    { t: "h2", text: "Mi kerül bele?" },
    { t: "table", head: ["Költség", "Mit számolj bele"], rows: [
      ["Bér", "A szakemberek bruttó bére"],
      ["Járulék", "A munkáltatói járulék (szocho) a bér után"],
      ["Jármű", "Lízing vagy értékcsökkenés, üzemanyag, biztosítás, szerviz"],
      ["Szerszám, gép", "Vásárlás, javítás, kopóalkatrész, bérlés"],
      ["Iroda, admin", "Könyvelő, telefon, szoftver, bérleti díj"],
      ["Egyéb", "Felelősségbiztosítás, munkaruha, védőfelszerelés, képzés"],
      ["Haszon", "Ami a költségek után megmarad: tartalék, fejlesztés, a te jövedelmed"],
    ] },
    { t: "tip", text: "Ami nem kerül be a rezsióradíjba, azt valahonnan máshonnan kell kifizetned. Általában a saját zsebedből." },

    { t: "h2", text: "Miért nem 168 óra?" },
    { t: "p", text: "Egy hónapban kb. 168 munkaóra van. De ebből nem mindet tudod kiszámlázni." },
    { t: "ul", items: [
      "Szabadság és ünnepnapok.",
      "Betegség.",
      "Utazás a munkák között és az anyagbeszerzés.",
      "Felmérés, ajánlatírás, telefonok: ezekért általában senki nem fizet.",
      "Esős napok, csúszó munkaterület, várakozás.",
    ] },
    { t: "p", text: "Hogy nálad mennyi a valós szám, azt a saját naptáradból tudod a legjobban. Nézd meg az elmúlt 3 hónapot: hány órát számláztál ki valójában?" },

    { t: "h2", text: "Számold ki a sajátodat" },
    { t: "p", text: "A kalkulátorban példa számok vannak. Írd át őket a sajátjaidra." },
    { t: "tool", tool: "rezsi" },

    { t: "h2", text: "Egy példa a kalkulátor számaival" },
    { t: "steps", items: [
      { title: "Havi költség", text: "3 szakember, 550 000 Ft bruttó bér, 13% járulék: 1 864 500 Ft. Plusz 900 000 Ft egyéb költség: összesen 2 764 500 Ft." },
      { title: "Kiszámlázható órák", text: "130 óra/fő, 3 fő: 390 óra. Az önköltség 7 088 Ft óránként." },
      { title: "Haszonnal", text: "15% haszonnal a rezsióradíj 8 152 Ft (nettó)." },
      { title: "És ha 168 órával számoltál volna?", text: "Akkor 5 485 Ft önköltség jönne ki. Óránként 1 603 Ft-tal kevesebb a valósnál, vagyis minden órán ráfizetnél." },
    ] },
    { t: "p", text: "Ezek példa számok, nem piaci árak. A te óradíjad a te költségeidből jön ki." },

    { t: "h2", text: "Mikor számold újra?" },
    { t: "checklist", id: "rezsioradij-ujraszamolas", title: "Számold újra a rezsióradíjat, ha…", items: [
      "Béremelés volt, vagy új embert vettél fel.",
      "Új autó, gép vagy lízing jött.",
      "Változott a járulék vagy a könyvelési díj.",
      "Az elmúlt hónapokban kevesebb órát tudtál kiszámlázni, mint gondoltad.",
      "Legalább évente egyszer, akkor is, ha semmi nem változott.",
    ] },
    { t: "p", text: "Ha a haszon és az árrés közötti különbség is kérdés: [Árrés vagy haszonkulcs?](/hu/tudastar/arres-vs-haszonkulcs)" },
    { t: "note", title: "Kevesebb óra az ajánlatokra", text: "A felmérés és az ajánlatírás az az idő, amiért senki nem fizet. Ha a kiírások átnézése viszi el a napjaidat, az Ajánlat-előkészítő ezt az első kört elvégzi helyetted. [Így működik](/hu/kiiras-ellenorzes), vagy [próbáld ki ingyen a saját anyagodon](/hu/ingyenes-proba)." },
  ],
  faq: [
    { q: "Hogyan számoljuk ki a rezsióradíjat?", a: "Add össze az összes havi költséged (bér, járulék, jármű, szerszám, iroda, biztosítás), oszd el a ténylegesen kiszámlázható órákkal, és tedd rá a hasznodat." },
    { q: "Hány órával számoljak egy hónapban?", a: "Nem 168-cal. Vond le a szabadságot, a betegséget, az utazást, a felmérést és az ajánlatírást. A legpontosabb szám a saját elmúlt hónapjaidból jön: hány órát számláztál ki valójában." },
    { q: "Benne van az anyag a rezsióradíjban?", a: "Nem. A rezsióradíj a munka díja. Az anyagot külön kell árazni, és arra is érdemes hasznot tenni." },
  ],
};
