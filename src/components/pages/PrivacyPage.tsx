import type { Locale } from "@/lib/i18n";
import { BUSINESS, EMAIL, PHONE } from "@/content/ui";

/**
 * Privacy notice. Every line describes something the site or the tools really do.
 * If a provider, form or analytics setting changes, change it here too.
 * Do NOT add "we don't train AI on your files" unless the AI account settings are checked.
 */
type Section = { h: string; p?: string[]; list?: { t: string; d: string }[]; after?: string };

const UPDATED = "2026-12-24";

const content: Record<Locale, { h1a: string; h1b: string; sub: string; updated: string; sections: Section[] }> = {
  hu: {
    h1a: "Adatkezelési ",
    h1b: "tájékoztató",
    sub: "Milyen adatot kapok tőled, mire használom, kik látják, és hogyan kérheted a törlését.",
    updated: "Utolsó frissítés: 2026. december 24.",
    sections: [
      {
        h: "Ki kezeli az adataidat?",
        p: [
          `Az adatkezelő ${BUSINESS.name} (${BUSINESS.town.hu}, adószám: ${BUSINESS.taxId}, nyilvántartási szám: ${BUSINESS.regNo}), aki Landscale Agency néven dolgozik.`,
          `Adatvédelmi kérdésben írj ide: ${EMAIL}, vagy hívj: ${PHONE.hu.display}.`,
        ],
      },
      {
        h: "Ha írsz, hívsz vagy időpontot foglalsz",
        p: [
          "Azt kapom meg, amit megadsz: a neved, az e-mail-címed, a cégneved, és ha kitöltöd, a telefonszámod, a településed, az érdekelt szolgáltatás és az üzeneted.",
          "Arra használom, hogy válaszoljak, és ha kéred, ajánlatot adjak. A jogalap a szerződéskötést megelőző lépések megtétele a kérésedre (GDPR 6. cikk (1) b)), céges kapcsolattartónál a jogos érdekem, hogy válaszolni tudjak (GDPR 6. cikk (1) f)).",
          "Addig őrzöm, amíg a megkeresésed ügyében kapcsolatban vagyunk. Ha kéred, előbb törlöm.",
        ],
      },
      {
        h: "Ha tervet vagy kiírást küldesz próbára",
        p: [
          "A fájljaidat csak a próbához használom, más cégnek nem mutatom meg. Kérésre titoktartási nyilatkozatot írok alá, a próba után pedig törlöm a fájlokat.",
          "Az elemzést AI-szolgáltatók rendszere végzi: a Tervolvasó az Anthropic (Claude), az Ajánlat-előkészítő a Google (Gemini) szolgáltatását használja. Ehhez a fájl tartalma, vagy annak egy része, hozzájuk kerül. A saját feltételeik szerint egy ideig ők is megőrizhetik.",
          "Ha az anyagod ezt nem engedi meg, szólj, mielőtt elküldöd. Azt is megteheted, hogy előtte kitakarod a neveket és a címeket.",
        ],
      },
      {
        h: "Látogatottsági statisztika",
        p: [
          "Mérem, melyik oldalt nézik meg és mire kattintanak, hogy javítani tudjam az oldalt. Amit az űrlapokba írsz, azt a statisztika nem rögzíti, és képernyőfelvétel sem készül.",
          "Ehhez a statisztikához nem teszek sütit a gépedre. A jogalap a jogos érdekem, hogy lássam, mi működik az oldalon (GDPR 6. cikk (1) f)).",
          "A Tudástár ellenőrzőlistáinál a pipáidat a saját böngésződ jegyzi meg, azok nem jutnak el hozzám. A kapcsolat oldalon megjelenő Calendly naptár a saját sütijeit használhatja.",
        ],
      },
      {
        h: "Kik dolgoznak még az adatokkal?",
        list: [
          { t: "Vercel", d: "a weboldal tárhelye, látogatottsági és sebességmérés" },
          { t: "PostHog", d: "látogatottsági statisztika, uniós szerveren" },
          { t: "Web3Forms", d: "a kapcsolati űrlap üzeneteit továbbítja e-mailben, és egy ideig tárolja is" },
          { t: "Google", d: "e-mail, és az Ajánlat-előkészítő AI-elemzése" },
          { t: "Anthropic", d: "a Tervolvasó AI-elemzése" },
          { t: "Calendly", d: "időpontfoglalás" },
          { t: "Meta", d: "ha Messengeren írsz" },
        ],
        after:
          "Ezek közül több cég az Egyesült Államokban működik, ezért az adat az EU-n kívülre is kerülhet. Ilyenkor az adott szolgáltató adatvédelmi feltételei adják a garanciát (EU–USA adatvédelmi keret vagy általános szerződési feltételek). Az adataidat nem adom el.",
      },
      {
        h: "Mit kérhetsz?",
        p: [
          `Bármikor kérheted, hogy megmutassam, kijavítsam, töröljem vagy átadjam a rólad tárolt adatokat, kérheted a kezelésük korlátozását, és tiltakozhatsz is ellene. Írj a(z) ${EMAIL} címre, legkésőbb egy hónapon belül válaszolok.`,
          "Ha úgy látod, hogy rosszul kezelem az adataidat, panaszt tehetsz a Nemzeti Adatvédelmi és Információszabadság Hatóságnál (1055 Budapest, Falk Miksa utca 9-11., ugyfelszolgalat@naih.hu, naih.hu), vagy bírósághoz fordulhatsz.",
        ],
      },
    ],
  },
  en: {
    h1a: "Privacy ",
    h1b: "notice",
    sub: "What I receive from you, what I use it for, who else sees it, and how to have it deleted.",
    updated: "Last updated: 24 December 2026",
    sections: [
      {
        h: "Who handles your data?",
        p: [
          `The data controller is ${BUSINESS.name} (${BUSINESS.town.en}, tax no. ${BUSINESS.taxId}, sole-trader reg. no. ${BUSINESS.regNo}), trading as Landscale Agency.`,
          `For anything about privacy, email ${EMAIL} or call ${PHONE.en.display}.`,
        ],
      },
      {
        h: "When you write, call or book a time",
        p: [
          "I receive what you enter: your name, email and business name and, if you fill them in, your phone number, location, the service you're interested in and your message.",
          "I use it to reply and, if you ask, to prepare an offer. The legal basis is taking steps at your request before a contract (GDPR Art. 6(1)(b)) or, for a contact person at a company, my legitimate interest in answering (GDPR Art. 6(1)(f)).",
          "I keep it for as long as we're in touch about your enquiry. If you ask, I delete it sooner.",
        ],
      },
      {
        h: "When you send plans or a tender for a trial",
        p: [
          "I use your files only for the trial and don't show them to other companies. I sign an NDA if you ask, and delete the files after the trial.",
          "The analysis runs on AI providers' systems: Plan Reader uses Anthropic (Claude) and Tender Prep uses Google (Gemini). For that, the content of the file, or part of it, is sent to them. Under their own terms they may also keep it for a while.",
          "If your documents don't allow this, tell me before you send them. You can also black out names and addresses first.",
        ],
      },
      {
        h: "Visitor statistics",
        p: [
          "I measure which pages are viewed and what gets clicked, so I can improve the site. What you type into forms is not recorded by the statistics, and there are no screen recordings.",
          "These statistics don't put a cookie on your device. The legal basis is my legitimate interest in seeing what works on the site (GDPR Art. 6(1)(f)).",
          "The Calendly calendar shown on the contact page may use its own cookies.",
        ],
      },
      {
        h: "Who else works with the data?",
        list: [
          { t: "Vercel", d: "website hosting, visit and speed measurement" },
          { t: "PostHog", d: "visitor statistics, on EU servers" },
          { t: "Web3Forms", d: "forwards contact form messages by email, and stores them for a while" },
          { t: "Google", d: "email, and the AI analysis in Tender Prep" },
          { t: "Anthropic", d: "the AI analysis in Plan Reader" },
          { t: "Calendly", d: "booking a time" },
          { t: "Meta", d: "if you write on Messenger" },
        ],
        after:
          "Several of these companies operate in the United States, so data may leave the EU. In that case the provider's own data protection terms give the safeguard (the EU-US Data Privacy Framework or standard contractual clauses). I don't sell your data.",
      },
      {
        h: "What can you ask for?",
        p: [
          `You can ask me at any time to show, correct, delete or hand over the data I hold about you, ask me to restrict its use, or object to it. Email ${EMAIL} and I'll answer within one month at the latest.`,
          "If you think I handle your data wrongly, you can complain to the Hungarian data protection authority, NAIH (1055 Budapest, Falk Miksa utca 9-11., ugyfelszolgalat@naih.hu, naih.hu), or to the authority where you live, or go to court.",
        ],
      },
    ],
  },
};

