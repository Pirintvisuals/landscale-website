import type { Article } from "@/content/tudastar";

/**
 * Legal framing kept general on purpose (Dec 2026): átadás-átvétel = Ptk. 6:247. § (vállalkozási
 * szerződés) plus the kivitelezésre vonatkozó kormányrendelet; jegyzőkönyv goes to the e-építési napló
 * where a napló is required; jótállás/szavatosság and kárveszély usually run from the átvétel.
 * No paragraph-level claims or day counts: check njt.jog.gov.hu before adding any.
 */
export const atadasAtvetel: Article = {
  slug: "muszaki-atadas-atvetel",
  title: "Műszaki átadás-átvétel: felkészülés, a nap menete, jegyzőkönyv-sablon",
  metaTitle: "Műszaki átadás-átvétel: ellenőrzőlista és jegyzőkönyv minta",
  description: "Hogyan készülj fel a műszaki átadás-átvételre? Dokumentumok, saját előbejárás, a nap menete, hibalista, és egy másolható átadás-átvételi jegyzőkönyv-sablon.",
  excerpt: "Az átadáson dől el, hogy kifizetik-e a végszámlát, vagy hetekig javítgatsz. Mit készíts elő, hogyan járd be előre, és egy másolható jegyzőkönyv-sablon.",
  keywords: ["műszaki átadás-átvétel", "átadás-átvételi jegyzőkönyv minta", "átadás-átvétel építőipar", "műszaki átadás ellenőrzőlista", "hiánypótlás átadás után"],
  published: "2026-12-10",
  updated: "2026-12-10",
  readMinutes: 8,
  tldr: [
    "Az átadás-átvétellel általában a végszámla, a jótállás kezdete és a kárveszély átszállása is összefügg. Ezért nem formaság.",
    "A legtöbb vita abból lesz, ami az átadás napján derül ki. Járd be előtte magad, a megrendelő szemével.",
    "A dokumentációt (nyilatkozatok, mérési jegyzőkönyvek, megvalósulási terv) előre gyűjtsd össze. A hiánya miatt az átvétel is csúszhat.",
    "Lent egy felkészülési lista, egy előbejárási lista, és egy másolható jegyzőkönyv-sablon hibalistával.",
  ],
  body: [
    { t: "p", text: "A kivitelezés végén mindenki fáradt, és mindenki a végszámlára gondol. Ilyenkor az átadás-átvétel könnyen egy gyors körbejárás lesz, amiből később hetekig tartó javítgatás és vita kerekedik." },
    { t: "p", text: "Pedig egy jól előkészített átadás egy-két óra. Ez a cikk végigmegy azon, mit készíts elő, hogyan járd be előre, és mi kerüljön a jegyzőkönyvbe." },

    { t: "h2", text: "Miért fontos?" },
    { t: "table", head: ["Mi kapcsolódik hozzá", "Mit jelent neked"], rows: [
      ["Teljesítés", "A szerződés szerint jellemzően az átvétellel teljesítesz. Ha határidőre átadsz, nem jár késedelmi kötbér."],
      ["Végszámla", "A legtöbb szerződésben az átvétel vagy a teljesítésigazolás után számlázhatsz."],
      ["Jótállás, szavatosság", "Az átvételtől szokott indulni. A jegyzőkönyv dátuma lesz a kezdőnap."],
      ["Kárveszély", "Az átvétellel általában átszáll a megrendelőre: ami utána történik, már nem a te kockázatod."],
      ["Hibák", "Ami a jegyzőkönyvben hibaként szerepel, azt ki kell javítanod. Ami nem, arról később vita lehet."],
    ], caption: "A pontos következményeket a szerződés és a Ptk. (6:247. §) határozza meg. Nézd meg a saját szerződésedben." },

    { t: "h2", text: "Felkészülés: a dokumentumok" },
    { t: "p", text: "Sok átadás nem a munka miatt csúszik, hanem mert hiányzik egy papír. Ezeket érdemes az utolsó hetekben folyamatosan gyűjteni, nem az átadás előtti estén." },
    { t: "checklist", id: "atadas-dokumentumok", title: "Dokumentumok az átadásra", items: [
      "Megvalósulási dokumentáció (ha a szerződés kéri), a tervtől való eltérések jelölésével.",
      "A beépített anyagok teljesítménynyilatkozatai, termékadatlapjai.",
      "Mérési és vizsgálati jegyzőkönyvek, amik a munkához tartoznak (például nyomáspróba, villamos biztonsági felülvizsgálat).",
      "Gépek, berendezések garanciajegyei, kezelési és karbantartási útmutatói.",
      "A kivitelezői nyilatkozat(ok), amit a szerződés vagy a jogszabály előír.",
      "Az e-építési napló naprakész, ahol vezetése kötelező.",
      "Kulcsok, távirányítók, kódok listája.",
    ] },
    { t: "tip", text: "Kérdezd meg a megrendelőt vagy a műszaki ellenőrt egy-két héttel előtte: milyen dokumentumokat vár az átadásra? Így nem az átadás napján derül ki, hogy valami hiányzik." },

    { t: "h2", text: "Előbejárás: nézd meg a megrendelő szemével" },
    { t: "p", text: "Pár nappal az átadás előtt járd be a munkát egyedül vagy a művezetővel, és írj fel mindent, amit a megrendelő kifogásolhat. Amit most kijavítasz, az nem kerül a jegyzőkönyvbe." },
    { t: "checklist", id: "atadas-elobejaras", title: "Előbejárás, helyiségenként", items: [
      "Felületek: festés, burkolat, fugák egyenletesek, nincs folt, karc, sérülés.",
      "Nyílászárók: nyílnak, zárnak, nem akadnak, a vasalatok be vannak állítva.",
      "Gépészet: minden csap, szifon, szerelvény működik, nincs csöpögés.",
      "Villany: minden kapcsoló, dugalj, lámpa működik, a fedlapok a helyükön.",
      "Takarítás: nincs ott maradt anyag, szerszám, sitt, védőfólia.",
      "Szilikon, élvédők, takarólécek, fedlapok: minden apró befejező elem a helyén.",
      "Fotó minden helyiségről, átadás előtti állapotban.",
    ] },
    { t: "p", text: "Az előbejárás fotói később sokat érnek: ha az átadás után sérül valami, megmutatják, milyen állapotban adtad át." },

    { t: "h2", text: "Az átadás napja" },
    { t: "steps", items: [
      { title: "Résztvevők", text: "Legyen ott valaki, aki a megrendelő nevében átvehet (megrendelő, műszaki ellenőr), és valaki tőled, aki dönthet a javításokról." },
      { title: "Bejárás", text: "Helyiségről helyiségre, a szerződés és a tervek alapján. Mutasd meg, ami működik: kapcsolók, csapok, berendezések." },
      { title: "Hibák felvétele", text: "Minden hibát egyenként, pontos helyével írjatok fel. Ne „a festés hibás”, hanem „nappali, északi fal, ablak mellett, kb. 20 cm-es folt”." },
      { title: "Határidők", text: "Minden hibához egy javítási határidő. Ha valami anyagbeszerzés miatt tovább tart, azt is írjátok le." },
      { title: "Dokumentumok átadása", text: "A dokumentumok listáját a jegyzőkönyvbe is írd bele, hogy látszódjon, mit adtál át." },
      { title: "Aláírás", text: "Mindkét fél aláírja, és mindkettő kap egy példányt. Ahol kötelező, az e-építési naplóban is rögzítsd." },
    ] },
    { t: "tip", text: "Ha a megrendelő egy apró, a használatot nem akadályozó hiba miatt nem akarja átvenni a munkát, ne vitatkozz a helyszínen. Írjátok fel a hibát határidővel, és kérd, hogy a jegyzőkönyvben rögzítsétek az átvételt a hibalistával együtt." },

    { t: "h2", text: "Jegyzőkönyv-sablon" },
    { t: "p", text: "Ha a szerződés vagy a műszaki ellenőr nem ad saját formát, ez a sablon jó kiindulópont. A szögletes zárójeles részeket írd át." },
    { t: "template", title: "Műszaki átadás-átvételi jegyzőkönyv", text: `MŰSZAKI ÁTADÁS-ÁTVÉTELI JEGYZŐKÖNYV

Projekt: [projekt neve, helyszín, hrsz.]
Szerződés: [szerződés száma, kelte]
Az eljárás kezdete: [dátum, időpont]    Befejezése: [dátum, időpont]

Résztvevők:
Megrendelő részéről: [név, beosztás]
Műszaki ellenőr: [név, nyilvántartási szám, ha van]
Vállalkozó részéről: [név, beosztás]

1. Az átadott munka
[A szerződés szerinti munkák megnevezése, vagy: a szerződés szerinti teljes műszaki tartalom.]

2. Átadott dokumentumok
- [megvalósulási dokumentáció]
- [teljesítménynyilatkozatok, termékadatlapok]
- [mérési jegyzőkönyvek]
- [garanciajegyek, kezelési útmutatók]
- [kulcsok: X db]

3. Hibák, hiányosságok
| # | Helyiség / hely | Hiba leírása | Javítási határidő |
| 1 | [nappali, északi fal] | [kb. 20 cm-es folt a festésen] | [2027. ...] |
| 2 | | | |

4. Nyilatkozatok
A megrendelő a munkát a fenti hibalistával [átveszi / nem veszi át, indoklás: ...].
A felsorolt hibák a rendeltetésszerű használatot [nem akadályozzák / akadályozzák].
A vállalkozó a hibákat a megadott határidőig kijavítja, és a javítást írásban jelzi.

5. Egyéb megjegyzések
[...]

Aláírások:
Megrendelő: ____________    Műszaki ellenőr: ____________    Vállalkozó: ____________` },

    { t: "h2", text: "Az átadás után" },
    { t: "ul", items: [
      "Javítsd ki a hibákat a határidőn belül, és minden javítást jelezz írásban, fotóval.",
      "Ha egy hiba nem a te munkád (például a megrendelő más vállalkozója okozta), azt is írásban jelezd.",
      "Állítsd ki a végszámlát a szerződés szerint, a jegyzőkönyvre hivatkozva.",
      "Jegyezd fel a jótállás lejáratát. Ha a szerződés utófelülvizsgálatot ír elő, azt is.",
    ] },

    { t: "note", title: "Nem jogi tanács", text: "Az átadás-átvétel szabályait a szerződés, a Ptk. és a kivitelezésre vonatkozó kormányrendelet együtt határozza meg, és ezek változnak. A pontos szabályokat a saját szerződésedben és a Nemzeti Jogszabálytárban (njt.jog.gov.hu) nézd meg. Vitás esetben kérdezz jogászt." },
    { t: "note", title: "Ami az átadáson kiderül, az a kiírásban kezdődött", text: "A „ez nem volt benne az árban” vitáknak nagy része már a kiírásban ott volt: egy tétel, ami kimaradt, egy mennyiség, ami nem egyezett a tervvel. Az Ajánlat-előkészítő ezeket árazás előtt megtalálja, forrással. [Így működik](/hu/kiiras-ellenorzes), vagy [próbáld ki ingyen](/hu/ingyenes-proba)." },
  ],
  faq: [
    { q: "Mi kerül az átadás-átvételi jegyzőkönyvbe?", a: "A projekt és a szerződés adatai, a résztvevők, az eljárás kezdete és vége, az átadott munka és dokumentumok, a hibák és hiányosságok pontos helyükkel és javítási határidővel, a felek nyilatkozatai az átvételről, és az aláírások." },
    { q: "Megtagadhatja a megrendelő az átvételt kisebb hibák miatt?", a: "A használatot nem akadályozó, kisebb hibák miatt általában nem, ezeket hibalistára veszik javítási határidővel. A pontos szabály a szerződéstől és a jogszabályoktól függ, vitás esetben kérdezz jogászt." },
    { q: "Mikor kezdődik a jótállás?", a: "Általában az átvétel napjától. Ezért fontos, hogy a jegyzőkönyvön pontos dátum legyen, és hogy a saját nyilvántartásodban is rögzítsd a lejáratot." },
  ],
};
