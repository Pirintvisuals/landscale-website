import type { Article } from "@/content/tudastar";

export const chatgptPromptok: Article = {
  slug: "chatgpt-promptok-kivitelezoknek",
  title: "AI az ajánlatadásban: 10 másolható prompt kivitelezőknek",
  metaTitle: "ChatGPT promptok kivitelezőknek: 10 másolható minta",
  description: "10 kész prompt ChatGPT-hez, Geminihez vagy Claude-hoz: kiírás átnézése, kérdéslevél, ajánlatszöveg, ügyféllevél, pótmunka rögzítése. Másold ki, és írd át.",
  excerpt: "Kiírás átnézése, kérdéslevél, ajánlatszöveg, kellemetlen ügyféllevél. 10 kész prompt, amit kimásolsz, és a saját munkádra írsz át.",
  keywords: ["ChatGPT kivitelező", "ChatGPT prompt építőipar", "AI ajánlatírás", "ChatGPT árajánlat", "prompt minta magyar"],
  published: "2026-12-06",
  updated: "2026-12-06",
  readMinutes: 6,
  tldr: [
    "Az AI annyit ér, amennyit elmondasz neki: ki vagy, mi a feladat, milyen formában kéred a választ.",
    "Lent 10 kész prompt a leggyakoribb ajánlatadási feladatokra, másolás gombbal.",
    "A [szögletes zárójeles] részeket cseréld ki a sajátodra.",
    "Az eredményt mindig ellenőrizd, főleg a számokat és a jogi részeket.",
  ],
  body: [
    { t: "p", text: "A legtöbben úgy használják az AI-t, mint egy keresőt: beírnak egy rövid kérdést, és általános választ kapnak." },
    { t: "p", text: "Ha elmondod neki, ki vagy és mit kérsz pontosan, egészen más minőséget kapsz. Ezek a promptok ebben segítenek." },
    { t: "p", text: "Mindegyik működik ChatGPT-vel, Geminivel és Claude-dal is. Hogy melyiket válaszd: [Melyik AI-t használja egy kivitelező?](/hu/tudastar/melyik-ai-kivitelezonek)" },

    { t: "h2", text: "Egy jó prompt felépítése" },
    { t: "table", head: ["Rész", "Példa"], rows: [
      ["Ki vagy", "„Kivitelező vagyok, belsőépítészeti munkákra adok ajánlatot.”"],
      ["Mi a feladat", "„Nézd át a csatolt tételjegyzéket.”"],
      ["Mire figyeljen", "„Keress elírt mértékegységet és hiányzó adatot.”"],
      ["Milyen formában", "„Táblázatban: tételszám, probléma, javasolt kérdés.”"],
      ["Mit ne csináljon", "„Ne találj ki számot. Ha valami nincs a dokumentumban, írd azt.”"],
    ] },

    { t: "h2", text: "Kiírás és dokumentumok" },
    { t: "prompts", items: [
      { title: "Kiírás első átnézése", text: "Kivitelező vagyok, és ajánlatot készítek a csatolt kiírásra. Nézd át a tételjegyzéket, és keress benne:\n- elírt mértékegységet vagy nagyságrendet,\n- hiányzó adatot, ami nélkül nem lehet árazni (anyag, felület, típus),\n- kétszer szereplő tételt,\n- hivatkozott, de hiányzó mellékletet.\nTáblázatban válaszolj: tételszám, mi a probléma, javasolt kérdés az ajánlatkérőnek. Ne találj ki adatot: ha valami nincs a dokumentumban, írd azt." },
      { title: "Terv és tételjegyzék összevetése", text: "Csatoltam a tervet és a tételjegyzéket. Vesd össze őket: hol tér el a darabszám, a méret vagy az anyag? Hol van olyan munka a terven, ami a tételjegyzékből hiányzik? Minden eltérésnél írd oda, melyik dokumentum melyik pontjáról van szó." },
      { title: "Szerződéses feltételek kigyűjtése", text: "Gyűjtsd ki a csatolt szerződésből azokat a feltételeket, amik az árat vagy a kockázatot befolyásolják: határidők, részhatáridők, kötbér (alap, mérték, felső határ), fizetési határidő, előleg, jótállás, biztosíték. Táblázatban, a pont számával. Ahol szokatlanul szigorú feltételt látsz, jelöld meg." },
    ] },

    { t: "h2", text: "Levelek és ajánlatszöveg" },
    { t: "prompts", items: [
      { title: "Kérdéslevél megírása", text: "Írj kiegészítő tájékoztatás kérést az ajánlatkérőnek, hivatalos, de rövid hangnemben. A projekt: [projekt neve]. A kérdések:\n1. [tétel/oldal] – [mi a probléma]\n2. [tétel/oldal] – [mi a probléma]\nMinden kérdésnél legyen hivatkozás, és ahol lehet, egy igen/nem kérdés." },
      { title: "Ajánlat kísérőlevele", text: "Írj rövid kísérőlevelet az árajánlatomhoz. Ügyfél: [név]. Munka: [rövid leírás]. Emeld ki: [2-3 dolog, ami fontos, pl. kezdési időpont, garancia]. Legyen személyes és egyszerű, ne reklámszöveg. Legfeljebb 120 szó." },
      { title: "Mi nem része az árnak", text: "Kivitelező vagyok, ajánlatot adok erre a munkára: [leírás]. Írj egy listát azokról a dolgokról, amiket az ügyfelek gyakran beleértenek egy ilyen ajánlatba, pedig nem szokták tartalmazni (bontás, sittszállítás, állvány stb.). Ebből választom ki, mi kerüljön az ajánlatba „Az ár nem tartalmazza” részhez." },
      { title: "Kellemetlen levél ügyfélnek", text: "Segíts megírni egy udvarias, de határozott levelet egy ügyfélnek. Helyzet: [pl. a munka közben kiderült, hogy az aljzat nem terhelhető, és ez pótmunka]. Legyen tárgyilagos, írja le, mi derült ki, mi a javaslat, és hogy a munkát írásos jóváhagyás után folytatjuk. Ne legyen benne szemrehányás." },
      { title: "Pótmunka írásos rögzítése", text: "Írj rövid, egyértelmű pótmunka-megrendelő szöveget. Munka: [mi], oka: [miért kell], ár: [összeg vagy egységár], határidőre gyakorolt hatás: [nap]. A végén legyen hely az ügyfél jóváhagyásának. Egyszerű nyelven, egy oldalon." },
    ] },

    { t: "h2", text: "Számolás és ellenőrzés" },
    { t: "prompts", items: [
      { title: "Ajánlat ellenőrzése küldés előtt", text: "Nézd át a csatolt árajánlatomat, mintha az ügyfél lennél. Mi nem egyértelmű benne? Mi hiányzik belőle (érvényesség, fizetési feltételek, mi nem része az árnak, jótállás)? Számold újra a végösszeget, és jelezd, ha valami nem stimmel." },
      { title: "Rezsióradíj átgondolása", text: "Segíts kiszámolni a rezsióradíjamat. Adataim: [létszám], [bruttó bér/fő], [havi egyéb költségek felsorolva], [kiszámlázható óra/fő/hó], [kívánt haszon %]. Mutasd meg a számítást lépésenként, és kérdezz rá arra, ami szerinted kimaradt a költségeim közül." },
    ] },

    { t: "p", text: "Hogyan áll össze ezekből egy teljes árajánlat: [Árajánlat AI-val, lépésről lépésre](/hu/tudastar/arajanlat-ai-val)." },

    { t: "h2", text: "Mire figyelj?" },
    { t: "checklist", id: "ai-promptok", title: "Mielőtt elküldöd, amit az AI írt", items: [
      "A számokat visszanéztem az eredeti dokumentumban.",
      "Jogszabályra, határidőre, kötbérre vonatkozó állítást külön ellenőriztem.",
      "Átírtam a saját hangomra: nem úgy szól, mint egy reklám.",
      "Ügyféladatot csak olyan fiókba töltöttem fel, ahol a beállításokban kikapcsoltam a tanítást, vagy üzleti csomagot használok.",
    ] },
    { t: "note", title: "Ha ennél többet szeretnél", text: "A promptok jó kezdetek, de minden alkalommal neked kell bemásolni, feltölteni, ellenőrizni. Ha azt szeretnéd, hogy az AI egy beállított folyamatként dolgozzon nálatok, abban tudok segíteni. Kivitelezőknek az Ajánlat-előkészítő pont ezt csinálja a kiírásokkal. [Így működik](/hu/kiiras-ellenorzes), vagy [beszéljünk](/hu/contact)." },
  ],
  faq: [
    { q: "Használhatom a ChatGPT-t árajánlat készítéséhez?", a: "Igen, szövegre, ellenőrzésre és a dokumentumok átnézésére jól használható. Az árakat és a mennyiségeket viszont mindig ellenőrizd, mert az AI tévedhet, és néha magabiztosan talál ki számot." },
    { q: "Feltölthetem a kiírást a ChatGPT-be?", a: "Technikailag igen. Előtte nézd meg, mit enged a kiírás titoktartási része, és hogy a fiókodban ki van-e kapcsolva a beszélgetések felhasználása tanításra. Üzleti csomagoknál ez alapból ki van kapcsolva." },
    { q: "Működnek ezek a promptok Geminivel és Claude-dal is?", a: "Igen, mindhárom szolgáltatással működnek. Hosszú dokumentumoknál szerintem a Claude adja a legjobb eredményt." },
  ],
};
