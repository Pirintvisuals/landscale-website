import type { Article } from "@/content/tudastar";

export const potmunka: Article = {
  slug: "potmunka-vs-tobbletmunka",
  title: "Pótmunka vagy többletmunka? A különbség, ami eldönti, ki fizet",
  metaTitle: "Pótmunka vs. többletmunka: mi a különbség?",
  description: "Mi a különbség a pótmunka és a többletmunka között, és ki fizeti? Összehasonlító táblázat és egy 3 kérdéses eligazító, ami megmondja, melyikről van szó.",
  excerpt: "A pótmunkát a megrendelő utólag kéri, a többletmunka már benne volt a szerződésben, csak az árban nem. Táblázat és 3 kérdéses eligazító.",
  keywords: ["pótmunka többletmunka különbség", "többletmunka átalányár", "pótmunka elszámolása", "Ptk. 6:244"],
  published: "2026-12-06",
  updated: "2026-12-09",
  readMinutes: 4,
  tldr: [
    "Pótmunka: a megrendelő a szerződés után, utólag kéri. Az ellenértékét főszabály szerint ő fizeti.",
    "Többletmunka: benne volt a szerződésben (terv, leírás), csak kimaradt az árból. Átalánydíjnál főszabály szerint nem jár érte külön díj.",
    "A többletmunka már ajánlatadáskor ott volt a dokumentációban. Ezért a kiírás átnézésén múlik.",
    "Lent egy 3 kérdéses eligazító, ami megmondja, melyikről van szó.",
  ],
  body: [
    { t: "p", text: "Az építőipari viták jó része egy kérdésen múlik: ez a munka benne volt az árban, vagy nem?" },
    { t: "p", text: "A különbség nem a munka nehézsége, hanem az, hogy honnan került elő." },
    { t: "h2", text: "A különbség egy táblázatban" },
    { t: "table", head: ["", "Pótmunka", "Többletmunka"], rows: [
      ["Mi ez?", "Új munka, amit a megrendelő utólag rendel meg", "Szerződéses munka, ami kimaradt az árból"],
      ["Mikor derül ki?", "Szerződéskötés után, például tervmódosításnál", "Kivitelezés közben, de már a dokumentációban is ott volt"],
      ["Ptk.", "6:244. § (2)", "6:244. § (1)"],
      ["Ki fizeti?", "Főszabály szerint a megrendelő, átalánydíjnál is", "Átalánydíjnál főszabály szerint senki: a vállalkozó viseli"],
      ["Példa", "A beruházó mégis másik burkolatot kér", "A terven szereplő padlószigetelés kimaradt a költségvetésből"],
    ] },
    { t: "p", text: "Kivétel is van: az előre nem látható többletmunkára a Ptk. 6:245. §-a külön szabályt ad. Erre árazást építeni kockázatos." },
    { t: "h2", text: "Melyik a te eseted?" },
    { t: "tool", tool: "potmunka" },
    { t: "note", title: "Nem jogi tanács", text: "A fenti a főszabály egyszerűsítve. Konkrét vitánál a szerződés szövege, a dokumentumok elsőbbségi sorrendje és a bírói gyakorlat dönt, ezért érdemes jogászt is megkérdezni." },
    { t: "h2", text: "Miért a kiírás átnézésén múlik?" },
    { t: "p", text: "Mert a többletmunka nem utólag jelenik meg. Ott volt a dokumentációban, amikor árat adtál, csak nem vetted észre." },
    { t: "tip", text: "Árazás előtt egy kimaradt tétel csak egy kérdés. Aláírás után a te költséged." },
    { t: "h2", text: "Hogyan védd magad?" },
    { t: "checklist", id: "potmunka-vedekezes", title: "Hogy a többletmunka ne téged terheljen", items: [
      "Ajánlatadás előtt összevetettem a terveket és a leírást a költségvetéssel. [Hogyan](/hu/tudastar/tervezoi-koltsegvetes-ellenorzese)",
      "Minden eltérést írásban visszakérdeztem, és megőriztem a választ. [Kérdéslevél-készítő](/hu/tudastar/kerdeslevel-ajanlatkeresre)",
      "Az ajánlatban leírtam, mire vonatkozik az ár, és mi nem része (ha a kiírás engedi).",
      "Megnéztem a dokumentumok elsőbbségi sorrendjét a szerződésben.",
      "Kivitelezés közben minden utólagos kérést írásban rögzítek, a munka megkezdése előtt.",
    ] },
    { t: "h2", text: "Pótmunka írásban, egy e-mailben" },
    { t: "p", text: "A pótmunkából akkor lesz vita, ha szóban hangzik el: „ezt még csináljátok meg”. A megoldás egy rövid e-mail, mielőtt hozzákezdesz. Nem kell hozzá ügyvéd, csak legyen benne, mi a munka, mennyibe kerül, és hogy a megrendelő jóváhagyta." },
    { t: "template", title: "Pótmunka-ajánlat e-mailben", text: `Tárgy: Pótmunka-ajánlat – [projekt neve], [sorszám, pl. PM-03]

Tisztelt [Név]!

A [dátum]-i egyeztetésen kért alábbi munka nem része a [dátum]-i szerződésnek / [ajánlatszám] számú ajánlatnak, ezért pótmunkaként ajánljuk:

Munka: [pl. a nappali burkolatának cseréje laminált padlóról kerámiára, kb. 32 m²]
Ok: [a megrendelő kérése / tervmódosítás]
Ár: [nettó ... Ft + ÁFA], a mellékelt tételes bontás szerint
Határidő-hatás: a befejezés [3 munkanappal] tolódik, vagy: a határidőt nem érinti.

Kérjük, a munkát válasz e-mailben hagyja jóvá. A jóváhagyásig ezt a munkát nem kezdjük el, a többi munka a terv szerint halad.

Üdvözlettel,
[Név], [cégnév], [telefon]` },
    { t: "tip", text: "A sorszám (PM-01, PM-02…) apróság, de az elszámolásnál aranyat ér: minden pótmunka visszakereshető." },

    { t: "note", title: "Ezt találja meg a kiírás-ellenőrzés", text: "A Tervolvasó és az Ajánlat-előkészítő pont ezt keresi: mi szerepel a terven, de hiányzik a költségvetésből, és hol mond mást a két dokumentum. Minden eltérésnél ott a forrás, így a kérdést rögtön el is küldheted. [Így működik](/hu/kiiras-ellenorzes), vagy [próbáld ki ingyen a saját anyagodon](/hu/ingyenes-proba)." },
  ],
  faq: [
    { q: "Mi a különbség a pótmunka és a többletmunka között?", a: "A pótmunkát a megrendelő a szerződés után, utólag rendeli meg (Ptk. 6:244. § (2)). A többletmunka a szerződés része volt, de a díj meghatározásakor nem vették figyelembe, például kimaradt a költségvetésből (Ptk. 6:244. § (1))." },
    { q: "Átalányáras szerződésnél kifizetik a többletmunkát?", a: "Főszabály szerint nem jár érte külön díj, mert az átalánydíj a teljes műszaki tartalomra vonatkozik. Vannak kivételek, például az előre nem látható többletmunka, de erre nem érdemes építeni. Konkrét esetben kérdezz jogászt." },
    { q: "Hogyan kerülhető el, hogy a többletmunka a vállalkozót terhelje?", a: "Úgy, hogy ajánlatadás előtt összeveted a terveket a költségvetéssel, és minden hiányt vagy eltérést írásban visszakérdezel." },
  ],
};
