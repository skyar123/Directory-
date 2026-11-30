/*
 * Where listings are filed, 30 Nov 2026. Run once.
 *
 * Skylar Belt found listings on the "Evaluations and developmental concerns"
 * page that did not belong (harm reduction, El Telar, Dolly Parton's
 * Imagination Library and Kaleidoscope under "monitors my child's
 * development"), a "bilingual providers" listing that looked like ConnectEd
 * Circles, and speech and OT providers crammed into one listing each.
 *
 * Why it happened (docs/filing-review-2026-11-30.md has the detail):
 *  1. Pages are built from each listing's SNIFF tags, and most tags came
 *     unreviewed from the v19 workbook. Some look keyword-made: harm
 *     reduction's "HIV/HepC testing" and the county clinic's "pregnancy
 *     testing" put both under "comprehensive developmental assessment".
 *     Earlier reviews checked phones, hours and addresses, not the filing.
 *  2. Some workbook rows are lists of several providers, but their phone,
 *     website and email were filled from one of them, so the card reads as
 *     that one provider (the bilingual list showed ConnectEd Circles' site).
 *  3. The development page also pulled in any listing whose name matched a
 *     word list ("evaluation", "pediatric therapy"), which brought in an
 *     orthopedic clinic, and speech and OT had no folder of their own.
 *
 * What this does:
 *  - removes the tags with no support in the listing (each one reviewed);
 *  - splits the speech and OT lists into one listing per provider (Play Talk
 *    & Grow already had its own), adds Huff Center Therapies (Mission's
 *    pediatric rehab, already named on the feeding listing), and marks every
 *    speech, OT and feeding provider with a `svc` tag for the new folders;
 *  - rewrites the bilingual health list without ConnectEd Circles (Skylar:
 *    not a bilingual mental health provider) and labels every number on the
 *    other provider lists with whose number it is, dropping a website,
 *    email or address that belonged to only one of the providers;
 *  - merges two duplicate pairs (Olson Huff Center, ECAC).
 */
import { readFileSync, writeFileSync } from "node:fs";
const DASH = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");
const load = (f) => { const path = new URL(`../data/${f}`, import.meta.url); return { path, file: JSON.parse(readFileSync(path, "utf8")) }; };
const save = ({ path, file }) => writeFileSync(path, JSON.stringify(file, null, 1) + "\n");
const SRC = "filing review from Skylar Belt's screenshots, 30 Nov 2026 (scripts/apply-filing-fix-2026-11-30.mjs)";
const res = load("resources.json");
let list = res.file.resources;
const byId = (id) => { const r = list.find((x) => x.id === id); if (!r) throw new Error(`no ${id}`); return r; };

/* 1. tags with nothing in the listing to support them */
const DROP = {
  "harm-reduction-wncap-the-steady-collective-h": ["I:5a"],
  "buncombe-county-hhs-clinic": ["I:5a", "II:1a"],
  "pediatricians-community-recommended-list": ["I:5a"],
  "early-childhood-transitions-guide": ["I:5a", "II:2a", "IX:4a"],
  "el-telar": ["IX:3a"],
  "dolly-parton-s-imagination-library": ["I:6a"],
  "kaleidoscope-play-learn": ["I:6a"],
  "bilingual-early-childhood-literacy-and-adult": ["I:6a"],
  "verner-center-for-early-learning": ["I:2a", "I:6a"],
  "verner-center-for-resilience": ["I:6a"],
  "literacy-together": ["I:3a"],
  "sistas-caring-4-sistas": ["II:1a"],
  "connected-circles": ["II:1a", "ESPANOL:personal-bilingue-bili"],
  "caring-for-children-eckerd-connects": ["II:2a"],
  "firstwnc-sunshine-project": ["IX:1a"],
  "we-rock-care": ["IX:4a"],
  "trans-lifeline": ["VII:2a"],
  "lgbt-national-help-center": ["VII:2a"],
  "immigration-legal-services-pisgah-legal-cath": ["VIII:6a"],
  "holiday-assistance": ["VIII:14a"],
  "eblen-charities-free-store": ["VIII:14a"],
  "eblen-charities-helene-rebuilding-and-rental": ["VIII:14a"],
  "bilingual-health-and-mental-health-providers": ["II:1a", "II:3a", "II:6a", "IV:*", "IV:3a", "VIII:2a", "VIII:8a", "VIII:9a"],
};
let dropped = 0;
for (const [id, keys] of Object.entries(DROP)) {
  const r = byId(id);
  for (const k of keys) {
    if (!r.needs.includes(k)) throw new Error(`${id} has no ${k}`);
    r.needs = r.needs.filter((x) => x !== k);
    dropped++;
  }
  /* a section wildcard goes when no specific need in that section is left */
  r.needs = r.needs.filter((k) => !k.endsWith(":*") || r.needs.some((x) => !x.endsWith(":*") && x.split(":")[0] === k.split(":")[0]));
  r.src = `${r.src}; ${SRC}: filing corrected`;
}

