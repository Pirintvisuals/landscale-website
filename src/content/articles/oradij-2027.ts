import type { Article } from "@/content/tudastar";

/*
 * State on 2026-12-28. Sources:
 * - Wages: kormany.hu agreement (396 000 / 347 000 gross); decree not found yet (BDO, 2026-12-17).
 * - Rezsióradíj 7 830 Ft + ÁFA: 4/2026. (VII. 10.) KBM rendelet (njt.jog.gov.hu), built on the 2026 garantált bérminimum.
 * - Price index: KSH gyorstájékoztató, 2026. szeptember.
 * Own calculation, same crew as in rezsioradij.ts (3 people, 550 000 gross, 900 000 other, 130 h each, 15%):
 *   2026: (3*550 000*1.13 + 900 000)/390 = 7 088; +15% = 8 152
 *   2027, wages +6.1%: 583 550 gross -> 1 978 235 + 900 000 = 2 878 235 /390 = 7 380; +15% = 8 487
 *   extra cost: 113 735 Ft a month
 * Garantált: 373 200*1.13 = 421 716; 396 000*1.13 = 447 480; diff 25 764 /130 h = 198 Ft
 */
export const oradij2027: Article = {
  slug: "oradij-es-ajanlati-arak-2027",
  title: "Óradíj és ajánlati árak 2027-re: így számold újra, mielőtt új ajánlatot adsz",
  metaTitle: "Óradíj 2027: így számold újra kivitelezőként",
  description:
    "Mennyivel drágul egy munkaóra, ha 2027-ben nő a bér? Kidolgozott példa, kalkulátor, és mit tegyél a már kiadott ajánlatokkal. Másolható levéllel.",
  excerpt:
    "Egy háromfős csapat példáján megmutatjuk, mennyivel nő az óradíj. Kalkulátorral és levélmintával a régi ajánlatokhoz.",
  keywords: [
    "óradíj 2027",
    "rezsióradíj 2027",
    "építőipari rezsióradíj 2027",
    "építőipari árak 2027",
    "áremelés levél minta",
    "ajánlat érvényessége",
  ],
  published: "2026-12-28",
  updated: "2026-12-28",
  readMinutes: 5,
  tldr: [
    "Ha 6,1%-kal emeled a béreket, a példánkban szereplő háromfős csapat óradíja 8 152 Ft-ról 8 487 Ft-ra nő (nettó).",
    "Ha nem írod át az óradíjat, ez a csapat havonta kb. 114 000 Ft-ot bukik.",
    "A hivatalos, 7 830 Ft-os rezsióradíj még a 2026-os bérekből jött ki. Új összeget 2027-re nem találtunk.",
    "Nézd át a kint lévő ajánlataidat: melyik meddig érvényes, és melyikhez kell új ár.",
  ],
  body: [
    { t: "p", text: "Januárban sokan a tavalyi óradíjjal adnak ajánlatot a tavaszi munkákra. Pedig a munkát már az idei bérekkel fogják elvégezni." },

    { t: "h2", text: "Mi drágul biztosan, és mi valószínűleg?" },
    { t: "table", head: ["Költség", "Mit tudunk?", "Mit tegyél?"], rows: [
      ["Garantált bérminimum", "Megállapodás: 373 200 Ft helyett 396 000 Ft (+6,1%). A rendeletet december 28-án még nem találtuk meg.", "Számolj vele, de bérszámfejtés előtt ellenőrizd"],
      ["Minimálbér", "Megállapodás: 322 800 Ft helyett 347 000 Ft (+7,5%)", "Ugyanez"],
      ["Magasabb bérek", "Nincs rá kötelező emelés", "Döntsd el, kinek mennyit emelsz"],
      ["Alvállalkozók", "Ők is ugyanezt számolják", "Kérj friss árat"],
      ["Anyag", "Kereskedőnként eltér", "Kérj árat érvényességi idővel"],
    ], caption: "A garantált bérminimum ott jár, ahol a munkakörhöz legalább középfokú végzettség kell. Ilyen a legtöbb szakmunka." },

    { t: "h2", text: "Mennyivel drágul egy óra a bérminimumon?" },
    { t: "steps", items: [
      { title: "2026", text: "373 200 Ft bruttó + 13% szocho = 421 716 Ft havonta." },
      { title: "2027", text: "396 000 Ft bruttó + 13% szocho = 447 480 Ft havonta." },
      { title: "Különbség", text: "25 764 Ft havonta, emberenként." },
      { title: "Egy számlázható órára", text: "Ha havi 130 órát tudsz kiszámlázni: kb. 198 Ft-tal több, óránként. És ez még csak a bér." },
    ] },

    { t: "h2", text: "Példa: egy háromfős csapat" },
    { t: "p", text: "Ugyanaz a csapat, mint a [rezsióradíj cikkünkben](/hu/tudastar/rezsioradij-kiszamitasa). 3 szakember, fejenként bruttó 550 000 Ft, havi 900 000 Ft egyéb költség, 130 számlázható óra fejenként." },
    { t: "table", head: ["", "2026", "2027, 6,1% béremeléssel"], rows: [
      ["Bruttó bér, fejenként", "550 000 Ft", "583 550 Ft"],
      ["Bér és szocho, 3 főre", "1 864 500 Ft", "1 978 235 Ft"],
      ["Egyéb költség", "900 000 Ft", "900 000 Ft"],
      ["Önköltség óránként", "7 088 Ft", "7 380 Ft"],
      ["Óradíj 15% haszonnal", "8 152 Ft", "8 487 Ft"],
    ], caption: "Példaszámok, nem piaci árak. Az egyéb költséget változatlannak vettük: ha az is nő, az óradíj még magasabb." },
    { t: "p", text: "A különbség óránként 335 Ft. Kicsinek tűnik. De ha nem írod át az óradíjat, a többletbér havi 113 735 Ft, és azt a hasznodból fizeted." },

    { t: "h2", text: "Számold ki a sajátodat" },
    { t: "p", text: "Írd be a januári béreket, ne a decemberieket. Az egyéb költségnél nézd meg a biztosítást, a lízinget és a könyvelőt is." },
    { t: "tool", tool: "rezsi" },

    { t: "h2", text: "És a hivatalos rezsióradíj?" },
    { t: "p", text: "A [4/2026. KBM rendelet](https://njt.jog.gov.hu/jogszabaly/2026-4-20-9J) szerint az ajánlott legkisebb építőipari rezsióradíj 7 830 Ft + ÁFA. Ezt a 2026-os garantált bérminimumból számolták." },
    { t: "p", text: "Ha a bérminimum januárban nő, ennek az alapja elavul. Új összeget 2027-re a cikk írásakor nem találtunk. Használd alsó viszonyítási pontnak, és számolj a saját költségeidből." },

    { t: "h2", text: "Mi legyen a már kiadott ajánlatokkal?" },
    { t: "table", head: ["Hol tart?", "Mit tehetsz?"], rows: [
      ["Lejárt az érvényessége", "Számold újra, és küldj új ajánlatot új dátummal"],
      ["Még érvényes", "Az ajánlatod általában köt a megadott napig. Jelezd előre, hogy utána új árat adsz"],
      ["Nem írtál rá érvényességet", "Írj most, és tisztázd, meddig tartod az árat"],
      ["Már szerződtetek", "Az árat egyoldalúan általában nem emelheted. Nézd meg, van-e a szerződésben árváltozási pont"],
    ], caption: "Vitás esetben kérdezz meg egy ügyvédet, mielőtt levelet küldesz." },

    { t: "h3", text: "Levél, ha hamarosan lejár az ajánlatod" },
    { t: "template", title: "Másold ki, és írd át", text: `Tárgy: Az ajánlatunk [dátum]-ig érvényes – [munka neve]

Tisztelt [Név]!

[Dátum]-én küldtem ajánlatot a következő munkára: [munka neve]. Az ajánlatban szereplő ár [dátum]-ig érvényes.

2027-ben nőnek a bérköltségeink, ezért ezután új árat kell számolnom. Ha eddig a napig visszajelez, a mostani áron vállalom a munkát.

Ha még van kérdése, vagy változott valami a terveken, írja meg, és átnézem.

Üdvözlettel,
[Név, cég, telefon]` },
    { t: "tip", text: "Csak akkor írd, hogy az ár nőni fog, ha tényleg így lesz. Egy kitalált határidő sok bizalomba kerül." },

    { t: "h3", text: "Mondatok az új ajánlataidba" },
    { t: "template", title: "Érvényesség és árváltozás", text: `Az ajánlat [dátum]-ig érvényes.

Az ár a [dátum]-án ismert anyagárakkal és bérekkel készült.

Az ár akkor érvényes, ha a munka [dátum] előtt elkezdődik. Későbbi kezdésnél az árat közösen felülvizsgáljuk.` },
    { t: "p", text: "Mi kerüljön még az ajánlatba? Itt a teljes lista: [mit tartalmazzon egy kivitelezői árajánlat](/hu/tudastar/kivitelezoi-arajanlat-tartalma)." },

    { t: "h2", text: "Ellenőrzőlista" },
    { t: "checklist", id: "oradij-2027", title: "Mielőtt kiadod az első 2027-es ajánlatot", items: [
      "Kiszámoltam az óradíjat a januári bérekkel.",
      "Valós számlázható órával számoltam, nem 168-cal.",
      "Frissítettem a sablonomban az óradíjat és az egységárakat.",
      "Friss árat kértem az alvállalkozóktól és a kereskedőktől.",
      "Minden kint lévő ajánlatnál tudom, meddig érvényes.",
      "Az új ajánlatokon szerepel az érvényesség és a kezdés dátuma.",
    ] },
    { t: "note", title: "Az ár csak akkor jó, ha a mennyiség is az", text: "Hiába pontos az óradíjad, ha a kiírásból kimaradt egy fal. A [kiírás-ellenőrzés](/hu/kiiras-ellenorzes) megkeresi a hiányzó és ellentmondó tételeket, mielőtt árat adsz. Egy saját munkán [ingyen kipróbálhatod](/hu/ingyenes-proba)." },
  ],
  faq: [
    { q: "Mennyi az építőipari rezsióradíj 2027-ben?", a: "Új, 2027-es összeget a cikk írásakor (2026. december 28.) nem találtunk. A 2026-ban kiadott ajánlott legkisebb mérték 7 830 Ft + ÁFA, ami még a 2026-os bérminimumból jött ki." },
    { q: "Hány százalékkal emeljem az óradíjamat 2027-ben?", a: "Nincs mindenkire jó százalék. Példánkban 6,1%-os béremelés 4,1%-kal magasabb óradíjat ad, mert az egyéb költség nem változott. Számold ki a saját béreiddel és költségeiddel." },
    { q: "Emelhetek árat egy már kiadott ajánlatnál?", a: "Amíg az ajánlat érvényes, általában köt téged. Ha lejárt, adhatsz új árat. Ezért írj minden ajánlatra érvényességi dátumot." },
    { q: "Emelhetek árat, ha már aláírtuk a szerződést?", a: "Egyoldalúan általában nem. Akkor van rá lehetőség, ha a szerződés tartalmaz árváltozási pontot, vagy a megrendelővel közösen módosítjátok. Vitás esetben kérdezz meg egy ügyvédet." },
    { q: "Mennyivel nőttek az építőipari árak 2026-ban?", a: "A KSH szerint 2026 harmadik negyedévében az építőipari termelői árak 5,5%-kal voltak magasabbak, mint egy évvel korábban. Az épületek építésénél 4,4%, a speciális szaképítésnél 6,2% volt az emelkedés." },
  ],
};
