import type { Article } from "@/content/tudastar";

/**
 * Sources (checked 2026-12-18):
 * - OpenAI "Data controls in ChatGPT": Free/Plus/Pro personal chats may train models by default;
 *   toggle "Improve the model for everyone" turns it off for future chats. Business/Enterprise/Edu
 *   workspaces are not used for training by default.
 * - Anthropic: consumer plans (Free/Pro/Max) have a model-improvement setting in privacy settings;
 *   commercial plans (Team/Enterprise/API) are not used for training. Late-2026 reports disagree on
 *   whether the consumer toggle still exists: keep the wording hedged ("nézd meg a beállításaidat").
 * - Google Workspace Privacy Hub: Workspace Gemini chats/files not reviewed by humans or used for
 *   training without permission. Personal Gemini: Keep Activity on by default for adults; then used
 *   for training and a subset reviewed by humans.
 * Menu names change and UI may be Hungarian: describe settings, don't promise exact labels.
 * Not legal advice: keep the note.
 */
export const aiAdatvedelem: Article = {
  slug: "ai-adatvedelem-feltoltes",
  title: "Feltölthetem a tervet és a szerződést a ChatGPT-be? Adatvédelem kivitelezőknek",
  metaTitle: "Feltölthetem a ChatGPT-be? AI és adatvédelem kivitelezőknek",
  description: "Mi történik a tervvel, a kiírással és a szerződéssel, amit a ChatGPT-be, a Geminibe vagy a Claude-ba töltesz? Mit tölts fel nyugodtan, mit ne, és hogyan kapcsold ki a tanítást.",
  excerpt: "Mi történik azzal, amit feltöltesz? Ingyenes, előfizetéses és céges csomag, mit tölts fel és mit ne, és hogyan kapcsold ki, hogy tanuljon belőle.",
  keywords: ["ChatGPT adatvédelem", "feltölthetem a ChatGPT-be", "ChatGPT céges adatok", "AI GDPR", "ChatGPT tanítás kikapcsolása", "AI biztonság cég"],
  published: "2026-12-18",
  updated: "2026-12-18",
  readMinutes: 6,
  tldr: [
    "Az ingyenes és az egyéni előfizetéses csomagoknál a beszélgetéseid alapból a modellek fejlesztésére is mehetnek. Ezt a beállításokban jellemzően ki tudod kapcsolni.",
    "A céges csomagoknál (ChatGPT Business, Claude Team, Google Workspace) a szolgáltatók szerint alapból nem tanítanak a te adataidon.",
    "Magánszemély ügyfél nevét, címét, telefonszámát, jelszót és banki adatot ne tölts fel. A terv és a kiírás előtt nézd meg a titoktartási kikötéseket.",
    "Lent egy két perces anonimizálási módszer és egy ellenőrzőlista feltöltés előtt.",
  ],
  body: [
    { t: "p", text: "Ez az a kérdés, ami miatt sok cégvezető bele sem kezd az AI-ba: „Ha feltöltöm a tervet vagy a szerződést, ki látja? Megtanulja? Kiadja másnak?”" },
    { t: "p", text: "Jogos kérdés. A válasz attól függ, melyik szolgáltatást és melyik csomagot használod, és mit állítottál be. Nézzük sorban." },

    { t: "h2", text: "Mi történik azzal, amit feltöltesz?" },
    { t: "p", text: "Amit beírsz vagy feltöltesz, a szolgáltató szerverére kerül, és ott tárolják. A különbség abban van, hogy mire használhatják:" },
    { t: "ul", items: [
      "a válaszhoz: ez mindig megtörténik, enélkül nem működik;",
      "a modellek fejlesztéséhez (tanításhoz): csomagtól és beállítástól függ;",
      "emberi ellenőrzésre: egyes szolgáltatóknál a beszélgetések egy kis részét emberek is átnézhetik, például biztonsági okból.",
    ] },
    { t: "tip", text: "A tanítás nem azt jelenti, hogy a terved szó szerint megjelenik valaki más válaszában. De ha egy anyag bizalmas, nem érdemes ezt kockáztatni." },

    { t: "h2", text: "Ingyenes, előfizetéses vagy céges csomag?" },
    { t: "table", head: ["Szolgáltatás", "Ingyenes és egyéni előfizetés", "Céges csomag"], rows: [
      ["ChatGPT", "Free, Plus, Pro: alapból mehet tanításra. A beállításokban kikapcsolható („Improve the model for everyone”).", "Business, Enterprise: alapból nem tanítanak rajta."],
      ["Claude", "Free, Pro, Max: az adatvédelmi beállításokban döntesz arról, hogy a beszélgetéseid javíthatják-e a modelleket.", "Team, Enterprise: a kereskedelmi feltételek szerint nem tanítanak rajta."],
      ["Gemini", "Személyes Google-fiók: a tevékenységmentés felnőtteknél alapból be van kapcsolva. Ilyenkor tanításra mehet, és egy részét ember is átnézheti.", "Google Workspace: a csevegések és a feltöltött fájlok engedélyed nélkül nem mennek tanításra és emberi ellenőrzésre."],
    ], caption: "A szolgáltatók oldalai szerint, 2026 decemberében. A feltételek változnak, a saját fiókodban mindig nézd meg az aktuális beállítást." },
    { t: "p", text: "Ha a céged Gmailen és Google Drive-on fut (Google Workspace), lehet, hogy a Gemini céges változata már most a rendelkezésedre áll. Az árakról és a csomagokról: [Melyik AI-t használja egy kivitelező?](/hu/tudastar/melyik-ai-kivitelezonek)" },

    { t: "h2", text: "Mit tölts fel nyugodtan, és mit ne?" },
    { t: "table", head: ["", "Példák", "Mikor"], rows: [
      ["Nyugodtan", "Általános szakmai kérdések, saját sablonok, levélvázlatok név nélkül, anonimizált tételjegyzék", "Bármelyik csomaggal"],
      ["Óvatosan", "Kiírás, terv, műszaki leírás, szerződéstervezet", "Céges csomaggal vagy kikapcsolt tanítással, és ha a dokumentáció nem tiltja"],
      ["Ne", "Magánszemély ügyfél neve, címe, telefonszáma, személyes iratai; jelszavak; bankszámla- és kártyaadatok", "Soha, egyik csomaggal sem"],
    ] },
    { t: "tip", text: "Ha nem tudod eldönteni, kérdezd meg magadtól: odaadnád ezt a papírt egy idegen alvállalkozónak titoktartási szerződés nélkül? Ha nem, ne töltsd fel így." },

    { t: "h2", text: "A titoktartás a szerződésben és a kiírásban" },
    { t: "p", text: "Sok szerződésben és ajánlatkérésben van titoktartási kikötés: a dokumentációt csak az ajánlattételhez használhatod, harmadik félnek nem adhatod át. Hogy egy AI-szolgáltatás ilyen harmadik félnek számít-e, az a kikötés szövegétől függ." },
    { t: "ul", items: [
      "Feltöltés előtt keresd meg a dokumentációban a „titoktartás”, „bizalmas” vagy „harmadik fél” szavakat.",
      "Ha tiltja a továbbadást, vagy nem egyértelmű, kérdezd meg az ajánlatkérőt, vagy dolgozz anonimizált részletekkel.",
      "Közbeszerzésnél a kérdést a kiegészítő tájékoztatás útján teheted fel: [Kérdéslevél ajánlatkérésre](/hu/tudastar/kerdeslevel-ajanlatkeresre).",
    ] },

    { t: "h2", text: "Így kapcsold ki a tanítást" },
    { t: "steps", items: [
      { title: "ChatGPT", text: "Beállítások, majd Adatkezelés (Data controls): kapcsold ki a modell fejlesztésére vonatkozó kapcsolót („Improve the model for everyone”). Ez a későbbi beszélgetésekre vonatkozik." },
      { title: "Claude", text: "Beállítások, majd Adatvédelem (Privacy): nézd meg, hogy a beszélgetéseid javíthatják-e a modelleket, és állítsd be, ahogy szeretnéd." },
      { title: "Gemini", text: "A Google-fiókodban a Gemini-alkalmazások tevékenységénél kapcsold ki a mentést. Céges Workspace-fióknál ezt a rendszergazda kezeli." },
    ] },
    { t: "tip", text: "A menük neve változik, és magyar felületen más lehet. Ha nem találod, keress rá a súgóban: „adatkezelés” vagy „data controls”." },

    { t: "h2", text: "Anonimizálás két perc alatt" },
    { t: "ol", items: [
      "Töröld vagy takard ki a címlapot, a pecsétet és az aláírásokat.",
      "A megrendelő és a tervező nevét cseréld [Megrendelő] és [Tervező] jelölésre, a címet [Helyszín]-re.",
      "Ha csak egy részre van szükséged (például a tételjegyzékre), csak azt töltsd fel, ne az egész csomagot.",
      "A pontos összegeket és egységárakat, ha nem kellenek a feladathoz, hagyd ki.",
    ] },

    { t: "checklist", id: "ai-feltoltes", title: "Feltöltés előtt", items: [
      "Tudom, melyik csomagot használom, és beállítottam a tanítást.",
      "Nincs benne magánszemély neve, címe, telefonszáma.",
      "Nincs benne jelszó, bankszámla- vagy kártyaadat.",
      "Megnéztem, tiltja-e a dokumentáció a továbbadást.",
      "Csak azt a részt töltöm fel, ami a feladathoz kell.",
      "A címlapot, pecsétet, aláírást eltávolítottam.",
    ] },

    { t: "p", text: "Hol kezdd az AI-t egyáltalán: [AI egy kivitelező cégnél: hol kezdd?](/hu/tudastar/ai-bevezetese-kivitelezo-cegnel)" },

    { t: "note", title: "Nem jogi tanács", text: "Ez a cikk általános tájékoztatás a szolgáltatók 2026 decemberi feltételei alapján. Személyes adatok kezelésénél a GDPR szabályai az irányadók. Ha a céged rendszeresen kezel ügyféladatokat AI-eszközökkel, egyeztesd adatvédelmi szakemberrel vagy ügyvéddel." },
    { t: "note", title: "Bizalmas anyaggal is kipróbálható", text: "Ha a saját kiírásodon néznéd meg, mit talál az Ajánlat-előkészítő, a próba bizalmas, és anonimizált anyaggal is működik. [Ingyenes próba](/hu/ingyenes-proba)" },
  ],
  faq: [
    { q: "Feltölthetem a tervet a ChatGPT-be?", a: "Technikailag igen, de előtte nézd meg két dolgot: a csomagodat és beállításodat (tanul-e belőle), és hogy a dokumentáció titoktartási kikötése engedi-e a továbbadást. Ha bizalmas, céges csomaggal vagy anonimizálva töltsd fel." },
    { q: "Tanul a ChatGPT abból, amit feltöltök?", a: "Az ingyenes, Plus és Pro csomagnál alapból mehet tanításra, de a beállításokban kikapcsolható. A Business és Enterprise csomagnál az OpenAI szerint alapból nem tanítanak a céges adatokon." },
    { q: "Melyik AI a legbiztonságosabb céges adatokhoz?", a: "Nem a szolgáltató neve dönt, hanem a csomag. Mindháromnak van céges változata (ChatGPT Business, Claude Team, Google Workspace Gemini), amelynél a feltételek szerint alapból nem tanítanak a te adataidon." },
    { q: "Ügyféladatot beírhatok az AI-ba?", a: "Magánszemély ügyfél nevét, címét, telefonszámát ne. Ezek személyes adatok, amikre a GDPR vonatkozik. Cseréld jelölésre, például [Megrendelő], mielőtt bármit feltöltesz." },
  ],
};
