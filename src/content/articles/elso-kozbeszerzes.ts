import type { Article } from "@/content/tudastar";

/**
 * The Kbt. was amended several times in 2026, so this article deliberately gives no day counts or
 * value thresholds: it tells the reader where the deadline is (the felhívás / közbeszerzési
 * dokumentumok) instead. Facts used: only EKR-registered operators can be invited or used as
 * subcontractor/capacity provider; EKR forms count as original declarations; hiánypótlás cannot
 * add a missing commitment (Közbeszerzési Hatóság hiánypótlási útmutató, 2024). Recheck before
 * adding any number.
 */
export const elsoKozbeszerzes: Article = {
  slug: "elso-epitesi-kozbeszerzes-lepesrol-lepesre",
  title: "Az első építési közbeszerzésed lépésről lépésre: mit nézz meg, mielőtt belevágsz",
  metaTitle: "Első közbeszerzés kivitelezőknek: lépésről lépésre",
  description: "Hogyan adj be ajánlatot az első építési közbeszerzésre? EKR, alkalmasság, kiegészítő tájékoztatás, árazás, hiánypótlás, és amin a legtöbb ajánlat elcsúszik.",
  excerpt: "EKR-regisztrációtól az eredményhirdetésig: mit kell megnézni az első napon, mit lehet hiánypótolni és mit nem, és miért ne az utolsó órában add be.",
  keywords: ["közbeszerzés kezdőknek", "első közbeszerzés", "építési közbeszerzés", "EKR ajánlat beadás", "közbeszerzési ajánlat kivitelező", "hiánypótlás közbeszerzés", "kiegészítő tájékoztatás"],
  published: "2026-12-09",
  updated: "2026-12-09",
  readMinutes: 11,
  tldr: [
    "Az első napon döntsd el, hogy indulsz-e: alkalmas vagy-e, belefér-e a határidő, és vállalható-e a szerződés. Ez fél óra, és heteket spórol.",
    "Minden határidőt a felhívás és a közbeszerzési dokumentumok adnak meg. Az első napon írd be őket a naptárba, a kérdésekét is.",
    "Hiánypótlással sok minden javítható, de az ár és a vállalás nem. Ami nincs benne az ajánlatban, azt utólag nem lehet beletenni.",
    "Lent egy döntési lista, a teljes folyamat lépésenként, a leggyakoribb kiesési okok, és egy lista beadás előttre.",
  ],
  body: [
    { t: "p", text: "Sok kivitelező azért nem indul közbeszerzésen, mert túl bonyolultnak tűnik: rendszer, nyilatkozatok, határidők, és a félelem, hogy egy apró formai hiba miatt kiesik." },
    { t: "p", text: "A formai rész valóban szigorú, de megtanulható, és az első kettő-három eljárás után rutin. Ami igazán eldönti, hogy nyersz-e, és hogy megéri-e nyerni, az ugyanaz, mint bármelyik munkánál: a kiírás, a mennyiségek és a szerződés." },

    { t: "h2", text: "Hol találod a kiírásokat?" },
    { t: "p", text: "A közbeszerzések az Elektronikus Közbeszerzési Rendszerben (EKR) futnak. A nagyobb eljárások hirdetményei nyilvánosak, ezeket az EKR-ben és a Közbeszerzési Értesítőben lehet keresni." },
    { t: "p", text: "Kisebb értékű építési munkáknál gyakori, hogy az ajánlatkérő nem hirdetményt tesz közzé, hanem közvetlenül hív fel néhány céget ajánlattételre. Ehhez az kell, hogy regisztrálva legyél az EKR-ben, mert csak regisztrált céget lehet felhívni." },
    { t: "tip", text: "Regisztrálj az EKR-ben akkor is, ha most még nem indulsz. Alvállalkozóként sem vehet igénybe a fővállalkozó olyan céget, amelyik nincs a rendszerben." },

    { t: "h2", text: "Az első nap: indulj vagy ne?" },
    { t: "p", text: "Mielőtt bármit árazni kezdesz, olvasd el a felhívást és a szerződéstervezetet, és válaszolj őszintén ezekre. Ha egy is nem, inkább hagyd ki ezt az eljárást, és keress egy jobbat." },
    { t: "checklist", id: "kozbeszerzes-indulas", title: "Indulsz ezen az eljáráson?", items: [
      "Megfelelek az alkalmassági feltételeknek: referencia, szakember (például felelős műszaki vezető a megfelelő jogosultsággal), árbevétel, ha kérik.",
      "Ha valamelyiknek nem felelek meg, van partnerem, akinek a kapacitására támaszkodhatok, vagy akivel közösen indulhatok.",
      "A teljesítési határidő reális a jelenlegi munkáim mellett.",
      "A kötbér mértéke és felső határa vállalható. [Kötbér-kalkulátor](/hu/tudastar/kotber-epitesi-szerzodesben)",
      "A fizetési feltételek (előleg, részszámlák, fizetési határidő) mellett finanszírozni tudom a munkát.",
      "A kért biztosítékokat (ha vannak) elő tudom teremteni.",
      "Van időm az ajánlatra az ajánlattételi határidőig, a kiírás átnézésével és a kérdésekkel együtt.",
    ] },
    { t: "p", text: "Az alkalmasság a leggyakoribb ok, amiért valaki nem indulhat. Ha most még nincs meg a referenciád, egy közbeszerzésen nyert fővállalkozó alvállalkozójaként is gyűjthetsz tapasztalatot." },

    { t: "h2", text: "Mi van a csomagban?" },
    { t: "table", head: ["Dokumentum", "Mire figyelj benne"], rows: [
      ["Felhívás", "Határidők, alkalmassági feltételek, értékelési szempontok (csak az ár, vagy más is számít)"],
      ["Közbeszerzési dokumentumok, útmutató", "Mit kell beadni, milyen formában, milyen nyilatkozatmintákkal"],
      ["Árazatlan költségvetés", "Ezt kell beárazni. Kötött formátum, a szövegét és a mennyiségét ne írd át."],
      ["Tervek, műszaki leírás", "Ebből derül ki, mi a valódi munka. Vesd össze a költségvetéssel."],
      ["Szerződéstervezet", "Kötbér, határidők, fizetés, jótállás, a dokumentumok elsőbbségi sorrendje"],
    ] },
    { t: "p", text: "Az első napon írj ki egy listát a határidőkről: az ajánlattételi határidő mellett a kiegészítő tájékoztatás kérésének határidejét is. Ez az utóbbi általában napokkal korábban lejár, és sokan csak akkor veszik észre, amikor már késő kérdezni." },

    { t: "h2", text: "A folyamat lépésről lépésre" },
    { t: "steps", items: [
      { title: "Regisztráció és a dokumentumok letöltése", text: "Az EKR-ben jelentkezz az eljárásra, és töltsd le a teljes csomagot. Nézd meg, hogy minden hivatkozott melléklet megvan-e." },
      { title: "Döntés az indulásról", text: "A fenti lista alapján. Ha indulsz, írd be a naptárba az összes határidőt." },
      { title: "A kiírás átnézése", text: "Tételről tételre: mértékegység, mennyiség a tervhez képest, hiányzó adat, ellentmondás a dokumentumok között. [Így csináld](/hu/tudastar/kiiras-ellenorzese-ajanlatadas-elott)" },
      { title: "Kiegészítő tájékoztatás kérése", text: "Amit nem tudsz egyértelműen beárazni, azt kérdezd meg, a felhívásban megadott módon és határidőn belül. A választ minden ajánlattevő megkapja. [Kérdéslevél-készítő](/hu/tudastar/kerdeslevel-ajanlatkeresre)" },
      { title: "Árazás", text: "Az árazatlan költségvetés minden tételét árazd be, a szövegén és a mennyiségén ne változtass. A válaszokat a kiegészítő tájékoztatásból vezesd át. [Árazatlan költségvetés beárazása](/hu/tudastar/arazatlan-koltsegvetes-arazasa)" },
      { title: "Nyilatkozatok és űrlapok", text: "Az EKR-ben kitöltött űrlapok a cég eredeti nyilatkozatának számítanak, ezért annak kell kitöltenie, aki a céget képviselheti, vagy akinek erre jogosultsága van." },
      { title: "Beadás", text: "Az EKR-ben, a határidő előtt. Ne az utolsó órában: ha a feltöltés, a jogosultság vagy egy fájl gondot okoz, legyen idő megoldani." },
      { title: "Bontás", text: "A határidő után az ajánlatkérő bontja az ajánlatokat. Ekkor a felolvasólap adatai (például az ajánlati ár) a többi ajánlattevő számára is láthatók." },
      { title: "Hiánypótlás és felvilágosítás", text: "Ha valami hiányzik vagy nem egyértelmű, az ajánlatkérő hiánypótlásra vagy felvilágosításra hívhat fel. Ennek határideje rövid, ezért ilyenkor figyeld az EKR-értesítéseket." },
      { title: "Eredmény", text: "Az ajánlatkérő értékel, és írásban közli az eredményt. Az ajánlatodhoz az ajánlati kötöttség idejéig kötve vagy: addig nem vonhatod vissza, és nem módosíthatod." },
    ] },

    { t: "h2", text: "Mit lehet hiánypótolni, és mit nem?" },
    { t: "p", text: "Ez az a pont, ahol a legtöbb kezdő félreérti a szabályt. A hiánypótlás arra való, hogy egy hiányzó vagy hibás igazolást, nyilatkozatot pótolj. Arra nem, hogy az ajánlatod tartalmát utólag megváltoztasd." },
    { t: "table", head: ["Általában pótolható", "Nem pótolható"], rows: [
      ["Egy hiányzó nyilatkozat, igazolás", "Az ajánlati ár módosítása"],
      ["Elírás egy formai adatban", "Egy vállalás, ami az ajánlatból kimaradt"],
      ["Hiányzó aláírás, meghatalmazás", "Olyan változtatás, amivel az ajánlat tartalma más lenne"],
    ], caption: "Egyszerűsítve. A Közbeszerzési Hatóság útmutatója szerint a hiánypótlás nem lehet eszköz az ajánlati kötöttség megsértésére, és a hiányzó vállalás nem pótolható. Konkrét esetben mindig a felhívás és a Kbt. az irányadó." },
    { t: "tip", text: "Az árban és a műszaki tartalomban nincs második esély. Ami ott hibás, az a beadáskor dől el, ezért az árazás előtti átnézés a legfontosabb lépés." },

    { t: "h2", text: "Amin a legtöbb ajánlat elcsúszik" },
    { t: "table", head: ["Hiba", "Mi lesz belőle", "Hogyan előzd meg"], rows: [
      ["Késés a beadással", "Az ajánlat nem vehető figyelembe", "Beadás legalább egy nappal a határidő előtt"],
      ["Üres vagy átírt tétel a költségvetésben", "Érvénytelenség kockázata", "Minden tétel beárazva, a szöveg és a mennyiség érintetlen"],
      ["Rossz mennyiségre árazott tétel", "Ha nyersz, a különbözetet te fizeted", "A tervek és a költségvetés összevetése, kérdés időben"],
      ["Elmaradt kérdés", "Bizonytalan tételt találgatva árazol", "A kérdések határidejét az első napon naptárba írod"],
      ["Túl alacsony ár", "Az ajánlatkérő indokolást kérhet az árra, és ha nem elfogadható, kizárhat", "Az árad legyen alátámasztható: egységárak, mennyiségek, rezsi"],
      ["Nem megfelelő referencia vagy szakember", "Nem vagy alkalmas", "Az alkalmassági feltételeket az első napon nézd meg"],
    ] },

    { t: "h2", text: "Beadás előtt" },
    { t: "checklist", id: "kozbeszerzes-beadas", title: "Az ajánlat, beadás előtt", items: [
      "Minden kért dokumentum és nyilatkozat megvan, a felhívás és az útmutató listája szerint végigpipálva.",
      "Az árazatlan költségvetés minden tétele be van árazva, a szövege és a mennyisége változatlan.",
      "A kiegészítő tájékoztatásban kapott válaszokat átvezettem az árazásba.",
      "A felolvasólapon szereplő ár egyezik a költségvetés végösszegével.",
      "Az EKR-űrlapokat az töltötte ki, akinek erre jogosultsága van.",
      "A referenciák és a szakemberek adatai megfelelnek az alkalmassági feltételeknek.",
      "Ha alvállalkozót vagy más cég kapacitását veszem igénybe, ők is regisztráltak az EKR-ben, és megvannak a nyilatkozataik.",
      "Legalább egy nappal a határidő előtt adom be.",
    ] },

    { t: "h2", text: "Mennyi munka ez valójában?" },
    { t: "p", text: "Az első eljárásnál a formai rész viszi el a legtöbb időt: a rendszer megismerése, a nyilatkozatok, az útmutató végigolvasása. A másodiknál ez már töredéke lesz." },
    { t: "p", text: "Ami nem lesz kevesebb, az a kiírás átnézése és az árazás. Ott dől el, hogy nyersz-e, és hogy a nyert munkán marad-e haszon. Egy 60 tételes kiírásban, tervekkel és szerződéssel együtt, több száz bekezdést kell végigolvasni, és közben fejben tartani, mit mondott a másik dokumentum." },

    { t: "note", title: "Nem jogi tanács", text: "A közbeszerzési szabályok gyakran változnak, a Kbt.-t 2026-ban is többször módosították. A pontos határidőket és feltételeket mindig az adott eljárás felhívásából és dokumentumaiból, a Kbt. hatályos szövegéből (njt.jog.gov.hu) és a Közbeszerzési Hatóság útmutatóiból (kozbeszerzes.hu) nézd meg. Az első eljárásoknál érdemes közbeszerzési tanácsadót is bevonni." },
    { t: "note", title: "A kiírás átnézése, percek alatt", text: "Az Ajánlat-előkészítő beolvassa a teljes közbeszerzési csomagot, összeveti a költségvetést a tervekkel és a műszaki leírással, kigyűjti a hibákat és a hiányzó adatokat forrással, megírja a kérdéseket a kiegészítő tájékoztatáshoz, és a szerződésből kiszedi a kötbért, a határidőket és a fizetési feltételeket. Így az első napon tudod, érdemes-e indulni. [Így működik](/hu/kiiras-ellenorzes), vagy [próbáld ki ingyen egy kiíráson](/hu/ingyenes-proba)." },
  ],
  faq: [
    { q: "Hogyan lehet elindulni egy közbeszerzésen?", a: "Regisztrálj az Elektronikus Közbeszerzési Rendszerben (EKR), keress egy neked való eljárást, és nézd meg, megfelelsz-e az alkalmassági feltételeknek. Ha igen, a teljes ajánlatot az EKR-ben, a felhívásban megadott határidőig kell benyújtani." },
    { q: "Mit lehet hiánypótolni a közbeszerzési ajánlatban?", a: "Jellemzően a hiányzó vagy hibás igazolásokat, nyilatkozatokat. Az ajánlati árat és az ajánlatból kimaradt vállalást nem lehet hiánypótlással módosítani vagy pótolni. A pontos szabályt a Kbt. és a Közbeszerzési Hatóság útmutatója adja meg." },
    { q: "Meddig lehet kérdezni egy közbeszerzési kiírásra?", a: "A kiegészítő tájékoztatás kérésének határidejét a Kbt. és az adott eljárás dokumentumai határozzák meg, és ez általában jóval az ajánlattételi határidő előtt lejár. Az első napon nézd meg, és írd be a naptárba." },
    { q: "Indulhatok közbeszerzésen referencia nélkül?", a: "Ha a felhívás referenciát kér, anélkül nem vagy alkalmas, de támaszkodhatsz egy másik cég kapacitására, vagy indulhatsz közösen. Tapasztalatot alvállalkozóként is gyűjthetsz egy nyertes fővállalkozó mellett." },
  ],
};