/* 2. bilingual health list without ConnectEd Circles; ConnectEd Circles' own listing */
Object.assign(byId("bilingual-health-and-mental-health-providers"), {
  n: "Spanish-speaking health and mental health care: where to go",
  ph: "828-255-0146 (Catholic Charities bilingual therapists, ask for ext 23) / 828-693-3840 (Safelight 24/7 bilingual crisis line)",
  w: "", em: "", h: "",
  d: "Blue Ridge Health Arden and WNCCHS (sliding scale, interpreters); Catholic Charities bilingual therapists and EMDR (828-255-0146 ext 23); Safelight 24/7 bilingual crisis line (828-693-3840); Vaya Health member line with telephonic interpretation (1-800-962-9003); RHA Mobile Crisis (1-888-573-1006).",
  note: "A list of several places: each number above belongs to the provider named with it.",
});
{
  const r = byId("connected-circles");
  const before = r.d;
  r.d = r.d.replace(/;?\s*bilingual English\/Spanish clinicians/, "");
  if (r.d === before) throw new Error("connected-circles wording changed");
  r.note = `${r.note ? r.note + " " : ""}Skylar Belt, 30 Nov 2026: not a bilingual mental health provider, though its website describes bilingual clinicians; ask before counting on Spanish.`;
}

/* 3. the other provider lists: every number says whose it is */
const LABEL = {
  "additional-testing-providers-create-roots-ps": { ph: "828-231-3297 (CReATE)", w: "" },
  "audiology-unc-pediatric-carolina-hearing-tin": { ph: "984-974-4479 (UNC pediatric audiology)" },
  "immigration-legal-services-pisgah-legal-cath": { ph: "828-255-0146 (Catholic Charities) / 828-205-1170 (True Ridge, Hendersonville)", w: "", em: "", a: "" },
  "sliding-scale-legal-representation-nc-legal": { ph: "941-724-0961 (Endaya Law, text or WhatsApp)", w: "" },
  "bilingual-legal-and-immigration-help": { ph: "1-866-219-5262 (Legal Aid NC) / 828-255-0146 (Catholic Charities)", a: "" },
  "food-spanish-first-sites-no-id-required": { ph: "828-273-9065 (UNETE and Bounty & Soul market) / 828-571-0766 (BeLoved, La Cocina de Mama)", a: "" },
  "harm-reduction-wncap-the-steady-collective-h": { ph: "828-252-7489 (WNCAP) / 828-290-9066 (Holler Harm Reduction)", w: "", a: "" },
  "lactation-support-asheville-lactation-consul": { ph: "828-373-3345 (Asheville Lactation Consulting)", a: "" },
  "autism-experienced-dentists-community-recomm": { ph: "828-254-7291 (Dennis R. Campbell DDS) / 828-274-9220 (Great Smiles)" },
  "bilingual-early-childhood-literacy-and-adult": { ph: "828-250-4700 (Pack Memorial Library)", a: "" },
  "nc-211-text-foodnc-to-877-877-findhelp-org-f": { ph: "211 (NC 211) / 1-888-892-1162 (NC 211 toll-free)" },
};
for (const [id, f] of Object.entries(LABEL)) {
  const r = byId(id);
  Object.assign(r, f);
  r.src = `${r.src}; ${SRC}: numbers labeled by provider`;
}

/* 4. one listing per speech and OT provider */
const WB = "WNC_Family_Resources_SNIFF_v19_Aug2026.xlsx, ALL RESOURCES tab (independent pediatric OT list)";
const blank = { pp: "", sp: "⚪ Not listed - ask", spd: "Not stated in the source. Ask when you call.", em: "", w: "", a: "", h: "", os: "", t: "", lv: "", vb: "", note: "" };
const OT_NOTE = "From the guide's list of independent pediatric OTs, not yet checked: ask about ages, insurance, Medicaid and the waitlist.";
const ot = (id, n, ph, extra = {}) => ({ ...blank, id, n, ph, sec: "I", needs: ["I:*", "IX:*", "IX:4a"], svc: ["ot"],
  d: "Pediatric occupational therapy in an independent practice.", note: OT_NOTE, src: WB, ...extra });
