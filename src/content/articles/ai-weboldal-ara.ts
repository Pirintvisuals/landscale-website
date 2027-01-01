import type { Article } from "@/content/tudastar";

/**
 * Prices: Wix, Lovable, chat AI subscriptions as read on 2026-12-28 (see weboldal-ai-val.ts). Nethely hosting
 * (950 Ft + VAT first year, 7 900 Ft + VAT after) and Rackhost .hu domain (490 / 2 900 Ft + VAT) read on 2027-01-01.
 * 250–800 thousand Ft for a made-to-order company site: 1B Telecom blog (1b.hu), 2026.
 * 3-year totals: Wix 17 × 36 = 612 $, Lovable 25 × 36 = 900 €, hosting 1 207 + 2 × 10 033 = 21 273 Ft, domain 622 + 2 × 3 683 = 7 988 Ft.
 */
export const aiWeboldalAra: Article = {
  slug: "mennyibe-kerul-egy-ai-weboldal",
  title: "Mennyibe kerül egy AI-val készült weboldal? Az első év és a harmadik év ára",
  metaTitle: "Mennyibe kerül egy AI-val készült weboldal? (2027)",
  description: "Magad csinálva az első évben akár 20 dollár és 2 000 Ft, készíttetve 250–800 ezer Ft. Háromévnyi költség eszközönként, rejtett díjak és a saját időd ára.",
  excerpt: "A havi díj kicsinek látszik, három év alatt viszont sokat számít, melyik utat választod. Számok eszközönként, rejtett költségekkel.",
  keywords: ["mennyibe kerül egy AI-val készült weboldal", "AI weboldal ára", "weboldal készítés ára 2027", "weboldal költségek", "weboldal fenntartás ára", "weboldal kivitelezőknek ár"],
  published: "2027-01-01",
  updated: "2027-01-01",
  readMinutes: 6,
  tldr: [
    "Ha magad csinálod, az első évben a legolcsóbb út nagyjából 20 dollár és 2 000 Ft: egy hónap AI-előfizetés, tárhely és domain.",
    "Oldalkészítővel (Wix, Lovable) havi 17 dollár vagy 25 euró, de ezt addig fizeted, amíg fent van az oldal.",
    "Ha valakivel csináltatod, egy többoldalas céges oldal a nyilvános 2026-os árak szerint 250–800 ezer Ft.",
    "A legnagyobb tétel, amit senki nem ír ki: a saját időd.",
  ],
  body: [
    { t: "p", text: "Aki erre keres rá, általában egy számot szeretne. Itt van: **egy hétvégéd és pár ezer forint, vagy pár százezer forint és egy beszélgetés.** A kettő között az a különbség, hogy ki dolgozik vele." },
    { t: "p", text: "Weboldalakat is készítek, úgyhogy az érdekem az lenne, hogy a drágábbat ajánljam. Ezért inkább leírom mindkettőt számokkal." },

    { t: "h2", text: "Mennyibe kerül három év alatt?" },
    { t: "p", text: "A havi díj megtévesztő. Egy weboldal évekig fent van, ezért azt nézd, mennyi lesz a harmadik év végére." },
    { t: "table", head: ["Út", "Az első évben", "Három év alatt"], rows: [
      ["ChatGPT, Gemini vagy Claude + saját tárhely", "20 $ + kb. 1 800 Ft", "20 $ + kb. 29 000 Ft"],
      ["Wix, éves fizetéssel", "204 $ + domain", "612 $ + domain"],
      ["Lovable, havi előfizetéssel", "300 € + domain", "900 € + domain"],
      ["Elkészítteted", "250–800 ezer Ft + fenntartás", "Ugyanennyi + 3 év fenntartás"],
    ], caption: "Saját számítás a szolgáltatók oldalán látott árakból (2026. december 28. és 2027. január 1.). Az első sor egy hónap AI-előfizetéssel számol. Tárhely: Nethely legkisebb csomagja, bruttó 1 207 Ft, a második évtől 10 033 Ft. Domain: Rackhost, .hu, bruttó 622 Ft, utána évi 3 683 Ft. A készíttetés ára az 1B Telecom 2026-os összefoglalójából." },
    { t: "p", text: "Miért ennyire olcsó az első sor? Mert ott az AI csak **elkészíti** az oldalt, utána az a tiéd. Lemondod az előfizetést, és az oldal megy tovább a saját tárhelyeden. Az oldalkészítőnél bérled: ha nem fizetsz, a saját domaineden nem marad fent." },
    { t: "tip", text: "Mielőtt előfizetsz bármire, kérdezd meg: ha jövőre lemondom, mi marad nálam?" },

    { t: "h2", text: "Akkor miért nem ezt csinálja mindenki?" },
    { t: "p", text: "Mert az olcsó úthoz érteni kell egy kicsit. Az AI megírja az oldalt, de neked kell feltenni a tárhelyre, bekötni a domaint, megnézni telefonon, és észrevenni, ha valami nem működik. Ha ez nem megy, az oldalkészítő havi díja ennek a kényelmét fizeti meg." },
    { t: "p", text: "Az eredmény is más. Szerintem messze a Claude-dal lehet a legjobb oldalt csinálni, de ahhoz kell a legtöbb hozzáértés. A Lovable a legkönnyebb, viszont nagyon látszik rajta, hogy AI csinálta. Részletesen itt írtam le, lépésekkel és másolható prompttal: [weboldal AI-val kivitelezőként](/hu/tudastar/weboldal-keszitese-ai-val-kivitelezonek)." },

    { t: "h2", text: "Mi az, amit nem írnak ki az árlistára?" },
    { t: "table", head: ["Rejtett költség", "Miért fáj?"], rows: [
      ["A második év", "Az akciós első év után a tárhely és a domain ára a többszörösére ugrik"],
      ["Deviza", "Dollárban vagy euróban fizetsz, az árfolyam a tiéd"],
      ["A saját időd", "Egy hétvége az első változat, utána minden módosítás is a te estéd"],
      ["Fotók", "Saját, jó képek nélkül a legszebb oldal is üres"],
      ["Céges e-mail-cím", "Van, ahol a csomagban van, van, ahol külön díj"],
      ["Költözés", "Oldalkészítőről elköltözni sokszor azt jelenti, hogy újra megcsinálod"],
    ] },

    { t: "h2", text: "Mennyit ér a saját időd?" },
    { t: "p", text: "Számold ki úgy, mint egy munkát. Példa: ha 25 órát töltesz vele, és egy órád 8 000 Ft-ba kerül, az 200 000 Ft. Ez nem jön le a számládról, de ennyit nem dolgoztál máshol." },
    { t: "p", text: "Ha télen, két munka között csinálod, ez az idő olcsó. Ha szezonban, este tizenegykor, akkor drága, és valószínűleg félbe is marad. A saját számodat a [rezsióradíj-kalkulátorral](/hu/tudastar/rezsioradij-kiszamitasa) tudod kiszámolni." },

    { t: "h2", text: "Melyiket válaszd?" },
    { t: "ul", items: [
      "**Csináld magad**, ha ajánlásból élsz, és csak egy oldal kell, amit az ügyfél megnéz, mielőtt felhív.",
      "**Fizess oldalkészítőt**, ha gyorsan kell valami egyszerű, és nem akarsz tárhellyel foglalkozni.",
      "**Csináltasd meg**, ha az oldaltól munkát vársz: hogy megtaláljanak, jó munkára kérjenek árat, és elküldjék hozzá a tervet.",
    ] },
    { t: "p", text: "Az utóbbinál ne az árat nézd először. Egyetlen megnyert munka haszna sokszor több, mint az oldal ára. A kérdés az, hogy hoz-e egyet." },

    { t: "h2", text: "Mit kérdezz, ha valakivel csináltatod?" },
    { t: "p", text: "Ugyanaz a baj, mint a kivitelezői ajánlatoknál: [két ajánlat azért tér el, mert mást tartalmaz](/hu/tudastar/ket-ajanlat-ugyanarra-a-hazra)." },
    { t: "checklist", id: "weboldal-ar-kerdesek", title: "Kérdések, mielőtt aláírod", items: [
      "Kinek a nevén lesz a domain? (A tiéden legyen.)",
      "Ha szakítunk, megkapom az oldalt, és máshol is működik?",
      "Mennyi a havi vagy éves díj, és pontosan mi van benne?",
      "Ki írja a szövegeket, és ki szerzi be a fotókat?",
      "Mennyibe kerül egy módosítás egy év múlva?",
      "Sablonból készül, vagy a cégemre szabva?",
      "Megnézhetek két-három oldalt, amit kivitelezőnek csináltál?",
    ] },

    { t: "note", title: "Ha rám bíznád", text: "Kivitelezőknek készítek weboldalakat, sablon nélkül. Nézd meg, [mi van benne](/hu/services/website-design), és [mi készült már el](/hu/case-studies). Ha írsz pár sort arról, mit vársz az oldaltól, [megmondom, mennyi lenne](/hu/contact), és azt is, ha szerintem elég, ha magad csinálod." },
  ],
  faq: [
    { q: "Mennyibe kerül egy AI-val készült weboldal?", a: "Ha magad csinálod, az első évben nagyjából 20 dollár az AI-előfizetés egy hónapra, plusz kb. 1 800 Ft tárhelyre és .hu domainre. Oldalkészítővel havi 17 dollár vagy 25 euró. Ha elkészítteted, egy többoldalas céges oldal a nyilvános 2026-os árak szerint 250–800 ezer forint." },
    { q: "Van havi díja egy AI-val készült weboldalnak?", a: "Attól függ, hol van. Wixnél vagy Lovable-nél igen, amíg a saját domaineden fent akarod tartani. Ha az AI-val megíratott oldalt saját tárhelyre teszed, csak a tárhely és a domain éves díja marad." },
    { q: "Olcsóbb egy weboldal, ha a készítője is AI-t használ?", a: "Lehet olcsóbb és gyorsabb, mert a kódolás rövidebb. A szöveg, a fotók, a szerkezet és az, hogy az oldal érdeklődőt hozzon, ugyanúgy munka. Azt kérdezd, mit kapsz érte, ne azt, mivel készült." },
    { q: "Mennyi egy weboldal éves fenntartása?", a: "Saját tárhelyen a két megnézett magyar szolgáltatónál a második évtől nagyjából 14 000 Ft évente, domainnel együtt. Ha valaki karban is tartja és frissíti, annak külön díja van." },
  ],
};
