import type { Article } from "@/content/tudastar";

/** The two offers (48,0 and 41,5 million Ft) and every missing item in them are invented examples, labelled as such. */
export const ketAjanlat: Article = {
  slug: "ket-ajanlat-ugyanarra-a-hazra",
  title: "Miért tér el két ajánlat ugyanarra a házra? Táblázat, amit odaadhatsz az ügyfelednek",
  metaTitle: "Kivitelezői ajánlatok összehasonlítása, táblázattal",
  description: "Miért milliókkal olcsóbb a másik kivitelező? Hat ok, egy példa végigszámolva, és egy ingyenes Excel, amivel az ügyfél valóban össze tudja hasonlítani az ajánlatokat.",
  excerpt: "Az ügyfél a végösszeget nézi, mert mást nem tud. Adj neki egy táblázatot, amiben kiderül, mi hiányzik az olcsóbból.",
  keywords: ["kivitelezői ajánlat összehasonlítása", "árajánlat összehasonlító táblázat", "építési ajánlatok összehasonlítása", "miért drágább a kivitelező", "olcsóbb ajánlat", "árajánlat összehasonlítás excel"],
  published: "2027-01-01",
  updated: "2027-01-01",
  readMinutes: 7,
  tldr: [
    "A különbség nagy része általában nem az ár, hanem a tartalom: az egyik ajánlatban benne van valami, a másikban nincs.",
    "Az ügyfél ezt nem látja. Két végösszeget lát, és a kisebbet választja.",
    "Ne az olcsóbb céget kritizáld. Adj egy táblázatot, amivel bármelyik ajánlatot ellenőrizheti, a tiédet is.",
    "Lent letöltheted Excelben, és van hozzá egy rövid üzenet, amit vele küldhetsz.",
  ],
  body: [
    { t: "p", text: "„Kaptunk egy másikat, hatmillióval olcsóbb.” Ilyenkor két rossz válasz van. Az egyik, hogy engedsz az árból. A másik, hogy elmondod, milyen munkát végez a másik cég." },
    { t: "p", text: "A harmadik jobb: segítesz az ügyfélnek összehasonlítani. Mert ezt még senki nem mutatta meg neki." },

    { t: "h2", text: "Miért tér el két ajánlat ugyanarra a házra?" },
    { t: "table", head: ["Ok", "Hogyan néz ki az ajánlatban?", "Mit kérdezzen az ügyfél?"], rows: [
      ["Kimaradt valami", "Nincs szó állványról, földelszállításról, sittről", "„Mi az, ami nincs benne az árban?”"],
      ["Más a mennyiség", "Az egyik 142, a másik 165 m² homlokzattal számol", "„Hány négyzetméterrel számoltak?”"],
      ["Más az anyag", "„Hőszigetelt ablak”, típus és érték nélkül", "„Pontosan melyik gyártó melyik terméke?”"],
      ["Becsült tétel", "„Kb.”, „tájékoztató ár”, „felmérés után”", "„Melyik ár végleges, és melyik változhat?”"],
      ["Nettó vagy bruttó", "A végösszeg mellett nincs odaírva", "„Ez az, amit összesen fizetek?”"],
      ["Más a feltétel", "Nincs határidő, garancia, fizetési ütem", "„Mikor készül el, és mi van, ha csúszik?”"],
    ] },
    { t: "p", text: "Van egy hetedik ok is: a másik tényleg olcsóbban dolgozik. Kisebb a rezsije, vagy most kell neki a munka. Ez is előfordul, és ezzel nem kell vitatkozni. De amíg az első hat nincs tisztázva, nem tudod, hogy erről van-e szó." },

    { t: "h2", text: "Egy példa végigszámolva" },
    { t: "p", text: "Kitalált számok, hogy lásd a logikát. Két bruttó ajánlat ugyanarra a családi házra: a tiéd 48 millió, a másik 41,5 millió forint. A különbség 6,5 millió. Végigmentek a listán, és ez hiányzik az olcsóbból:" },
    { t: "table", head: ["Ami hiányzik belőle", "Becsült ára"], rows: [
      ["Háromrétegű üvegezés, mert kétrétegűvel számolt", "1 600 000 Ft"],
      ["Homlokzati állvány", "1 200 000 Ft"],
      ["Föld elszállítása", "900 000 Ft"],
      ["Lábazat szigetelése", "700 000 Ft"],
      ["**Összesen**", "**4 400 000 Ft**"],
    ], caption: "Kitalált példa, nem piaci árak." },
    { t: "p", text: "Az olcsóbb ajánlat valójában 45,9 millió. A 6,5 milliós különbségből **2,1 millió** maradt. Erről már lehet beszélni: ennyiért adsz fix határidőt, részletes szerződést vagy hosszabb garanciát." },
    { t: "tip", text: "Hatmilliót nehéz megmagyarázni. Kétmilliót, konkrét dolgokkal, meg lehet." },

    { t: "h2", text: "A táblázat, amit odaadhatsz" },
    { t: "download", title: "Ajánlat-összehasonlító: ingyenes Excel", text: "Három ajánlat fér el benne egymás mellett. Az ügyfél soronként beírja, mi van benne és mi nincs, a hiányzókhoz egy becsült árat, és a táblázat kiszámolja, melyik mennyibe kerül valójában. A sorokat átírhatod a saját szakmádra.", href: "/letoltes/ajanlat-osszehasonlito.xlsx", label: "Excel letöltése" },
    { t: "p", text: "Küldd el az ajánlatoddal együtt, mielőtt megkapja a másikat. Ha csak utána jön elő, magyarázkodásnak hat. Ha előtte, segítségnek." },
    { t: "template", title: "Üzenet az ügyfélnek, a táblázat mellé", text: `Kedves [Név]!

Mellékelten küldöm az ajánlatunkat a [munka megnevezése] munkára.

Gondolom, több helyről is kérnek árat, és ez így van rendjén. Küldök hozzá egy rövid táblázatot, amivel egymás mellé tudják tenni az ajánlatokat. A végösszeg sokszor azért tér el, mert az egyikben benne van például az állvány vagy a sitt elszállítása, a másikban nincs.

A mi oszlopunkat kitöltöttem. Ha a másik ajánlatnál valamelyik sor nem derül ki, érdemes rákérdezni.

Ha bármelyik sornál elakadnak, hívjanak nyugodtan. [nap]-án úgyis keresem Önöket.

Üdvözlettel,
[Név], [cég], [telefon]` },

    { t: "h2", text: "Mit mondj, ha már megkapta az olcsóbbat?" },
    { t: "ul", items: [
      "**„Lehet, hogy jó ajánlat. Megnézzük együtt, ugyanaz van-e benne?”** Nem támadsz, és az ügyfél is ezt szeretné tudni.",
      "**„Melyik sor tér el a legjobban?”** Egy sorról könnyebb beszélni, mint a végösszegről.",
      "**„Ha ezt kivesszük, nálunk is ennyi.”** Ha engedni akarsz, tartalomból engedj, ne az árból.",
    ] },
    { t: "p", text: "Ne kérd el a másik cég ajánlatát, ha az ügyfél magától nem mutatja. A táblázat pont azért jó, mert ő tölti ki, otthon, nyugodtan." },

    { t: "h2", text: "Előbb a sajátodat nézd meg" },
    { t: "p", text: "A táblázat visszafelé is működik. Ha a te ajánlatodból hiányzik valami, az is kiderül. Ezért mielőtt elküldöd:" },
    { t: "checklist", id: "ket-ajanlat-sajat", title: "Kiállja az összehasonlítást az ajánlatom?", items: [
      "Le van írva, mi nincs benne.",
      "Ott vannak a mennyiségek, nem csak a végösszeg.",
      "Az anyagoknál gyártó és típus szerepel.",
      "Látszik, melyik ár végleges és melyik becsült.",
      "Odaírtam, hogy bruttó vagy nettó.",
      "Van benne kezdés, befejezés, fizetési ütem és garancia.",
      "Van érvényességi ideje.",
    ] },
    { t: "p", text: "A teljes felépítés itt van: [mit tartalmazzon egy kivitelezői árajánlat](/hu/tudastar/kivitelezoi-arajanlat-tartalma). Ha te kérsz árat alvállalkozótól, ahhoz [külön árkérő levél és tábla](/hu/tudastar/arkeres-alvallalkozotol-beszallitotol) van. Ha pedig az ügyfél a táblázat után is hallgat, [így keresd meg újra](/hu/tudastar/ajanlat-utankovetese)." },

    { t: "note", title: "A mennyiségek adják a legerősebb érvet", text: "Ha tudod, hogy a homlokzat a terv szerint 165 m², és a másik 142-vel számolt, nincs miről vitatkozni. Készítettem egy programot, ami a tervből kigyűjti ezeket a számokat, mindegyik mellett a forráslappal, Excelben. [Így működik](/hu/kiiras-ellenorzes), vagy [próbáld ki ingyen egy saját terven](/hu/ingyenes-proba)." },
  ],
  faq: [
    { q: "Hogyan lehet összehasonlítani két kivitelezői ajánlatot?", a: "Ne a végösszeget nézd, hanem soronként a tartalmat: mi van benne, milyen mennyiséggel és milyen anyaggal számol, bruttó-e, és melyik ár végleges. Ami az egyikből hiányzik, annak a becsült árát add hozzá, és úgy vesd össze a két összeget." },
    { q: "Miért ad két kivitelező teljesen más árat ugyanarra a házra?", a: "Leggyakrabban azért, mert mást áraztak be: kimaradt egy tétel, más mennyiséggel vagy más anyaggal számoltak, vagy az egyik nettó, a másik bruttó. Csak ezután jön az, hogy az egyik cég tényleg olcsóbban dolgozik." },
    { q: "Mit mondjak, ha az ügyfél olcsóbb ajánlatot kapott?", a: "Ajánld fel, hogy megnézitek együtt, ugyanaz van-e benne. Ne a másik céget minősítsd. Ha engedni akarsz, a tartalomból vegyél ki valamit, ne az árat csökkentsd ugyanarra a munkára." },
  ],
};
