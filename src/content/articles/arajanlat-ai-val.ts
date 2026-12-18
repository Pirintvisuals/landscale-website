import type { Article } from "@/content/tudastar";

/**
 * Workflow article (how to make a quote with AI), deliberately different from
 * chatgpt-promptok (a prompt list) and ai-megbizhatosag (checking budgets). Links to both.
 * Core rule: never let the AI set prices. No Landscale prices.
 */
export const arajanlatAiVal: Article = {
  slug: "arajanlat-ai-val",
  title: "Árajánlat AI-val: mit csinál meg jól, és hol ront el?",
  metaTitle: "Árajánlat készítése AI-val (ChatGPT): lépésről lépésre",
  description: "Hogyan készíts árajánlatot ChatGPT-vel vagy más AI-jal úgy, hogy gyorsabb legyen, de ne hibázz? Mit bízz rá, mit ne, egy hatlépéses munkafolyamat és egy másolható utasítás.",
  excerpt: "Mit bízz az AI-ra az árajánlatban, és mit soha. Hatlépéses munkafolyamat, másolható utasítás, és a hibák, amiket a legtöbben elkövetnek.",
  keywords: ["árajánlat AI-val", "árajánlat ChatGPT", "AI árajánlat készítés", "ChatGPT árajánlat minta", "árajánlat készítése mesterséges intelligenciával", "költségvetés AI-val"],
  published: "2026-12-18",
  updated: "2026-12-18",
  readMinutes: 6,
  tldr: [
    "Az AI-ra bízhatod a tételek összegyűjtését, a szöveget, a kizárásokat és az ellenőrzést. Az egységárat soha.",
    "A mennyiség a tiéd: az AI segíthet ellenőrizni, de a mérésért te felelsz.",
    "Számolni táblázatban számolj, ne a csevegőben. Az AI a szorzásban is tud hibázni.",
    "Lent egy hatlépéses munkafolyamat és egy másolható utasítás az ajánlat vázlatához.",
  ],
  body: [
    { t: "p", text: "Az AI-jal írt árajánlat lehet gyorsabb és alaposabb is, mint a kézzel írt. De csak akkor, ha tudod, melyik részét bízod rá, és melyiket nem." },
    { t: "p", text: "A leggyakoribb hiba: valaki leírja a munkát, és megkérdezi, mennyibe kerül. Az AI ad egy számot. Magabiztosan, szépen formázva, és teljesen kitalálva." },

    { t: "h2", text: "Mit bízz az AI-ra, és mit ne?" },
    { t: "table", head: ["Az ajánlat része", "AI?", "Miért"], rows: [
      ["Tételek összegyűjtése a kiírásból vagy a felmérésből", "Igen", "Gyorsan végigolvas, és ritkán hagy ki tételt, ha kéred"],
      ["Mennyiségek", "Csak ellenőrzésre", "A mérés felelőssége a tiéd. Az AI rákérdezhet, ha valami nem stimmel"],
      ["Egységárak", "Nem", "Nem ismeri a te béredet, rezsidet, beszállítói áraidat"],
      ["Végösszeg, ÁFA", "Nem", "Táblázat számoljon. A csevegő is hibázhat szorzásnál"],
      ["Munka leírása, feltételezések", "Igen", "Világos, ügyfélbarát szöveget ír"],
      ["Mi nem része az árnak", "Igen", "Jó listát ad, amiből kiválasztod, ami rád igaz"],
      ["Ellenőrzés küldés előtt", "Igen", "Megnézi az ügyfél szemével, mi nem egyértelmű"],
    ] },
    { t: "tip", text: "Egyetlen szabály, ami a legtöbb bajt megelőzi: soha ne kérj az AI-tól árat. A számok a te táblázatodból jönnek." },

    { t: "h2", text: "A munkafolyamat, lépésről lépésre" },
    { t: "steps", items: [
      { title: "1. Gyűjtsd össze az alapot", text: "Felmérési jegyzetek, terv, kiírás, fotók. Ha van, a te korábbi, hasonló ajánlatod is. Személyes adatokat cserélj jelölésre: [mit tölts fel és mit ne](/hu/tudastar/ai-adatvedelem-feltoltes)." },
      { title: "2. Tétellista az AI-jal", text: "Kérd meg, hogy gyűjtse ki a tételeket mértékegységgel, és jelölje, honnan vette őket. Kérdezd meg külön, mi hiányozhat." },
      { title: "3. Mennyiségek: te mérsz", text: "A mennyiségeket a tervből vagy a felmérésből te veszed fel. Az AI-jal összevetheted, és ahol eltér, ott nézd meg újra. [Mennyiségszámítás tervből](/hu/tudastar/mennyisegszamitas-tervbol)" },
      { title: "4. Árazás a saját táblázatodban", text: "Egységár a saját anyag- és munkadíjadból, végösszeg és ÁFA a táblázatban. [Egységár-kalkuláció lépésről lépésre](/hu/tudastar/egysegar-kalkulacio-lepesrol-lepesre)" },
      { title: "5. Szöveg az AI-jal", text: "Munka leírása, feltételezések, mi nem része az árnak, ütemezés, érvényesség. Itt spórolsz a legtöbb időt." },
      { title: "6. Ellenőrzés az ügyfél szemével", text: "Add oda az AI-nak a kész ajánlatot, és kérdezd meg: ügyfélként mit nem értenél, mire kérdeznél rá? Utána még egyszer te is nézd át." },
    ] },

    { t: "template", title: "Utasítás az ajánlat vázlatához (2. és 5. lépés)", text: `Kivitelező vagyok, árajánlatot készítek. A csatolt anyagok: [felmérési jegyzet / terv / kiírás].

1. Gyűjtsd ki a munka tételeit táblázatba: tétel, mértékegység, honnan vetted (oldal vagy tételszám). Árat NE írj.
2. Külön listában írd le, mi hiányozhat a tételek közül, és mire kellene rákérdeznem az ügyfélnél.
3. Írj egy rövid, ügyfélbarát leírást a munkáról (5-8 mondat), és sorold fel a feltételezéseimet.
4. Írj egy listát arról, mi NEM része az árnak ennél a munkánál. Csak olyat, ami tényleg előfordulhat.

Ha valamiben nem vagy biztos, írd oda, hogy bizonytalan, ne találj ki adatot.` },
    { t: "p", text: "További kész utasítások leveleihez és ellenőrzéshez: [10 másolható prompt kivitelezőknek](/hu/tudastar/chatgpt-promptok-kivitelezoknek)." },

    { t: "h2", text: "Hol ront el az AI?" },
    { t: "ul", items: [
      "Kitalál egységárat vagy piaci árat, ha kéred, és ha nem kéred is, néha.",
      "Elírja vagy keveri a mértékegységet (m², m³, fm, db).",
      "Számolásnál hibázik, főleg hosszú listánál.",
      "Túl általános szöveget ír, ami bármelyik munkára ráillik.",
      "Kihagy egy tételt, ha a dokumentum hosszú és nem kérted, hogy jelölje a forrást.",
      "Magabiztosan válaszol akkor is, ha nem tudja a választ.",
    ] },
    { t: "p", text: "Hogyan ellenőrizd gyorsan, amit talált: [Mennyire lehet megbízni az AI-ban a költségvetés ellenőrzésénél?](/hu/tudastar/ai-megbizhatosag-koltsegvetes-ellenorzes)" },

    { t: "h2", text: "Mikor éri meg egy kész eszköz?" },
    { t: "p", text: "Ha sok hasonló ajánlatkérés jön (például lakossági munkák), a csevegős módszer is lassú: minden alkalommal be kell másolnod, ellenőrizned, átírnod. Ilyenkor két dolog szokott segíteni:" },
    { t: "ul", items: [
      "Egy árajánlat-kalkulátor a weboldaladon, ami a te áraiddal és szabályaiddal ad első árbecslést az ügyfélnek, és csak a komoly érdeklődőt küldi tovább hozzád. [Így működik](/hu/services/ai-estimator)",
      "Kiírásos munkáknál egy eszköz, ami a kiírásból forrással összegyűjti a tételeket, a mennyiségeket és a kérdéses pontokat. [Ajánlat-előkészítő](/hu/kiiras-ellenorzes)",
    ] },

    { t: "checklist", id: "ai-arajanlat", title: "AI-jal írt ajánlat, küldés előtt", items: [
      "Minden egységár a saját táblázatomból jön, nem az AI-tól.",
      "A végösszeget és az ÁFA-t táblázat számolta.",
      "A mennyiségeket én vettem fel, és ahol eltért az AI-tól, újranéztem.",
      "A leírás erre a munkára szól, nem általános.",
      "A „nem része az árnak” listából kitöröltem, ami nem igaz rám.",
      "Nincs benne olyan adat, amit az AI talált ki.",
    ] },

    { t: "p", text: "Ha még csak most kezdenéd az AI-t: [AI egy kivitelező cégnél: hol kezdd?](/hu/tudastar/ai-bevezetese-kivitelezo-cegnel). Az ajánlat felépítése pontról pontra: [Mit tartalmazzon egy kivitelezői árajánlat?](/hu/tudastar/kivitelezoi-arajanlat-tartalma)" },

    { t: "note", title: "Nézd meg a saját kiírásodon", text: "Küldj egy kiírást, és megmutatom, mit gyűjt ki belőle az Ajánlat-előkészítő: tételek, mennyiségek, kérdéses pontok, forrással. [Ingyenes próba](/hu/ingyenes-proba)" },
  ],
  faq: [
    { q: "Lehet árajánlatot készíteni ChatGPT-vel?", a: "Igen, de csak részben. Az AI jól összegyűjti a tételeket, megírja a leírást és a kizárásokat, és ellenőrzi az ajánlatot. Az egységárakat és a végösszeget viszont a saját táblázatodból számold, mert az AI nem ismeri a költségeidet." },
    { q: "Miért ne kérjek az AI-tól árat?", a: "Mert nem ismeri a te béredet, rezsidet és beszállítói áraidat, ezért egy hihetőnek tűnő, de kitalált számot ad. Az egységárat a saját anyag- és munkadíjadból számold." },
    { q: "Melyik AI a legjobb árajánlat-készítéshez?", a: "Szöveghez és tételek összegyűjtéséhez mindhárom nagy szolgáltatás (ChatGPT, Gemini, Claude) jó. Hosszú kiírásoknál és sok dokumentumnál a Claude szokott erősebb lenni. A választásról külön cikk szól." },
    { q: "Mennyi időt spórol az AI egy árajánlaton?", a: "A legtöbbet a szövegen és a tételek összegyűjtésén. Hogy neked mennyit, azt úgy tudod meg, ha ugyanazt az ajánlatot egyszer AI-jal, egyszer nélküle készíted el, és méred az időt." },
  ],
};
