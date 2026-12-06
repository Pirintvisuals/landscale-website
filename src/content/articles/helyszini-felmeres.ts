import type { Article } from "@/content/tudastar";

export const helysziniFelmeres: Article = {
  slug: "helyszini-felmeres-ellenorzolista",
  title: "Helyszíni felmérés: ellenőrzőlista, hogy ne maradjon ki semmi az ajánlatból",
  metaTitle: "Helyszíni felmérés ellenőrzőlista kivitelezőknek",
  description: "Mit nézz meg egy helyszíni felmérésen, mielőtt árat adsz? Kipipálható ellenőrzőlista a felmérés előttre és a helyszínre, plusz amit utána rögzíts.",
  excerpt: "Bejutás, közművek, aljzat, falak, ami nem látszik. Kipipálható ellenőrzőlista a felmérés előttre és a helyszínre, telefonról is.",
  keywords: ["helyszíni felmérés", "felmérési lap kivitelező", "felmérés ellenőrzőlista", "felújítás felmérés", "árajánlat felmérés"],
  published: "2026-12-06",
  updated: "2026-12-06",
  readMinutes: 4,
  tldr: [
    "A felmérésen kimaradt dolgot vagy ingyen csinálod meg, vagy vita lesz belőle.",
    "Készülj előre: kérd el a terveket, a fotókat és az ügyfél elképzeléseit.",
    "A helyszínen a bejutást, a közműveket és az aljzatot is nézd meg, ne csak azt, amit fel kell újítani.",
    "Lent két kipipálható lista: felmérés előtt és a helyszínen. Telefonon is működik, és megjegyzi a pipákat.",
  ],
  body: [
    { t: "p", text: "Egy felmérés egy-két óra. Amit ott nem veszel észre, az a munka közben derül ki, és akkor már pénz." },
    { t: "p", text: "Ez a lista azt szedi össze, mit érdemes megnézni, hogy az ajánlatod a valóságra épüljön." },

    { t: "h2", text: "Felmérés előtt" },
    { t: "checklist", id: "felmeres-elotte", title: "Mielőtt elindulsz", items: [
      "Elkértem a terveket, ha vannak (alaprajz, metszet, gépészet).",
      "Elkértem pár fotót a helyszínről.",
      "Megkérdeztem, mit szeretne pontosan az ügyfél, és mi a kerete.",
      "Megkérdeztem, mikor kellene kezdeni, és van-e fix határidő.",
      "Viszem a mérőszalagot vagy lézert, vízmértéket, nedvességmérőt, és feltöltött telefont a fotókhoz.",
    ] },

    { t: "h2", text: "A helyszínen" },
    { t: "checklist", id: "felmeres-helyszinen", title: "A helyszínen", items: [
      "Bejutás: parkolás, lift vagy lépcső, ajtók szélessége, hol lehet anyagot tárolni.",
      "Sitt: hova kerülhet konténer, kell-e közterület-foglalás.",
      "Közművek: hol a víz, a gáz, az áram elzárása, és milyen állapotú.",
      "Elektromos hálózat: bírja-e a gépeket, kell-e bővítés.",
      "Aljzat: síkság, repedés, nedvesség, terhelhetőség.",
      "Falak: függőleges-e, vizesedés, penész, üreges vakolat.",
      "Nyílászárók: méretek, állapot, marad vagy cserélendő.",
      "Minden helyiség méretei, belmagasság.",
      "Amit nem látsz (padló alatt, fal mögött): jelöld kockázatként.",
      "Fotó minden helyiségről és minden problémás pontról.",
    ] },
    { t: "tip", text: "Ami nem látszik, de az árat befolyásolhatja, azt írd le feltételezésként az ajánlatba." },

    { t: "h2", text: "Utána: amit rögzíts" },
    { t: "steps", items: [
      { title: "Mérések egy helyen", text: "Helyiségenként: méretek, felületek, darabszámok. Ebből árazol, és ebből számolsz pótmunkánál is." },
      { title: "Fotók névvel", text: "Helyiség és dátum szerint. Ha később vita van az eredeti állapotról, ez a bizonyítékod." },
      { title: "Feltételezések listája", text: "Amit nem tudtál ellenőrizni. Ez kerül az ajánlat „Az ár feltételezi” részébe. [Hogyan](/hu/tudastar/kivitelezoi-arajanlat-tartalma)" },
      { title: "Nyitott kérdések az ügyfélnek", text: "Anyagválasztás, szín, mi maradjon, mi menjen. Egy listában küldd el, ne telefonon szétszórva." },
    ] },

    { t: "h2", text: "Ha terv alapján árazol, nem felmérésből" },
    { t: "p", text: "Új építésnél vagy nagyobb munkánál nincs mit felmérni, csak a tervcsomag van. Ott a mennyiségeket a tervből kell kiszámolni, és összevetni a tervezői költségvetéssel." },
    { t: "p", text: "Erről itt: [Tervezői költségvetés ellenőrzése](/hu/tudastar/tervezoi-koltsegvetes-ellenorzese)." },
    { t: "note", title: "Tervből mennyiség, géppel", text: "A Tervolvasó beolvassa a terveket, kiméri a mennyiségeket, és soronként összeveti a tervezői költségvetéssel. Minden szám mellett ott a tervlap. [Így működik](/hu/tervolvaso), vagy [próbáld ki ingyen](/hu/ingyenes-proba)." },
  ],
  faq: [
    { q: "Mit kell megnézni egy helyszíni felmérésen?", a: "A felújítandó részek méretét és állapotát, de a bejutást, a sitt elszállítását, a közműveket, az elektromos hálózatot és az aljzat állapotát is. Amit nem látsz, azt jelöld kockázatként." },
    { q: "Kérhetek pénzt a felmérésért?", a: "Igen, sokan kérnek felmérési díjat, és megbízás esetén beszámítják a munka árába. Hogy nálad megéri-e, azt az dönti el, hány felmérésből lesz munka." },
    { q: "Mit tegyek azzal, amit a felmérésen nem láttam?", a: "Írd le feltételezésként az ajánlatba (például: „az ár feltételezi, hogy az aljzat terhelhető”), és azt is, mi történik, ha nem így van." },
  ],
};
