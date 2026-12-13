import type { Article } from "@/content/tudastar";

export const arajanlatTartalma: Article = {
  slug: "kivitelezoi-arajanlat-tartalma",
  title: "Mit tartalmazzon egy kivitelezői árajánlat? Felépítés és ellenőrzőlista",
  metaTitle: "Kivitelezői árajánlat: mit tartalmazzon? Ellenőrzőlista",
  description: "Mi legyen egy kivitelezői árajánlatban, hogy később ne legyen vita belőle? A felépítés pontról pontra, és egy ellenőrzőlista küldés előttre.",
  excerpt: "Mit vállalsz, mit nem, meddig érvényes, mikor fizetnek. A kivitelezői árajánlat felépítése, és egy ellenőrzőlista küldés előttre.",
  keywords: ["árajánlat minta kivitelező", "kivitelezői árajánlat tartalma", "építőipari árajánlat", "árajánlat felépítése", "mit tartalmazzon az árajánlat"],
  published: "2026-12-06",
  updated: "2026-12-09",
  readMinutes: 5,
  tldr: [
    "Egy jó ajánlat nem csak árat mond, hanem azt is, mire vonatkozik, és mire nem.",
    "A legtöbb vita abból lesz, ami kimaradt: mi nem része az árnak, meddig érvényes, mikor fizetnek.",
    "Ha valami nem egyértelmű, írd le a feltételezésedet. Így később látszik, mire adtál árat.",
    "Lent a felépítés pontról pontra, és egy ellenőrzőlista küldés előttre.",
  ],
  body: [
    { t: "p", text: "Az árajánlat az első írásos nyoma annak, mire vállalkoztál." },
    { t: "p", text: "Ha később vita van egy tételről vagy egy pótmunkáról, sokszor ehhez nyúlnak vissza. Ezért nem mindegy, mi van benne." },

    { t: "h2", text: "A felépítés pontról pontra" },
    { t: "steps", items: [
      { title: "Fejléc", text: "A céged adatai, az ügyfél neve, a munka helyszíne, az ajánlat száma és dátuma." },
      { title: "A munka tárgya", text: "Egy-két mondat: mit, hol, milyen terjedelemben. Hivatkozz a tervre vagy a felmérésre, amire az ajánlat épül." },
      { title: "Tételes ár", text: "Tételek, mennyiség, mértékegység, egységár. Ha lehet, az anyag és a díj külön." },
      { title: "Ami NEM része az árnak", text: "Bontás, sitt elszállítás, állványzat, engedélyek, takarítás, ami nálad nincs benne. Ez a legfontosabb rész a későbbi viták ellen." },
      { title: "Feltételezések", text: "Amit nem tudtál ellenőrizni, de az árat befolyásolja. Például: „a meglévő aljzat terhelhető, kiegyenlítés nem szükséges”." },
      { title: "Határidő és ütemezés", text: "Mikor tudsz kezdeni, mennyi ideig tart, és mitől függ (munkaterület átadása, anyag beérkezése)." },
      { title: "Fizetési feltételek", text: "Előleg, részszámlák, végszámla, fizetési határidő." },
      { title: "Érvényesség", text: "Meddig érvényes az ár. Anyagárak változásánál ez sokat számít." },
      { title: "Jótállás", text: "Mire, mennyi ideig, és mi nem tartozik bele." },
    ] },
    { t: "tip", text: "Ami nincs leírva, arról később mindkét fél azt gondolja, ami neki kedvezőbb." },

    { t: "h2", text: "A három leggyakoribb kimaradás" },
    { t: "table", head: ["Kimaradt", "Mi lesz belőle", "Mit írj bele"], rows: [
      ["Ami nem része az árnak", "Az ügyfél úgy érti, a sittszállítás is benne volt", "Külön lista: „Az ár nem tartalmazza: …”"],
      ["Érvényességi idő", "Fél év múlva a régi áron kérik", "„Az ajánlat 30 napig érvényes.” (a saját számoddal)"],
      ["Feltételezések", "Kiderül, hogy az aljzat rossz, és vita lesz, ki fizeti", "„Az ár feltételezi, hogy …”, és mi történik, ha nem így van"],
    ] },

    { t: "h2", text: "Sablon, amit átírhatsz" },
    { t: "p", text: "A szögletes zárójeles részeket írd át a sajátodra, a többit nyugodtan hagyd így. A tételes részt a saját táblázatodból vagy Excelből illeszd be." },
    { t: "template", title: "Árajánlat", text: `ÁRAJÁNLAT
Ajánlat száma: [2026/041]    Kelt: [2026. december 9.]

Ajánlattevő: [Cégnév], [cím], adószám: [...], tel.: [...], e-mail: [...]
Megrendelő: [Név], [cím]
A munka helyszíne: [cím]

1. A munka tárgya
[Fürdőszoba teljes felújítása, kb. 6 m²], a [2026. november 28-i helyszíni felmérés / X. számú terv] alapján.

2. Tételes ár
[tétel | mennyiség | mértékegység | anyag egységár | díj egységár | összesen]
Nettó összesen: [...] Ft    ÁFA ([27%]): [...] Ft    Bruttó összesen: [...] Ft

3. Az ár nem tartalmazza
- [a szaniterek és csempék beszerzését, ha a megrendelő biztosítja]
- [a sitt elszállítását konténerrel]
- [a rejtett hibák (pl. vezetékek, aljzat) javítását]
- [engedélyek, tervek költségét]

4. Az ár feltételezi
- [a meglévő aljzat terhelhető, kiegyenlítés legfeljebb 1 cm]
- [a munkaterület a megbeszélt napon szabadon átvehető]
Ha ezek bármelyike nem teljesül, az érintett munkára külön ajánlatot adunk, és csak írásos jóváhagyás után kezdjük el.

5. Határidő
Kezdés: [a megrendeléstől számított 2 héten belül]. Időtartam: [8 munkanap]. A határidő a munkaterület átadásától és az anyagok beérkezésétől számít.

6. Fizetés
[30% előleg a megrendeléskor, a fennmaradó rész a műszaki átadás után 8 napon belül, átutalással.]

7. Érvényesség
Az ajánlat [30 napig] érvényes. Utána az anyagárakat felülvizsgáljuk.

8. Jótállás
[A jogszabály szerinti jótállás az elvégzett munkára.] Nem vonatkozik a nem általunk beszerzett anyagok hibájára és a nem rendeltetésszerű használatra.

Elfogadás: az ajánlatot írásban (e-mailben) kérjük visszaigazolni.
[Név], [cégnév]` },
    { t: "p", text: "A jótállás, az ÁFA és a fizetés pontos szabályai a te helyzetedtől függnek (például [fordított ÁFA](/hu/tudastar/forditott-afa-epitoipar), lakossági vagy céges megrendelő). Ezeket a könyvelőddel érdemes egyszer beállítani, utána a sablon mindig jó." },

    { t: "h2", text: "Küldés előtt" },
    { t: "checklist", id: "arajanlat-kuldes", title: "Árajánlat, küldés előtt", items: [
      "Benne van az ügyfél neve, a helyszín, az ajánlat száma és dátuma.",
      "A munka tárgya hivatkozik a tervre vagy a felmérésre.",
      "Minden tételnek van mennyisége, mértékegysége és egységára.",
      "Külön listában szerepel, mi NEM része az árnak.",
      "Leírtam a feltételezéseimet.",
      "Benne van a kezdés, az időtartam, és hogy mitől függ.",
      "Benne vannak a fizetési feltételek.",
      "Benne van, meddig érvényes az ajánlat.",
      "Benne van a jótállás.",
      "Átszámoltam a végösszeget, és stimmel a nettó, az ÁFA és a bruttó.",
    ] },

    { t: "p", text: "Elküldted, és napok óta csend van? [Így kövesd utána az ajánlatot](/hu/tudastar/ajanlat-utankovetese), három másolható levéllel." },

    { t: "h2", text: "Ha kiírásra adsz ajánlatot" },
    { t: "p", text: "Ha a megrendelő adott kiírást vagy árazatlan költségvetést, a formát általában ő határozza meg. Ilyenkor a fenti pontok nagy része a szerződésben van." },
    { t: "p", text: "A te dolgod az, hogy árazás előtt megtaláld benne a hibákat. Erről itt: [Kiírás ellenőrzése ajánlatadás előtt](/hu/tudastar/kiiras-ellenorzese-ajanlatadas-elott) és [Árazatlan költségvetés beárazása](/hu/tudastar/arazatlan-koltsegvetes-arazasa)." },
    { t: "note", title: "Nem jogi tanács", text: "Ez gyakorlati útmutató. Nagyobb munkánál vagy szokatlan feltételeknél érdemes a szerződést jogásszal is átnézetni." },
    { t: "note", title: "Kevesebb idő az ajánlatokra", text: "Ha a kiírások átnézése és az ajánlat előkészítése viszi el a napjaidat, az Ajánlat-előkészítő ezt az első kört elvégzi: hibák, hiányok, kérdéslevél, első árvázlat a saját áraidból. [Így működik](/hu/kiiras-ellenorzes), vagy [próbáld ki ingyen](/hu/ingyenes-proba)." },
  ],
  faq: [
    { q: "Mit kell tartalmaznia egy árajánlatnak?", a: "A felek adatait, a munka tárgyát, a tételes árat, azt, ami nem része az árnak, a feltételezéseket, a határidőt, a fizetési feltételeket, az érvényességi időt és a jótállást." },
    { q: "Meddig érvényes egy árajánlat?", a: "Ameddig beleírod. Érdemes mindig megadni, mert anyagár-változásnál a régi ajánlatra hivatkozva a régi árat kérhetik." },
    { q: "Kell-e tételesen árazni?", a: "Nem kötelező, de ajánlott. A tételes ár mutatja meg, mire adtál árat, és pótmunkánál könnyebb belőle egységárat számolni." },
  ],
};