const added = [
  ot("the-family-ot-kayla-bryant", "The Family OT (Kayla Bryant, OT)", "828-475-8822"),
  ot("integrative-occupational-therapy-liz-albright", "Integrative Occupational Therapy (Liz Albright, OT)", "828-220-4997", { em: "LizAlbrightOT@gmail.com" }),
  ot("angie-lisinby-ot", "Angie Lisinby, OT", "404-358-8461"),
  ot("uma-ot", "Uma, OT (independent pediatric OT)", "828-275-6644"),
  ot("andrea-jacobson-ot", "Andrea L. Jacobson, MOTR/L", "720-833-8016", { em: "otandreajacobson@gmail.com" }),
  ot("joy-cadelina-ot", "Joy Cadelina, OTD", "650-380-0600"),
  ot("aptitude-ot-julianna-norris", "APTitude OT (Julianna Norris, OTD)", "732-491-9615", { w: "aptoccupationaltherapy.com" }),
  ot("play-spark-therapy-kylie-jeffery", "Play Spark Therapy (Kylie Jeffery)", "828-606-8866"),
  ot("janet-opila-lehman-ot", "Janet Opila-Lehman, OTL", "", { w: "wncnaturopathicmedicine.com" }),
  ot("imagination-station-therapy", "Imagination Station Therapy", "",
    { note: "The guide's OT list names it with no contact details: look it up before sending a family." }),
  { ...blank, id: "alisa-slp", n: "Alisa, speech-language pathologist (independent)", ph: "828-230-5464", sec: "I",
    needs: ["I:*", "IX:*", "IX:4a"], svc: ["speech"], d: "Pediatric speech therapy in an independent practice.",
    note: "From the guide's speech therapy list, not yet checked: ask about ages, insurance and the waitlist.",
    src: "WNC_Family_Resources_SNIFF_v19_Aug2026.xlsx, ALL RESOURCES tab (speech therapy list)" },
  { ...blank, id: "huff-center-therapies", n: "Huff Center Therapies (Mission Children's pediatric rehab): speech, OT, PT and feeding",
    ph: "828-213-1725", a: "11 Vanderbilt Park Dr, Asheville", sec: "I", needs: ["I:*", "IX:*", "IX:4a"], svc: ["speech", "ot", "feeding"],
    d: "Mission Health's pediatric outpatient therapy program: speech, occupational and physical therapy, and the area's multidisciplinary feeding and swallowing program.",
    note: "A physician referral is required (referral fax 828-213-1625). Ask the child's doctor to send it.",
    src: "Feeding difficulties listing (WNC_Family_Resources_SNIFF_v19_Aug2026.xlsx); Mission Health CarePartners outpatient rehabilitation page via web search, 30 Nov 2026" },
];
for (const r of added) {
  if (list.some((x) => x.id === r.id)) throw new Error(`exists: ${r.id}`);
  list.push(r);
}
const SVC = {
  "play-talk-grow-speech-feeding-aac-takes-medi": ["speech", "feeding"],
  "carolina-pediatric-therapy-south-asheville": ["speech", "ot", "feeding"],
  "carolina-pediatric-therapy-east-asheville": ["speech", "ot"],
  "carolina-pediatric-therapy-early-childhood-i": ["speech", "ot"],
  "feeding-difficulties-and-food-refusal-where": ["feeding"],
};
for (const [id, s] of Object.entries(SVC)) byId(id).svc = s;
{
  /* Play Talk & Grow keeps the address caution the combined listing carried */
  const p = byId("play-talk-grow-speech-feeding-aac-takes-medi");
  const old = byId("speech-therapy-play-talk-grow-firstwnc-indep");
  p.note = p.note ? `${p.note} ${old.note}` : old.note;
  const f = byId("firstwnc-sunshine-project");
  f.note = `${f.note ? f.note + " " : ""}FIRSTwnc also lists outpatient therapy (firstwnc.org/outpatient-therapy). An older speech therapy list named it, but what kind of therapy it is was not confirmed.`;
}

/* 5. the combined lists and two duplicates go; old links open the kept listing */
const merged = {};
const gone = (id, keptId, unionNeeds) => {
  const r = byId(id); const kept = byId(keptId);
  if (unionNeeds) kept.needs = [...new Set([...kept.needs, ...r.needs])];
  kept.src = `${kept.src}; ${id} folded in (${SRC})`;
  merged[id] = keptId;
  list = list.filter((x) => x.id !== id);
};
gone("speech-therapy-play-talk-grow-firstwnc-indep", "play-talk-grow-speech-feeding-aac-takes-medi", false);
gone("occupational-therapy-independent-pediatric-o", "huff-center-therapies", false);
gone("olson-huff-center", "mission-children-s-specialists-olson-huff-ce", true);
gone("exceptional-children-s-assistance-center-eca", "ecac", true);
res.file.resources = list;
res.file.meta.merged = { ...(res.file.meta.merged || {}), ...merged };
res.file.meta.count = list.length;
res.file.meta.sources.push("Filing review 30 Nov 2026: unsupported need tags removed, provider lists labeled, speech and OT split into provider listings with svc tags, two duplicates merged (see scripts/apply-filing-fix-2026-11-30.mjs)");
if (DASH.test(JSON.stringify(list))) throw new Error("dash in resources");
save(res);

const cl = load("changelog.json");
cl.file.groups.find((g) => g.id === "added").entries.unshift({ date: "Nov 30 2026",
  what: "Listings filed where they belong; Speech therapy and OT folders",
  detail: `${dropped} wrong filings removed (for example harm reduction and the county clinic under developmental assessment, Dolly Parton's Imagination Library and Kaleidoscope under "monitors my child's development", El Telar under free school evaluation). Speech and OT providers each have their own listing and their own folder on Home. Lists of several providers now say whose number is whose, and the bilingual health list no longer shows ConnectEd Circles' website. Duplicate listings for the Olson Huff Center and ECAC were merged.`,
  source: "scripts/apply-filing-fix-2026-11-30.mjs" });
save(cl);
console.log(`dropped ${dropped} tags; added ${added.length} listings; merged ${Object.keys(merged).length}; ${list.length} listings now`);
