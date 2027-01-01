import type { Article } from "@/content/tudastar";

/**
 * Source: 191/2009. (IX. 15.) Korm. rendelet 21/B–21/G. §, 37. § (1) c), 46. § (5), text in force from 2026-12-29 (net.jogtar.hu),
 * read on 2027-01-01. Practice: BKIK FAQ (bkik.hu/uploads/documents/gyik-kkfb-1737466229.pdf, Jan 2025), MKIK page on prohibition decisions.
 * General information, not legal advice. Re-check the decree before changing any figure.
 */
export const kivitelezoiBiztositas: Article = {
  slug: "kivitelezoi-felelossegbiztositas",
  title: "Kötelező kivitelezői felelősségbiztosítás: kinek kell, mekkora, és mit ellenőriz a kamara?",
  metaTitle: "Kivitelezői felelősségbiztosítás 2027: kinek kell?",
  description: "Kinek kötelező, mekkora fedezet kell az árbevételedhez, mit tölts fel a kamarához 8 napon belül, és mi történik, ha nincs. Táblázat és ellenőrzőlista.",
  excerpt: "Alvállalkozónak is kell, a fedezet az előző évedtől függ, és a kamara évente ellenőrzi. Ha nincs, eltilthatnak a munkától.",
  keywords: ["kivitelezői felelősségbiztosítás", "kötelező kivitelezői felelősségbiztosítás", "KKFB", "kivitelezői felelősségbiztosítás alvállalkozó", "kivitelezői biztosítás összege", "MKIK kivitelezői nyilvántartás biztosítás", "191/2009 felelősségbiztosítás"],
  published: "2027-01-01",
  updated: "2027-01-01",
  readMinutes: 7,
  tldr: [
    "2025. január 15. óta minden vállalkozó kivitelezőnek kell, az alvállalkozónak is. A fővállalkozó biztosítása csak akkor jó, ha te is név szerint biztosított vagy benne.",
    "A legkisebb fedezet káreseményenként 20, évente 40 millió forint. Ez az előző évi nettó jövedelemmel nő.",
    "A kötvény másolatát 8 napon belül fel kell töltened a kamarai kivitelezői nyilvántartásba. Megkötni kevés.",
    "Ha nincs, a kamara megtiltja a kivitelezést, legfeljebb hat hónapra, utána töröl a nyilvántartásból.",
    "Évfordulókor nézd meg, nem léptél-e feljebb: a szerződés módosítását neked kell kezdeményezned.",
  ],
  body: [
    { t: "p", text: "A legtöbb kivitelező megkötötte 2025 elején, és azóta nem nézett rá. Év elején viszont két dolog is elcsúszhat: nagyobb fedezet kell, mint amire szerződtél, vagy egyszerűen nincs feltöltve a friss papír." },
    { t: "p", text: "Itt az, amit a rendelet előír, emberi nyelven. Nem jogi tanácsadás: a saját szerződésedet a biztosítóddal vagy az alkuszoddal nézd át." },

    { t: "h2", text: "Kinek kötelező?" },
    { t: "p", text: "Mindenkinek, aki vállalkozóként építőipari kivitelezést végez. Nem számít, hogy fővállalkozó vagy, alvállalkozó vagy egyéni vállalkozó." },
    { t: "table", head: ["Helyzet", "Kell?"], rows: [
      ["Alvállalkozóként dolgozom, a fővállalkozónak van biztosítása", "Igen, kivéve ha az ő szerződésében te is név szerint biztosított vagy, és a papírokat te is feltöltöd"],
      ["Egyéni vállalkozó vagyok, kevés munkával", "Igen, nincs alsó határ"],
      ["Szünetel az egyéni vállalkozásom", "A szünetelés alatt nem, az újraindításkor igen"],
      ["Be vagyok jegyezve kivitelezőként, de nem végzek ilyen munkát", "Nyilatkozz erről a kamarának, és kérd a regisztrációd felfüggesztését vagy törlését"],
      ["Egy projektre kötök, nem egész évre", "Lehet, de minden projekt kötvényét külön fel kell tölteni"],
    ], caption: "A 191/2009. Korm. rendelet 21/B. §-a és a budapesti kamara (BKIK) tájékoztatója alapján." },

    { t: "h2", text: "Mekkora fedezet kell?" },
    { t: "p", text: "Az előző naptári év nettó jövedelme dönti el. A kamarák közös álláspontja szerint ez cégnél a nettó árbevétel, egyéni vállalkozónál a bevétel." },
    { t: "table", head: ["Előző évi nettó jövedelem", "Káreseményenként legalább", "Évente legalább"], rows: [
      ["100 millió Ft-ig", "20 millió Ft", "40 millió Ft"],
      ["100–500 millió Ft", "50 millió Ft", "100 millió Ft"],
      ["500 millió – 2 milliárd Ft", "100 millió Ft", "200 millió Ft"],
      ["2–10 milliárd Ft", "150 millió Ft", "300 millió Ft"],
      ["10 milliárd Ft felett", "200 millió Ft", "400 millió Ft"],
    ], caption: "191/2009. Korm. rendelet 21/D. §, a 2026. december 29-től hatályos szöveg szerint. Újonnan induló vállalkozásnál a legalsó sor érvényes." },
    { t: "tip", text: "Ha tavaly átlépted a 100 milliót, a 20/40 milliós szerződésed a következő évfordulótól kevés. Ezt nem a biztosító figyeli helyetted: neked kell kérned a módosítást." },

    { t: "h2", text: "Mire fizet, és mire nem?" },
    { t: "p", text: "A rendelet szerint arra a kárra szól, amit a kivitelezés közben a szakmai szabályok vagy a szerződés megszegésével okozol: személyi sérülésre, dologi kárra és sérelemdíjra. Ki kell terjednie az alkalmazottaidra és az igénybe vett alvállalkozókra is." },
    { t: "p", text: "Ez a minimum. Az önrész, a kizárások és az, hogy a saját hibás munkád újracsinálását fizeti-e, a te szerződésedben van. Ezt a három dolgot keresd meg benne." },
    { t: "note", title: "Családi háznál lehet még egy", text: "Az egyszerű bejelentéshez kötött lakóépületeknek külön biztosítási szabálya van (155/2016. Korm. rendelet 6/A. §). Azt is fenn kell tartani arra a munkára, amit az általános kivitelezői biztosításod nem fedez. Kérdezd meg a biztosítódat írásban, hogy a családi házas munkáid melyikbe tartoznak. Az ilyen tervekről itt írtam: [egyszerű bejelentés](/hu/tudastar/egyszeru-bejelentes-terv-arazasa)." },

    { t: "h2", text: "Mit ellenőriz a kamara?" },
    { t: "steps", items: [
      { title: "Van-e egyáltalán", text: "Évente legalább egyszer mindenkit ellenőriznek. A hiányt azonnal beírják a nyilvános nyilvántartásba, tehát a megrendelőd is láthatja." },
      { title: "Feltöltötted-e", text: "A megkötéstől számított 8 napon belül tájékoztatnod kell a kamarát, a kötvény másolatával. A feltöltés az online kivitelezői nyilvántartásban történik, e-mailben küldve nem elég." },
      { title: "Elég-e a fedezet", text: "Az árbevétel-nyilatkozatod vagy a biztosítási ajánlatod számát vetik össze a kötvényen lévő összeggel. Ezért kell azt is feltölteni." },
      { title: "Te vagy-e a biztosított", text: "Ha más kötötte rád, a neved biztosítottként szerepeljen benne." },
    ] },
    { t: "p", text: "Ha a szerződésed megszűnik, a biztosító 15 napon belül jelzi a kamarának. Arra tehát ne számíts, hogy egy elmaradt díj nem derül ki." },

    { t: "h2", text: "Mi történik, ha nincs biztosításod?" },
    { t: "p", text: "A kamara megtiltja, hogy kivitelezést végezz, amíg meg nem kötöd, de legfeljebb hat hónapra. Ha addig sem lesz, törlik a nyilvántartási számodat, és új regisztrációval kell kezdened." },
    { t: "p", text: "Ha már megkaptad az eltiltó határozatot, kösd meg, és töltsd fel. A kamara tájékoztatója szerint a feltöltés után visszaaktiválják a regisztrációdat, és erről üzenetet küldenek." },
    { t: "tip", text: "Ha te vagy a fővállalkozó, az alvállalkozód eltiltása a te határidőd baja. Kérd el a kötvényét szerződéskötés előtt." },

    { t: "h2", text: "Januári ellenőrzés, tíz perc" },
    { t: "checklist", id: "kkfb-2027", title: "Felelősségbiztosítás, év eleji átnézés", items: [
      "Tudom az évforduló napját, és be van írva a naptáramba.",
      "Megnéztem a 2026-os árbevételemet: ugyanabban a sávban maradtam.",
      "Ha feljebb léptem, írásban kértem a módosítást az évfordulóra.",
      "A friss kötvény és az árbevétel-nyilatkozat fent van a kamarai nyilvántartásban.",
      "Megnéztem a saját adatlapomat a nyilvános keresőben, nem jelez hiányt.",
      "Elkértem az alvállalkozóim kötvényét, és rajta vannak név szerint.",
      "Megkérdeztem a biztosítót, kell-e külön fedezet az egyszerű bejelentéses házaimhoz.",
      "A díj benne van a rezsióradíjamban.",
    ] },
    { t: "p", text: "Az utolsó pont gyakran marad ki. A biztosítás díja rezsi, tehát minden munkádnak fizetnie kell belőle egy darabot. Itt ki tudod számolni: [rezsióradíj-kalkulátor](/hu/tudastar/rezsioradij-kiszamitasa). A többi év eleji teendő az [évkezdő listában](/hu/tudastar/evkezdo-ellenorzolista-kivitelezoknek) van." },

    { t: "h2", text: "Használd az ajánlatodban is" },
    { t: "p", text: "Ha rendben van, írd bele az ajánlatodba egy sorban: „Kivitelezői felelősségbiztosításunk érvényes, a kötvény másolatát kérésre küldjük.” Az ügyfél a legtöbb ajánlatban ezt nem találja, pedig pont az ilyesmi miatt aggódik. További hasonló sorok: [mit tartalmazzon egy árajánlat](/hu/tudastar/kivitelezoi-arajanlat-tartalma)." },

    { t: "note", title: "Papírmunka helyett inkább ajánlat", text: "Ebben a biztosítód segít. Én abban tudok, ami utána jön: készítettem egy programot, ami a tervből vagy a kiírásból kigyűjti a mennyiségeket, és Excelben adja oda, hogy neked csak ellenőrizni és árazni kelljen. [Így működik](/hu/kiiras-ellenorzes), vagy [próbáld ki ingyen a saját anyagodon](/hu/ingyenes-proba)." },
    { t: "p", text: "Források: [191/2009. (IX. 15.) Korm. rendelet](https://net.jogtar.hu/jogszabaly?docid=a0900191.kor) és a [BKIK kérdések és válaszok](https://bkik.hu/uploads/documents/gyik-kkfb-1737466229.pdf) gyűjteménye. Ellenőrizve: 2027. január 1." },
  ],
  faq: [
    { q: "Kell felelősségbiztosítás az alvállalkozónak is?", a: "Igen. Minden vállalkozó kivitelezőnek kell, az alvállalkozónak is. A fővállalkozó szerződése csak akkor elég, ha abban az alvállalkozó név szerint biztosított, és a dokumentumokat ő is feltölti a kamarai nyilvántartásba." },
    { q: "Mekkora a kötelező kivitelezői felelősségbiztosítás legkisebb összege?", a: "Ha az előző évi nettó jövedelem legfeljebb 100 millió forint, káreseményenként legalább 20 millió, évente legalább 40 millió forint. Efölött sávosan nő, a legmagasabb sáv 200, illetve 400 millió forint." },
    { q: "Mennyi időn belül kell feltölteni a kötvényt?", a: "A szerződés megkötésétől számított 8 napon belül kell tájékoztatni a Magyar Kereskedelmi és Iparkamarát, a kötvény másolatával együtt." },
    { q: "Mi a büntetés, ha nincs kivitelezői felelősségbiztosításom?", a: "A kamara megtiltja a kivitelezési tevékenységet a szerződés megkötéséig, legfeljebb hat hónapra. Ha addig sem kötöd meg, törlik a vállalkozást a kivitelezői nyilvántartásból." },
  ],
};
