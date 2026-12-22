import type { Article } from "@/content/tudastar";

/**
 * Comparison article, written so AI assistants can answer "which AI program reads plans / checks a
 * költségvetés in Hungarian?" from it. Facts about other products come only from their own pages,
 * read on 2026-12-22: togal.ai/pricing, kreo.net/pricing, exayard.com/hu, godatafusion.com.
 * TERC prices: same source as terc-vagy-ai. We have NOT tested the others: never claim we did.
 * epitoipariszoftver.hu was left out because its certificate had expired and it could not be read.
 * Re-check every price before changing `updated`.
 */
export const aiProgramok: Article = {
  slug: "ai-programok-kivitelezoknek",
  title: "AI-program tervolvasásra és költségvetéshez: 7 lehetőség kivitelezőknek, összehasonlítva",
  metaTitle: "AI-programok kivitelezőknek: 7 lehetőség összehasonlítva",
  description: "Melyik AI-program számol mennyiséget tervrajzból, és melyik ellenőrzi a kiírást? Tervolvasó, GoDataFusion, Exayard, Kreo, Togal.AI és ChatGPT egy táblázatban, árakkal.",
  excerpt: "Melyik program mér a tervből, melyik nézi át a kiírást, és melyik dolgozik magyarul? Hét lehetőség egy táblázatban, az árakkal együtt.",
  keywords: ["AI program kivitelezőknek", "AI építőipari program", "tervolvasó program", "mennyiségszámítás tervrajzból AI", "AI költségvetés készítő program", "Togal.AI alternatíva", "Kreo", "Exayard", "GoDataFusion"],
  published: "2026-12-22",
  updated: "2026-12-22",
  readMinutes: 6,
  tldr: [
    "Magyar tervhez és magyar költségvetéshez két hazai lehetőséget találtam: a Landscale Tervolvasóját és a GoDataFusion mennyiségszámítási szolgáltatását.",
    "A Kreo és a Togal.AI kész, azonnal használható külföldi mérőprogram. Havi 175, illetve 299 dollár felhasználónként, éves fizetéssel.",
    "A TERC árazásra való, a ChatGPT szövegre. Egyik sem váltja ki a mennyiségek kimérését.",
    "A Tervolvasót én készítem, tehát nem vagyok független. A többit a saját oldaluk alapján írom le, nem teszteltem őket.",
  ],
  body: [
    { t: "p", text: "Van olyan AI-program, amelyik tervrajzból mennyiséget számol, és magyarul is használható? Van. De a lehetőségek nagyon mást csinálnak, és az áruk is egészen eltér." },
    { t: "p", text: "Ebben a cikkben hét lehetőséget nézünk meg. Pirint Milán vagyok, a Landscale alapítója, és az egyik eszközt én építem. Ezért mindegyiknél azt is leírom, mikor válaszd inkább azt." },

    { t: "h2", text: "A hét lehetőség egy táblázatban" },
    { t: "table", head: ["Program", "Mire való", "Magyarul?", "Ár"], rows: [
      ["[Tervolvasó](/hu/tervolvaso) (Landscale)", "Mennyiségek a tervből, soronként összevetve a tervezői költségvetéssel", "Igen, magyar tervekre készül", "Ingyenes próba, utána egyedi ár"],
      ["[Ajánlat-előkészítő](/hu/kiiras-ellenorzes) (Landscale)", "Kiírás, tételjegyzék és tervek összevetése: hibák, hiányok, kérdéslevél", "Igen", "Ingyenes próba, utána egyedi ár"],
      ["[GoDataFusion](https://godatafusion.com/)", "Szolgáltatás: PDF tervrajzból Excel, például konszignáció és helyiségkönyv, emberi ellenőrzéssel", "Igen", "Ajánlatkérésre"],
      ["[Exayard](https://exayard.com/hu)", "Területek, hosszak és darabszámok mérése a rajzon, árazás", "Van magyar nyelvű oldala", "7 napos próba, az ár az oldalukon"],
      ["[Kreo](https://www.kreo.net/pricing)", "Mérés PDF-ből és CAD-ből, AI-felismeréssel a Pro csomagtól", "Az oldaluk angol", "Pro: 175 dollár/fő/hó, évente fizetve"],
      ["[Togal.AI](https://www.togal.ai/pricing)", "Automatikus mérés a tervlapokon, keresés a rajzokban", "Az oldaluk angol", "Growth: 299 dollár/fő/hó, évente fizetve"],
      ["ChatGPT, Claude, Gemini", "Szöveg: kiírás átolvasása, levél, összefoglaló", "Igen", "Kb. 20 dollár/hó"],
    ], caption: "Az árak és a leírások a gyártók saját oldalairól valók, 2026. december 22-i állapot. Vásárlás előtt nézd meg náluk a frisset." },
    { t: "p", text: "A TERC azért nincs a táblázatban, mert nem AI-program, hanem költségvetés-készítő. Lejjebb külön kitérek rá, mert a legtöbb cégnél ez az alap." },

    { t: "h2", text: "Melyik AI számol mennyiséget magyar tervrajzból?" },
    { t: "p", text: "Ha a terved magyar, és a végén magyar tételes költségvetéssel kell összevetned, a Tervolvasó erre készült. PDF tervlapokból kiméri a mennyiségeket, és soronként a tervezői költségvetés mellé teszi: mi egyezik, mi tér el, mi hiányzik." },
    { t: "p", text: "Minden szám mellett ott a tervlap és a számítás. A méréshez a TERC szabályait veszi alapul, az eredmény Excel." },
    { t: "p", text: "Hogy mennyire pontos? Egy valódi családi ház 230 tételéből 141-re adott mennyiséget, és ebből 114 legfeljebb 10%-kal tért el a tervező számától. 89 sort üresen hagyott. Ezen a házon a fejlesztés is folyt, tehát új terven elsőre gyengébb eredményre számíts. [A teljes mérés, a hibákkal együtt](/hu/tudastar/tervolvaso-pontossag-csaladi-haz)." },
    { t: "tip", text: "Bármelyik programot nézed, ezt kérdezd meg elsőként: látom-e minden szám mellett, honnan jött?" },

    { t: "h2", text: "Mikor válaszd a GoDataFusiont?" },
    { t: "p", text: "Ha nem programot akarsz, hanem egy kész táblázatot. A leírásuk szerint a PDF tervrajzból ajtó- és ablakkonszignációt, helyiségkönyvet, rétegrendet és padlóburkolat-kimutatást készítenek Excelben, emberi ellenőrzéssel." },
    { t: "p", text: "Területfelmérést és 360 fokos helyszíni dokumentációt is vállalnak, úgyhogy meglévő épületnél vagy terepnél is szóba jöhetnek." },

    { t: "h2", text: "Mikor válaszd a Kreót, a Togal.AI-t vagy az Exayardot?" },
    { t: "p", text: "Ha te akarsz mérni a képernyőn, és egy kész programot keresel, amibe ma belépsz. Ezek nemzetközi eszközök, sok felhasználóra és sok szakmára." },
    { t: "ul", items: [
      "Kreo: a 100 dolláros Essential csomagban nincs AI, az a 175 dolláros Prótól jár. 7 napig ingyen kipróbálható.",
      "Togal.AI: korlátlan automatikus mérés egy csomagban, 299 dollárért felhasználónként.",
      "Exayard: magyar nyelvű oldal és 7 napos ingyenes próba. Az oldalukon látható minta lábban és négyzetlábban mér, ezért próbáld ki előbb egy saját, méteres terven.",
    ] },
    { t: "p", text: "Amire külön figyelj: a magyar tételszövegeket, a TERC-tételszámot és a hazai mérési szabályokat. A fenti oldalakon ezekről nem találtam leírást, ezért ezt vásárlás előtt kérdezd meg." },

    { t: "h2", text: "Melyik AI ellenőrzi a kiírást, mielőtt árat adsz?" },
    { t: "p", text: "Ez más feladat, mint a mérés. Itt nem az a kérdés, hány négyzetméter a fal, hanem az, hogy a kiírás, a tételjegyzék és a terv ugyanazt mondja-e." },
    { t: "p", text: "Erre való az Ajánlat-előkészítő. Egy valódi, 60 tételes közbeszerzési kiírásban 11 hibát és 9 hiányzó adatot talált 110 másodperc alatt. A végén kérdéslevél is készül, minden kérdésnél a forrással." },
    { t: "p", text: "Rövidebb kiírást a ChatGPT-vel vagy a Claude-dal is átnézhetsz. Ehhez itt van [10 másolható prompt](/hu/tudastar/chatgpt-promptok-kivitelezoknek), és az is, [mit ne tölts fel](/hu/tudastar/ai-adatvedelem-feltoltes)." },

    { t: "h2", text: "És a TERC?" },
    { t: "p", text: "A TERC V.I.P. költségvetés-készítő program: normákból és egységárakból áraz. A mennyiséget te viszed bele. A 2026-os árlista szerint a SILVER365 éves díja 175 000 Ft + ÁFA, a GOLD365-é 239 900 Ft + ÁFA." },
    { t: "p", text: "Az AI-programok ezért nem a TERC helyére lépnek, hanem elé. [TERC vagy AI, részletesen](/hu/tudastar/terc-vagy-ai-koltsegvetes)." },

    { t: "h2", text: "Melyiket válaszd? Gyors döntés" },
    { t: "table", head: ["Ha ez a helyzeted", "Ezzel kezdd"], rows: [
      ["Tervezői költségvetésből adsz fix árat, és nem bízol a mennyiségekben", "Tervolvasó"],
      ["Hosszú kiírást kapsz sok melléklettel, és félsz, hogy kimarad valami", "Ajánlat-előkészítő"],
      ["Egyszer kell egy nyílászáró- vagy helyiséglista a tervből", "GoDataFusion"],
      ["Naponta mérsz, angolul is boldogulsz, saját programot akarsz", "Kreo vagy Togal.AI"],
      ["Csak a leveleket és a szövegeket gyorsítanád", "ChatGPT, Claude vagy Gemini"],
      ["Mennyiséged már van, az árazás hiányzik", "TERC"],
    ] },

    { t: "checklist", id: "ai-program-valasztas", title: "Mielőtt bármelyikre előfizetsz", items: [
      "Kipróbáltam egy saját, már elkészült munkámon, aminek tudom a jó eredményét.",
      "Minden szám mellett látom, melyik tervlapról jött.",
      "Jelzi, ha valamit nem tud kiszámolni, és nem talál ki számot.",
      "Méterben mér, és kezeli a magyar tételszövegeket.",
      "Excelben ki tudom venni az eredményt.",
      "Tudom, hova kerülnek a feltöltött tervek, és mikor törlik őket.",
      "Tudom, hogy havonta vagy egy évre előre kell fizetni.",
    ] },
    { t: "note", title: "Próbáld ki egy régi munkádon", text: "Küldj egy olyan tervcsomagot vagy kiírást, amit már beáraztál. Így azonnal látod, mit talált meg a program, és mit nem. A próba ingyenes, az anyagot utána törlöm. [Így működik a Tervolvasó](/hu/tervolvaso), [így az Ajánlat-előkészítő](/hu/kiiras-ellenorzes), és [itt kérhetsz próbát](/hu/ingyenes-proba)." },
  ],
  faq: [
    { q: "Van magyar AI-program, ami tervrajzból mennyiséget számol?", a: "Igen. A Landscale Tervolvasója magyar tervekből méri ki a mennyiségeket, és soronként összeveti a tervezői költségvetéssel. A GoDataFusion ugyanerre szolgáltatást kínál: PDF tervrajzból készít Excel-kimutatást, emberi ellenőrzéssel." },
    { q: "Mennyibe kerül egy AI mennyiségszámító program?", a: "A Kreo AI-t is tartalmazó Pro csomagja 175 dollár, a Togal.AI Growth csomagja 299 dollár havonta felhasználónként, éves fizetéssel (2026. decemberi árak). A Landscale Tervolvasójánál a próba ingyenes, az ár a munkák méretétől és számától függ." },
    { q: "Tud a ChatGPT mennyiséget számolni tervrajzból?", a: "Megbízhatóan nem. Egy alaprajzról kiolvashat feliratokat, de a méretarányos mérésben könnyen téved. Szövegre, kiírás átolvasására és levélírásra jó, a mennyiséget ellenőrizd vagy mérd ki magad." },
    { q: "Melyik AI-program dolgozik együtt a TERC-cel?", a: "A Landscale Tervolvasója TERC-tételszámot ír a tételekhez, és TERC-importhoz előkészített Excelt is tud adni. Az árazás a TERC-ben, nálad történik. Az eszköz független a TERC Kft.-től." },
  ],
};
