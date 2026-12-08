import type { Article } from "@/content/tudastar";

/**
 * Legal basis checked Dec 2026: egyszerű bejelentés lakóépületek = 281/2024. (IX. 30.) Korm. rendelet
 * (Eljárási kódex) 15. fejezet. Per MÉK's Jan 2026 guidance the minimum documentation has no fire
 * safety part; geotechnika always, geodézia and tartószerkezet only in some cases. The kivitelezési
 * dokumentáció must be at least the same content as the záradékolt documentation. Recheck before
 * changing any of this; the rules change often.
 */
export const egyszeruBejelentes: Article = {
  slug: "egyszeru-bejelentes-terv-arazasa",
  title: "Árazás egyszerű bejelentési tervből: mi hiányzik belőle, és mit kérdezz",
  metaTitle: "Egyszerű bejelentés: árazás a tervből, szakági tervek nélkül",
  description: "Egyszerű bejelentéses családi háznál gyakran nincs gépész, villany vagy tető mennyiség. Mi hiányzik a tervből, hogyan árazd, és mit kérdezz meg előtte.",
  excerpt: "Egyszerű bejelentésnél a terv sokszor csak építészeti. Gépész, villany, tető mennyiség nélkül: mi hiányzik, hogyan árazd, és mit kérdezz.",
  keywords: ["egyszerű bejelentés", "egyszerű bejelentés családi ház", "egyszerű bejelentés terv", "családi ház árajánlat terv alapján", "kivitelezési dokumentáció"],
  published: "2026-12-08",
  updated: "2026-12-08",
  readMinutes: 5,
  tldr: [
    "Az egyszerű bejelentés minimális dokumentációja nem tartalmaz gépész- és villamos tervet.",
    "Ami nincs a tervben, azt vagy feltételezésből árazod, vagy megkérdezed. A kettő között pénz a különbség.",
    "Írd le az ajánlatba, mire adtál árat, és mire nem. Ez a legfontosabb védelmed.",
    "Lent egy lista, mit nézz meg a tervcsomagban, és egy, mit kérdezz meg árazás előtt.",
  ],
  body: [
    { t: "p", text: "Családi háznál egyre gyakoribb, hogy az ajánlatkéréshez egy egyszerű bejelentési tervcsomag jön." },
    { t: "p", text: "Az építészeti rész megvan, de a gépészet, a villany, sokszor a tető mennyisége nincs benne. Árat viszont kell adni." },

    { t: "h2", text: "Mi van egy egyszerű bejelentési tervben?" },
    { t: "p", text: "Az egyszerű bejelentéssel épülő lakóépületekről a 281/2024. (IX. 30.) Korm. rendelet (Eljárási kódex) 15. fejezete szól. A minimálisan előírt dokumentáció az engedélyezéshez kell, nem az árazáshoz." },
    { t: "table", head: ["Általában benne van", "Gyakran hiányzik"], rows: [
      ["Alaprajzok, metszetek, homlokzatok", "Gépészeti terv (víz, csatorna, fűtés)"],
      ["Helyszínrajz, környezetbe illesztés", "Villamos terv"],
      ["Műszaki leírás", "Tetőszerkezet részletes mennyisége"],
      ["Geotechnikai dokumentáció", "Tartószerkezeti terv (csak bizonyos esetekben kötelező)"],
      ["–", "Rétegrendek, csomópontok részletesen"],
    ], caption: "A minimális tartalom változhat, és tervezőnként eltér, mi kerül a csomagba. Mindig nézd meg, mit kaptál ténylegesen." },
    { t: "tip", text: "Ami nincs a tervben, az nem azt jelenti, hogy nem kell megépíteni. Csak azt, hogy neked kell kitalálnod, mennyi." },

    { t: "h2", text: "Három út a hiányzó részekhez" },
    { t: "steps", items: [
      { title: "Megkérdezed", text: "Van-e szakági terv, vagy készül-e? Ha igen, várd meg, vagy kérd el a tervezőtől. Ez a legbiztosabb." },
      { title: "Feltételezésből árazod", text: "Például: „a gépészet 1 fürdő, 1 konyha, padlófűtés, X db kiállással”. Írd le pontosan az ajánlatba, mire adtál árat." },
      { title: "Külön, később árazod", text: "Az építészeti részre fix ár, a gépészetre és a villanyra becsült keret vagy külön ajánlat, amikor megvan a terv." },
    ] },
    { t: "p", text: "Amit nem lehet a tervből kimérni, azt ne rejtsd el az átalányárban. Abból lesz később a vita, hogy ki fizeti. Lásd: [Pótmunka vagy többletmunka?](/hu/tudastar/potmunka-vs-tobbletmunka)" },

    { t: "h2", text: "Mit nézz meg a tervcsomagban?" },
    { t: "checklist", id: "egyszeru-bejelentes-terv", title: "Tervcsomag, árazás előtt", items: [
      "Megvan minden alaprajz, metszet és homlokzat.",
      "A rétegrendek (aljzat, falak, födém, tető) le vannak írva, vagy legalább a műszaki leírásban szerepelnek.",
      "Van tartószerkezeti terv, vagy tudom, hogy nincs, és ezt figyelembe veszem.",
      "Van gépészeti terv, vagy tudom, milyen feltételezéssel árazom.",
      "Van villamos terv, vagy tudom, milyen feltételezéssel árazom.",
      "A tető mennyisége kimérhető a tervből (felület, hajlásszög, bádogos elemek).",
      "A nyílászárók száma és mérete egyezik az alaprajzon és a konszignációban.",
      "Kimértem a fő mennyiségeket, és összevetettem a tervezői költségvetéssel, ha van.",
    ] },
    { t: "p", text: "Ha van tervezői költségvetés, a saját mennyiségeidet ezzel az eszközzel tudod gyorsan összevetni vele: [Mennyiség-összevető](/hu/tudastar/tervezoi-koltsegvetes-ellenorzese)" },

    { t: "h2", text: "Mit kérdezz meg előtte?" },
    { t: "checklist", id: "egyszeru-bejelentes-kerdesek", title: "Kérdések a megrendelőnek vagy a tervezőnek", items: [
      "Készül gépész- és villamos terv? Ha igen, mikorra?",
      "Milyen fűtést terveznek (gáz, hőszivattyú, padlófűtés, radiátor)?",
      "Hány fürdő, WC, konyhai kiállás lesz, és hol?",
      "Milyen tetőfedést és bádogosszerkezetet terveznek?",
      "Mi a megrendelő dolga, és mi a miénk (közműbekötés, tereprendezés, kerítés)?",
      "Van tervezői költségvetés? Ha igen, kérem azt is.",
    ] },
    { t: "tip", text: "Ezekre a kérdésekre a választ írásban kérd. Ha később vita van, ez a bizonyítékod." },

    { t: "h2", text: "Mit írj az ajánlatba?" },
    { t: "ul", items: [
      "Melyik tervre (dátum, tervszám) adtad az árat.",
      "Mi része az árnak, és mi nem. Külön listában.",
      "A feltételezéseidet: pl. fűtés típusa, kiállások száma, tetőfedés.",
      "Mi történik, ha a szakági terv mást mond: új ár a különbözetre.",
    ] },
    { t: "p", text: "Az ajánlat felépítéséről bővebben: [Mit tartalmazzon egy kivitelezői árajánlat?](/hu/tudastar/kivitelezoi-arajanlat-tartalma)" },
    { t: "note", title: "Nem jogi tanács", text: "Az egyszerű bejelentés szabályai gyakran változnak. A pontos előírásokat a Nemzeti Jogszabálytárban (njt.jog.gov.hu) vagy a tervezőnél ellenőrizd." },
    { t: "note", title: "Mennyiség a tervből, géppel", text: "A Tervolvasó abból dolgozik, ami a tervcsomagban van: kiméri a mennyiségeket, és jelzi, mi hiányzik ahhoz, hogy egy tételt árazni lehessen. [Így működik](/hu/tervolvaso), vagy [próbáld ki ingyen egy házon](/hu/ingyenes-proba)." },
  ],
  faq: [
    { q: "Van gépészeti terv egy egyszerű bejelentésnél?", a: "A minimálisan előírt dokumentációban jellemzően nincs gépész- és villamos terv. Hogy a te csomagodban van-e, azt a tervezőtől érdemes megkérdezni." },
    { q: "Hogyan árazzak, ha nincs szakági terv?", a: "Vagy megvárod a tervet, vagy feltételezésből árazol, és ezt pontosan leírod az ajánlatba, vagy a hiányzó részre külön, későbbi ajánlatot adsz." },
    { q: "Elég az egyszerű bejelentési terv a kivitelezéshez?", a: "A kivitelezési dokumentációnak legalább a záradékolt dokumentációval azonos tartalmúnak kell lennie, de a gyakorlatban a kivitelezéshez sokszor részletesebb tervek kellenek. Ezt a tervezővel érdemes tisztázni." },
  ],
};
