import type { Article } from "@/content/tudastar";

export const arresHaszonkulcs: Article = {
  slug: "arres-vs-haszonkulcs",
  title: "Árrés vagy haszonkulcs? A különbség, amin az ajánlat haszna elcsúszik",
  metaTitle: "Árrés: mit jelent, hogyan számold? Haszonkulcs vs. árrés",
  description: "Mi a különbség az árrés és a haszonkulcs között? Miért nem ugyanaz a 20% a kettőben, mennyit veszíthetsz rajta, és egy kalkulátor, ami átváltja őket.",
  excerpt: "A 20% haszonkulcs nem 20% árrés. Egy 10 milliós munkán ez fél millió forint. Táblázat és átváltó kalkulátor.",
  keywords: ["árrés haszonkulcs különbség", "árrés számítás", "haszonkulcs számítás", "árrés kalkulátor", "árrés képlet"],
  published: "2026-12-06",
  updated: "2026-12-13",
  readMinutes: 4,
  tldr: [
    "Haszonkulcs: a költségre teszed rá. Árrés: az eladási árból számolod.",
    "Ugyanaz a forint haszon a kettőben más százalék: 25% haszonkulcs = 20% árrés.",
    "Ha 20% árrést akarsz, de 20% haszonkulccsal árazol, egy 10 milliós munkán 500 000 Ft-tal kevesebb marad.",
    "Lent egy kalkulátor, ami oda-vissza átváltja őket.",
  ],
  body: [
    { t: "p", text: "Az árrés az eladási ár és az önköltség különbsége, az eladási ár százalékában. Képlet: árrés % = (eladási ár − önköltség) ÷ eladási ár × 100. Ha egy munkát 1 250 000 Ft-ért adsz el, és 1 000 000 Ft a költsége, az árrés 250 000 Ft, vagyis 20%." },
    { t: "p", text: "Az ajánlatban a haszon egyetlen szám. A gond az, hogy kétféleképpen lehet százalékként mondani, és a kettő nem ugyanaz." },

    { t: "h2", text: "A különbség egy mondatban" },
    { t: "table", head: ["", "Haszonkulcs", "Árrés"], rows: [
      ["Mihez viszonyít?", "Az önköltséghez", "Az eladási árhoz"],
      ["Képlet", "haszon ÷ önköltség", "haszon ÷ eladási ár"],
      ["Példa: 1 000 000 Ft költség, 250 000 Ft haszon", "25%", "20%"],
      ["Ki használja?", "Aki a költségből árazza az ajánlatot", "Aki a bevételből nézi, mi marad"],
    ] },
    { t: "tip", text: "A haszonkulcs mindig nagyobb szám, mint az árrés. Ugyanarról a forintról beszélnek." },

    { t: "h2", text: "Átváltó táblázat" },
    { t: "table", head: ["Haszonkulcs", "Árrés"], rows: [
      ["10%", "9,1%"],
      ["15%", "13,0%"],
      ["20%", "16,7%"],
      ["25%", "20,0%"],
      ["30%", "23,1%"],
      ["50%", "33,3%"],
    ], caption: "Árrés = haszonkulcs ÷ (1 + haszonkulcs)" },

    { t: "h2", text: "Hol csúszik el?" },
    { t: "p", text: "Tegyük fel, hogy az év végén 20% árrést szeretnél látni. Az ajánlatban viszont a költségre teszel rá 20%-ot." },
    { t: "steps", items: [
      { title: "Önköltség", text: "10 000 000 Ft." },
      { title: "20% haszonkulccsal árazol", text: "Az ár 12 000 000 Ft, a haszon 2 000 000 Ft. Ez csak 16,7% árrés." },
      { title: "Ami 20% árréshez kellett volna", text: "12 500 000 Ft-os ár, 2 500 000 Ft haszon. Ehhez 25% haszonkulcs kell." },
      { title: "A különbség", text: "500 000 Ft, ami egyetlen munkán hiányzik a tervezett hasznodból." },
    ] },

    { t: "h2", text: "Számold ki a sajátodat" },
    { t: "tool", tool: "margin" },

    { t: "h2", text: "Melyiket használd?" },
    { t: "p", text: "Mindegy, csak egyet, következetesen. Ajánlatadáskor a haszonkulcs a kényelmesebb, mert a költségből indulsz." },
    { t: "p", text: "Ha a könyvelőd vagy a banki beszámoló árrést mutat, azt váltsd át, mielőtt összeveted az ajánlataiddal." },
    { t: "checklist", id: "arres-haszonkulcs", title: "Mielőtt rárakod a hasznot", items: [
      "Tudom, hogy a százalékom haszonkulcs vagy árrés.",
      "Az önköltségben benne van a bér, a járulék, az anyag és a rezsi. [Rezsióradíj-kalkulátor](/hu/tudastar/rezsioradij-kiszamitasa)",
      "Az anyagra is tettem hasznot, nem csak a munkára.",
      "A kötbér és a fizetési határidő kockázata benne van az árban. [Kötbér-kalkulátor](/hu/tudastar/kotber-epitesi-szerzodesben)",
    ] },
    { t: "note", title: "Pontos önköltség pontos kiírásból", text: "Hiába jó a haszonkulcs, ha a mennyiség rossz. Az Ajánlat-előkészítő a kiírásban és a tervekben keresi az elírt mértékegységet, az eltérő darabszámot és a kimaradt tételt, mielőtt árazol. [Így működik](/hu/kiiras-ellenorzes), vagy [próbáld ki ingyen](/hu/ingyenes-proba)." },
  ],
  faq: [
    { q: "Mi a különbség az árrés és a haszonkulcs között?", a: "A haszonkulcs a hasznot az önköltséghez viszonyítja, az árrés az eladási árhoz. Ugyanaz a forint haszon a haszonkulcsban mindig nagyobb százalék: 25% haszonkulcs 20% árrésnek felel meg." },
    { q: "Hogyan számolok haszonkulcsból árrést?", a: "Árrés = haszonkulcs ÷ (1 + haszonkulcs). Például 0,25 ÷ 1,25 = 0,2, vagyis 25% haszonkulcs 20% árrés." },
    { q: "Hogyan számolok árrésből haszonkulcsot?", a: "Haszonkulcs = árrés ÷ (1 − árrés). Például 0,2 ÷ 0,8 = 0,25, vagyis 20% árréshez 25% haszonkulcs kell." },
  ],
};
