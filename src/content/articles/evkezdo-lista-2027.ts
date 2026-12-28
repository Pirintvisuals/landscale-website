import type { Article } from "@/content/tudastar";

/*
 * State on 2026-12-28. Sources:
 * - Kata deadline, 100 000 Ft tax debt rule, payment by the 12th: NAV 102. füzet (2026-12-18), read directly.
 * - Adójóváírás (max 20 820 Ft a month, needs adóelőleg-nyilatkozat): BDO, 2026-12-17.
 * - Construction products from 2027-01-01: beton.hu on 108/2026. (VII. 17.) Korm. rendelet.
 *   The source names no separate contractor duty, so asking for the papers is our practical advice.
 * - Renovation programme (planned, invoices, energy certificate before/after): wekerle.kormany.hu.
 */
export const evkezdoLista2027: Article = {
  slug: "evkezdo-ellenorzolista-kivitelezoknek",
  title: "Évkezdő ellenőrzőlista kivitelezőknek: mit intézz el 2027 elején?",
  metaTitle: "Évkezdő ellenőrzőlista kivitelezőknek (2027)",
  description:
    "Mit intézz december 31-ig, mit januárban, és mit a tavaszi szezon előtt? Kipipálható listák kivitelezőknek, levélmintával a kereskedőnek.",
  excerpt:
    "Három lista: ami december 31-ig sürgős, ami januárban kell, és ami a tavaszi munkák előtt. Kipipálható, másolható levéllel.",
  keywords: [
    "évkezdés kivitelező 2027",
    "évkezdő ellenőrzőlista vállalkozóknak",
    "építőipari vállalkozás teendők január",
    "teljesítménynyilatkozat kérése",
    "adóelőleg-nyilatkozat 2027",
    "kivitelező ellenőrzőlista",
  ],
  published: "2026-12-28",
  updated: "2026-12-28",
  readMinutes: 5,
  tldr: [
    "December 31-ig az adózás a sürgős: új kata, ÁFA-mentesség, adótartozás.",
    "Januárban jön a bér, az óradíj és az ajánlatsablon.",
    "A tavaszi szezon előtt kérj friss árakat, és rendezd az anyagok papírjait.",
    "Lent három kipipálható lista és egy levél a kereskedőnek.",
  ],
  body: [
    { t: "p", text: "Az év eleje sok cégnél csendesebb. Ilyenkor van idő arra, amire áprilisban már nem lesz." },
    { t: "table", head: ["Mikor?", "Mi a dolgod?", "Miért ekkor?"], rows: [
      ["December 31-ig", "Adózási döntések, tartozások", "Ezeknek határideje van"],
      ["Januárban", "Bér, óradíj, sablonok, kint lévő ajánlatok", "Az első új ajánlat már jó számokkal menjen ki"],
      ["Februárban és márciusban", "Kereskedők, alvállalkozók, papírok, kapacitás", "A tavaszi munkák előtt"],
    ] },
    { t: "p", text: "Hogy pontosan mi változik és mi nem végleges még, azt itt szedtük össze: [mi változik 2027-ben a kivitelezőknek](/hu/tudastar/valtozasok-2027-kivitelezoknek)." },

    { t: "h2", text: "1. December 31-ig" },
    { t: "checklist", id: "evkezdo-2027-december", title: "Sürgős, mert határidős", items: [
      "Megkérdeztem a könyvelőmet, melyik adózási forma jó nekem 2027-ben.",
      "Ha január 1-jétől az új katát akarom, bejelentettem a NAV-nál.",
      "Ha most választanám az alanyi ÁFA-mentességet, megkérdeztem a könyvelőmet a bejelentésről.",
      "Megnéztem, van-e adótartozásom. Katásként fontos: ha az év utolsó napján 100 000 Ft felett van, a kata megszűnhet.",
      "Kiállítottam a számlát minden befejezett, elfogadott munkáról.",
    ] },
    { t: "tip", text: "Lekésted az új katát? Év közben is választhatod, és a következő hónap első napjától él. Nem kell egy évet várni." },

    { t: "h2", text: "2. Januárban" },
    { t: "checklist", id: "evkezdo-2027-januar", title: "Bér, ár, ajánlat", items: [
      "Ellenőriztem, megjelent-e a rendelet az új bérminimumról (a megállapodás szerint bruttó 396 000 Ft).",
      "Tudom, kinek a bérét kell emelni, és szóltam a bérszámfejtőnek.",
      "Az alkalmazottak megkapták az adóelőleg-nyilatkozatot.",
      "Újraszámoltam az óradíjat.",
      "Frissítettem az ajánlatsablont: óradíj, egységárak, érvényesség.",
      "Átnéztem a kint lévő ajánlatokat, és ráírtam, melyik meddig érvényes.",
      "Összeírtam, ki tartozik nekem, és mióta.",
    ] },
    { t: "p", text: "Miért fontos a nyilatkozat? 2027-től jár egy új adójóváírás az alacsonyabb bérekre, havonta legfeljebb 20 820 Ft. Hogy év közben is megkapja, a dolgozónak nyilatkoznia kell róla." },
    { t: "p", text: "Az óradíjhoz itt a kalkulátor és egy kidolgozott példa: [óradíj és ajánlati árak 2027-re](/hu/tudastar/oradij-es-ajanlati-arak-2027)." },

    { t: "h2", text: "3. A tavaszi szezon előtt" },
    { t: "checklist", id: "evkezdo-2027-tavasz", title: "Február, március", items: [
      "Friss árat kértem a fő kereskedőimtől, érvényességi idővel.",
      "Friss árat és szabad időpontokat kértem az alvállalkozóimtól.",
      "A gyakran használt anyagokhoz megvan a magyar nyelvű nyilatkozat, munkánként mappában.",
      "Megnéztem, meddig szól a felelősségbiztosításom, és elég-e a tavaszi munkákhoz.",
      "Átnéztem a szerződésmintámat: ár, határidő, pótmunka, kötbér.",
      "Felírtam, hány munkát bírunk el egyszerre áprilistól.",
      "Megnéztem a tavalyi ajánlataimat: melyikből lett munka, és melyikből nem.",
    ] },
    { t: "p", text: "Az alvállalkozói árakhoz van kész levelünk: [árkérés alvállalkozótól és beszállítótól](/hu/tudastar/arkeres-alvallalkozotol-beszallitotol)." },

    { t: "h2", text: "Levél a kereskedőnek a papírokról" },
    { t: "p", text: "2027. január 1-jétől új előírásokat kell alkalmazni az építési termékek igazolására. A legegyszerűbb, ha már az árkérésnél elkéred a papírt." },
    { t: "template", title: "Másold ki, és írd át", text: `Tárgy: Árkérés és nyilatkozatok – [munka neve]

Tisztelt [Név]!

A következő termékekre kérek árat:
- [termék, típus, mennyiség]
- [termék, típus, mennyiség]

Kérem, írja meg azt is:
- meddig érvényes az ár,
- mennyi a szállítási idő.

Kérem, küldje el a termékekhez a magyar nyelvű teljesítménynyilatkozatot (vagy a teljesítmény- és megfelelőségi nyilatkozatot) is. Ha valamelyikhez nincs, jelezze, hogy mivel igazolható a teljesítménye.

Köszönöm!
[Név, cég, telefon]` },
    { t: "p", text: "Ha egy termékhez nem kapsz papírt, még a beépítés előtt kérdezd meg a felelős műszaki vezetőt." },

    { t: "h2", text: "Ha támogatott felújításra készülsz" },
    { t: "p", text: "A családi házak energetikai felújítási programja a tervek szerint februárban indul. A végleges feltételek még nem jelentek meg, ezért ne ígérj a megrendelőnek támogatást. Ez nem ugyanaz, mint az építésre már elérhető [Wekerle Plusz hitel](/hu/tudastar/wekerle-plusz-kivitelezoknek)." },
    { t: "p", text: "Az [előzetes tájékoztató](https://wekerle.kormany.hu/) szerint ezekre lehet számítani:" },
    { t: "ul", items: [
      "Minden költséget számlával kell igazolni.",
      "Energetikai tanúsítvány kell a munka előtt és után is.",
      "Legalább 30% energiamegtakarítást kell elérni.",
    ] },
    { t: "p", text: "Ezért az ajánlatot is úgy bontsd, hogy külön látszódjon az anyag és a munkadíj, és minden réteghez legyen típus és vastagság." },

    { t: "note", title: "Kevesebb este az ajánlatok fölött", text: "Ha 2027-ben több ajánlatot adnál ki, a mennyiségek kigyűjtése az egyik leglassabb rész. A [Tervolvasó](/hu/tervolvaso) a tervekből készíti el, a [kiírás-ellenőrzés](/hu/kiiras-ellenorzes) pedig szól, ha valami hiányzik. Egy saját munkán [ingyen kipróbálhatod](/hu/ingyenes-proba)." },
  ],
  faq: [
    { q: "Mit kell egy kivitelezőnek december 31-ig elintéznie?", a: "Főleg az adózást: ha január 1-jétől az új katát választanád, addig kell bejelentened. Az alanyi ÁFA-mentesség választásának is december 31. a főszabály szerinti határideje. Nézd meg az adótartozásodat is." },
    { q: "Mikor kell újraszámolni az óradíjat?", a: "Az első új ajánlat előtt, a januári bérekkel. Utána akkor, ha változik a bér, a létszám vagy egy nagyobb költség." },
    { q: "Milyen papírt kérjek az építőanyaghoz 2027-ben?", a: "Magyar nyelvű teljesítménynyilatkozatot, vagy az új uniós rendelet szerinti teljesítmény- és megfelelőségi nyilatkozatot. Ha nincs ilyen, kérdezd meg a kereskedőt és a felelős műszaki vezetőt, mivel igazolható a termék." },
    { q: "Mikor indul az energetikai felújítási program 2027-ben?", a: "A tervek szerint februárban a családi házaknál, márciusban a társasházaknál. A végleges feltételeket 2026. december 28-án még nem találtuk meg." },
    { q: "Kell új nyilatkozat az alkalmazottaktól januárban?", a: "Ha év közben is szeretnék megkapni az új adójóváírást, igen: adóelőleg-nyilatkozatban kell kérniük. A pontos teendőt a bérszámfejtőd tudja." },
  ],
};