export default function PrivacyPage({ lang }: { lang: Locale }) {
  const c = content[lang];
  return (
    <section className="pt-36 pb-24 bg-[#0A0A0A]">
      <div className="max-w-[820px] mx-auto px-6 sm:px-8">
        <h1 className="font-grotesk font-bold text-[clamp(36px,5vw,64px)] text-cream leading-[1.05] tracking-[-0.02em] mb-6">
          {c.h1a}
          <span className="text-gradient-gold">{c.h1b}</span>
        </h1>
        <p className="font-inter text-cream/70 text-lg leading-relaxed mb-3">{c.sub}</p>
        <p className="font-inter text-text-muted text-sm mb-14">
          <time dateTime={UPDATED}>{c.updated}</time>
        </p>
        <div className="space-y-12">
          {c.sections.map((s) => (
            <section key={s.h}>
              <h2 className="font-grotesk font-bold text-2xl text-cream mb-4 tracking-tight">{s.h}</h2>
              {s.p?.map((p) => (
                <p key={p} className="font-inter text-cream/70 text-base leading-relaxed mb-4 break-words">{p}</p>
              ))}
              {s.list && (
                <ul className="space-y-2.5 mb-5">
                  {s.list.map((i) => (
                    <li key={i.t} className="font-inter text-cream/70 text-base leading-relaxed">
                      <strong className="text-cream font-semibold">{i.t}</strong>: {i.d}
                    </li>
                  ))}
                </ul>
              )}
              {s.after && <p className="font-inter text-cream/70 text-base leading-relaxed">{s.after}</p>}
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
