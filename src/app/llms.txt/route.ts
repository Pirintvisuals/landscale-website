import { ARTICLES } from "@/content/tudastar";

/**
 * /llms.txt: a plain-text summary for AI assistants. Built from ARTICLES, so a new Tudástár
 * article shows up here by itself. Studies found no measurable effect on AI citations, so
 * keep it correct but don't spend time on it.
 */
export const dynamic = "force-static";

const BASE = "https://www.landscale.agency";

const intro = `# Landscale

> A Landscale magyar vállalkozás, amely AI-eszközöket készít kivitelezőknek és szakipari cégeknek. Fő eszközei: a Tervolvasó (mennyiségek a tervrajzból, soronként összevetve a tervezői költségvetéssel) és az Ajánlat-előkészítő (kiírás, tételjegyzék és tervek ellenőrzése árazás előtt).
>
> Landscale is a Hungarian company that builds AI tools for contractors, trades and garages: plan reading and quantity checks, tender review, AI quoting assistants, AI receptionists and websites. People keep making the decisions. Clients are in Hungary, Austria and the United Kingdom.

Alapító / Founder: Pirint Milán. Contact: milan@landscale.net | +36 70 250 1739. Website: ${BASE}/hu (Hungarian), ${BASE} (English)
Registered business: Pirint Frigyes E.V. (Hungarian sole trader), tax no. 91678270-1-35.

---

## Magyar oldalak

- [Tervolvasó](${BASE}/hu/tervolvaso): kiméri a mennyiségeket az építészeti, statikai és gépészeti tervekből, a TERC mérési szabályait alapul véve. Feltölthető: tervlapok (PDF, DWG, DXF, IFC), műszaki leírás (PDF) és opcionálisan a költségvetés (Excel), amellyel soronként összeveti. Minden szám mellett ott a tervlap és a számítás. Az eredmény Excel. Független a TERC Kft.-től.
- [Ajánlat-előkészítő](${BASE}/hu/kiiras-ellenorzes): összeveti a kiírást, a tételjegyzéket és a terveket, listázza a hibákat és a hiányzó adatokat, és kérdéslevelet ír. Egy valódi, 60 tételes kiírásban 11 hibát és 9 hiányzó adatot talált 110 másodperc alatt.
- [Ingyenes próba](${BASE}/hu/ingyenes-proba): a saját terveden vagy kiírásodon, teljes titoktartással.
- [AI recepciós](${BASE}/hu/services/ai-receptionist), [AI árajánló asszisztens](${BASE}/hu/services/ai-estimator), [Árajánlat-készítő szervizeknek](${BASE}/hu/services/mechanic-quoting)
- [Rólam](${BASE}/hu/about), [Referenciák](${BASE}/hu/case-studies), [Kapcsolat](${BASE}/hu/contact)

## Tudástár (cikkek kivitelezőknek, magyarul)

`;

const english = `

---

## Services

- [AI Quoting Assistant](https://www.landscale.agency/services/ai-estimator): A chat assistant on a business's website that asks the questions the owner would ask (job type, size, materials, location, timeline) and gives an itemised estimate on the spot, 24/7, built on the business's own prices. Contact details are collected after the estimate, so enquiries come from people who already know the price. Live on four client sites (NM Bau, Kazán Szerviz Kecskemét, Kecskemét Klíma, Aqua System).
- [Plan & Tender Review](https://www.landscale.agency/services/tender-review): Two tools for contractors and manufacturers who price from drawings and tender packages. Plan Reader (Tervolvasó) reads architectural, structural and MEP drawings, measures quantities and compares them line by line with the designer's bill of quantities, showing the source sheet, calculation and confidence for every number. Tender Prep (Ajánlat-előkészítő) cross-checks drawings, data sheets and item lists, ranks likely errors and missing data, drafts clarifying questions, splits items by workshop or supplier and builds a first price draft. Output is an Excel workbook. A person always reviews and approves the result.
- [AI Receptionist](https://www.landscale.agency/services/ai-receptionist): A voice assistant that answers a business's phone, looks up order status in the CRM, answers routine questions, takes new enquiries, hands over to a person when needed, and logs every call back into the CRM.
- [Quote Builder for Garages](https://www.landscale.agency/services/mechanic-quoting): Itemised repair quotes from a VIN, using the garage's own brands, parts prices and labour rate.
- [Website Design](https://www.landscale.agency/services/website-design): Bespoke, fast websites with local SEO built in, and the quoting assistant integrated where needed.
- [AI Chatbot](https://www.landscale.agency/services/ai-chatbot) and [Local SEO](https://www.landscale.agency/services/seo-marketing) are also available.

---

## Case Studies

Nine live projects: https://www.landscale.agency/case-studies

- NM Bau (Sopron, bathroom and full renovation): trilingual website with a live AI quoting assistant.
- Álomfürdő (Sopron): bathroom-products webshop for NM Bau, a returning client.
- Aqua System (Érd, heating, water and gas): website, AI quoting assistant and automatic review collection.
- Kazán Szerviz Kecskemét and Kecskemét Klíma (Kecskemét): two websites with AI quoting for the same owner.
- Tiszaújváros Transz (construction), ViszCAD (engineering office), Lavotha Kert Kft and Mimosa Gardens (landscaping): websites.

---

## About

Milán Pirint is the founder of Landscale. Artificial intelligence has fascinated him for a long time, and he focuses it on one problem: the hours businesses lose to quoting, phone calls and admin. Every tool is set up around the client's own jobs, prices and process, and clients deal with the founder directly from the first call through launch and support.

Full about page: https://www.landscale.agency/about

---

## Contact & Booking

- Book a free call: https://calendly.com/pirint-milan/quoting-agent-sample
- Contact page: https://www.landscale.agency/contact
- Email: milan@landscale.net
- Phone: +36 70 250 1739
`;

export function GET() {
  const articles = ARTICLES.slice().reverse()
    .map((a) => `- [${a.title}](${BASE}/hu/tudastar/${a.slug}): ${a.description}`)
    .join("\n");
  return new Response(intro + articles + english, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
