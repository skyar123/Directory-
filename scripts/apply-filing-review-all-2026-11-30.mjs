/*
 * Filing review of the whole directory, 30 Nov 2026. Run once.
 *
 * The first filing fix (scripts/apply-filing-fix-2026-11-30.mjs) checked the
 * tags behind the curated pages. Skylar Belt asked to keep going, so every
 * listing's SNIFF tags were checked against its own words, in every section.
 * 209 tags had nothing to support them; each was reviewed by hand, and the
 * ones listed in DROP below were wrong (WIC filed on formula samples and a
 * milk depot, diaper banks filed under parenting groups and food stamps, a
 * scholarship filed under GED and ESL, a party's Know Your Rights flyers
 * under job help, and so on). The rest were right and stay.
 *
 * It also:
 *  - makes the Spanish tags agree with each listing's language field;
 *  - merges 17 duplicate listings: the workbook listed some organizations
 *    once per section or again as a Spanish copy, so a search showed two
 *    half-stories. The kept listing takes the other's sections, tags and
 *    any detail it lacked. This includes undoing a duplicate the first
 *    filing fix made (Huff Center Therapies already had a listing);
 *  - renames vague listings ("Under age 3", "Haircuts", "Transportation",
 *    "McKinney-Vento") and turns the seven listings named "Monday" to
 *    "Sunday" into clearly named food schedules without one pantry's phone;
 *  - clears the contacts El Telar carried from Cenzontle, the interpreting
 *    co-op (its own note said cenzontle.coop is not El Telar's).
 */
import { readFileSync, writeFileSync } from "node:fs";
const DASH = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");
const load = (f) => { const path = new URL(`../data/${f}`, import.meta.url); return { path, file: JSON.parse(readFileSync(path, "utf8")) }; };
const save = ({ path, file }) => writeFileSync(path, JSON.stringify(file, null, 1) + "\n");
const SRC = "whole-directory filing review, 30 Nov 2026 (scripts/apply-filing-review-all-2026-11-30.mjs)";
const res = load("resources.json");
let list = res.file.resources;
const byId = (id) => { const r = list.find((x) => x.id === id); if (!r) throw new Error(`no ${id}`); return r; };
const touched = new Set();
const pruneWild = (r) => {
  r.needs = r.needs.filter((k) => !k.endsWith(":*") || r.needs.some((x) => !x.endsWith(":*") && x.split(":")[0] === k.split(":")[0]));
};

/* 1. wrong tags, each reviewed */
const DROP = {
  "christine-w-avery-learning-center": ["I:10a"],
  "babies-need-bottoms": ["I:10a", "IV:5a", "VIII:11a", "VIII:1a", "IV:4a", "VIII:4a", "VIII:3a", "II:5a"],
  "dolly-parton-s-imagination-library": ["V:1a", "V:2a"],
  "literacy-together": ["V:1a"],
  "faithaction-id": ["V:1a"],
  "bilingual-legal-and-immigration-help": ["V:1a"],
  "el-centro-of-henderson-county": ["V:1a", "V:2a", "V:5a"],
  "a-b-tech-lavender-fund-single-parent-scholar": ["V:1a", "V:2a", "V:4a"],
  "goodwill-industries": ["V:2a"],
  "nc-pre-k-head-start-unified-application": ["IV:5a"],
  "beloved-asheville-asheville-in-black-and-kid": ["IV:5a", "I:9a", "ESPANOL:servicios-en-espanol-p"],
  "food-spanish-first-sites-no-id-required": ["IV:5a", "VIII:4a", "V:6a", "VIII:3a"],
  "abccm-crisis-ministries": ["IV:5a"],
  "hark": ["IV:5a"],
  "ecac": ["I:11a", "VIII:2a"],
  "recommended-listening-and-reading-for-foster": ["IV:6a"],
  "meals-on-wheels": ["IV:6a"],
  "council-on-aging-minor-repairs": ["IV:6a"],
  "angel-s-watch": ["VII:6a"],
  "asheville-testing": ["VI:4a"],
  "wic": ["VI:4a"],
  "lactation-support-asheville-lactation-consul": ["VI:4a", "VI:3a"],
  "mountain-strong-free-clinic": ["VI:4a"],
  "caring-for-children-respite-scholarship": ["VII:5a"],
  "river-of-hope-mat": ["VII:5a"],
  "deaf-community-organizations-nc-association": ["VIII:18a"],
  "deaflead": ["VIII:18a"],
  "duke-energy-share-the-light-and-winter-morat": ["X:7"],
  "the-arc-of-buncombe-county": ["VIII:2a"],
  "vaya-health": ["VIII:2a", "II:7a", "VII:1a"],
  "vaya-family-partners": ["VIII:2a", "VII:1a"],
  "vaya-access-family-services": ["VIII:2a"],
  "vaya-health-behavioral-health-crisis-line": ["VIII:2a"],
  "winter-to-spring-wellness": ["VIII:2a"],
  "asheville-christian-refugee-ministry": ["VIII:11a", "VIII:4a", "VIII:5a"],
  "thursday": ["VIII:11a", "VIII:4a", "ESPANOL:personal-bilingue-bili"],
  "tuesday": ["VIII:11a", "ESPANOL:personal-bilingue-bili"],
  "monday": ["ESPANOL:personal-bilingue-bili"],
  "wednesday": ["ESPANOL:personal-bilingue-bili"],
  "buncombe-county-register-of-deeds": ["VIII:11a", "VIII:4a"],
  "rsa-asheville": ["VIII:11a", "VIII:4a"],
  "the-blessing-barn": ["VIII:11a"],
  "food-supplies-boone-watauga": ["VIII:11a"],
  "finish-line-grants-community-college-emergency-grants": ["V:4a"],
  "true-ridge-la-promesa": ["IV:1a", "VIII:15a"],
  "manna-packs": ["IV:1a", "VIII:3a"],
  "the-emma-neighborhood-cooperative-ecosystem": ["VIII:15a", "I:9a"],
  "caring-for-children-eckerd-connects": ["II:3a"],
  "mountain-bizworks": ["II:3a"],
  "ncworks-career-center": ["II:3a"],
  "sistas-caring-4-sistas": ["II:3a"],
  "private-foster-care-licensing-agencies": ["IV:3a"],
  "eblen-charities-helene-rebuilding-and-rental": ["VIII:12a"],
  "swannanoa-valley-christian-ministry": ["VIII:12a"],
  "appalachian-mountain-community-health-center": ["VIII:12a", "VIII:1a"],
  "may-s-clinic-wnc-rescue-mission": ["VIII:12a"],
  "eblen-saint-nicholas-project-christmas": ["VIII:12a"],
  "abccm-christmas-angel": ["VIII:12a"],
  "haycopride-little-free-queer-store": ["VIII:12a"],
  "eblen-charities-free-store": ["VIII:1a"],
  "working-wheels": ["I:9a"],
  "poder-emma": ["I:9a"],
  "ywca-getting-ahead": ["IV:4a"],
  "rha-health-services": ["IV:4a"],
  "sunrise-community-for-recovery-wellness": ["IV:4a"],
  "12-baskets-tech-help-tuesdays": ["IV:7a"],
  "ahope-day-center-homeward-bound": ["IV:7a", "VIII:13a"],
  "dance-music-and-theater-programs-several-wit": ["VIII:13a"],
  "abccm-our-daily-bread": ["VIII:13a"],
  "abccm-veterans-restoration-quarters": ["VIII:13a", "VIII:5a"],
  "abccm-medical-ministry": ["VIII:13a", "VIII:5a"],
  "family-yoga-sliding-scale-west-asheville-yog": ["VIII:9a"],
  "gymnastics-programs-several-with-sliding-sca": ["VIII:9a"],
  "beloved-asheville-street-pantries": ["VIII:4a", "ESPANOL:servicios-en-espanol-p"],
  "formula-manufacturer-sample-programs-similac": ["VIII:4a"],
  "lilac-health-milk-depot": ["VIII:4a"],
  "mission-hospital-social-services": ["VIII:4a"],
  "nc-diaper-bank-formula-program": ["VIII:4a"],
  "asheville-dream-center-holiday": ["VIII:5a"],
  "free-resource-signal-group": ["VIII:5a"],
  "mutual-aid-signal-group-a": ["VIII:5a"],
  "mutual-aid-signal-group-b": ["VIII:5a"],
  "bilingual-early-childhood-literacy-and-adult": ["III:5a"],
  "blue-ridge-health-arden": ["III:5a", "ESPANOL:servicios-en-espanol-p"],
  "buncombe-county-democratic-party": ["V:8a"],
  "buncombe-county-hhs-clinic": ["V:8a"],
  "blue-ridge-health-mobile-dental-bus": ["II:8a"],
  "mahec-dental-health-center": ["II:8a"],
  "mahec-ob-gyn": ["II:8a"],
  "project-cara-mahec": ["III:1a"],
  "nc-medassist": ["VI:1a"],
  "wnc-mask-bloc": ["VI:1a"],
  "harm-reduction-wncap-the-steady-collective-h": ["VI:2a"],
  "doulas-of-asheville": ["VII:4a"],
  "resources-for-resilience": ["VII:4a"],
  "project-dignity-of-wnc": ["X:2"],
  "amerihealth-caritas-nc": ["V:3a"],
  "blue-ridge-health-arden-2": ["ESPANOL:servicios-en-espanol-p"],
  "firstwnc-sunshine-project": ["ESPANOL:personal-bilingue-bili"],
  "mckinney-vento": ["III:5a", "VI:4a"],
};
let dropped = 0;
for (const [id, keys] of Object.entries(DROP)) {
  const r = byId(id);
  for (const k of keys) {
    if (!r.needs.includes(k)) throw new Error(`${id} has no ${k}`);
    r.needs = r.needs.filter((x) => x !== k);
    dropped++;
  }
  pruneWild(r);
  touched.add(id);
}
/* McKinney-Vento is about housing-unstable students */
{ const r = byId("mckinney-vento"); r.needs.push("VIII:*", "VIII:6a"); r.needs = [...new Set(r.needs)]; }

/* 2. renames and contact fixes */
const set = (id, f) => { Object.assign(byId(id), f); touched.add(id); };
set("under-age-3", { n: "CDSA (NC Infant-Toddler Program): early intervention, birth to 3", ph: "828-250-3400 (main line) / 828-251-6091 (referral line)" });
set("mckinney-vento", { n: "McKinney-Vento: school rights for students without stable housing" });
set("transportation", { n: "Rides for older adults: bus passes and ride vouchers" });
set("haircuts", { n: "Haircuts for autistic kids: stylists", ph: "828-329-9391 (Westside Shears) / 828-298-2887 (Custom Cuts and Color)" });
set("pediatric-hearing", { n: "Pediatric hearing tests (audiology)", ph: "984-974-4479 (UNC Hospitals Audiology)" });
set("el-telar", { ph: "", w: "", em: "",
  note: "El Telar is listed as Colaborativa La Milpa's bilingual home child care network (24 members in 2023); a web search found no 2026 update. Reach it through Colaborativa La Milpa (see that listing). The phone, website and email it carried belonged to Cenzontle, a separate interpretation co-op, and were removed." });
set("cenzontle-language-justice-cooperative", { note: "Two numbers are given for it: 828-490-7643 on the listing and 828-551-0550 in the write-up. Try both." });
const DAY = { monday: "Mondays", tuesday: "Tuesdays", wednesday: "Wednesdays", thursday: "Thursdays", friday: "Fridays", saturday: "Saturdays", sunday: "Sundays" };
for (const [id, d] of Object.entries(DAY)) {
  set(id, { n: `Free food on ${d}: the day's schedule`, ph: "",
    note: "A day's list of several pantries and meals; each place's number is in the list. The Food tab has the same schedule, day by day." });
}

/* 3. duplicates: the kept listing takes the other's sections, tags and missing detail */
const merged = {};
const merge = (goneId, keptId, extra = "") => {
  const g = byId(goneId); const k = byId(keptId);
  k.needs = [...new Set([...k.needs, ...g.needs])];
  k.secs = [...new Set([k.sec, ...(k.secs || []), g.sec, ...(g.secs || [])])];
  if (g.svc) k.svc = [...new Set([...(k.svc || []), ...g.svc])];
  if (extra) k.d = `${k.d} ${extra}`.trim();
  for (const f of ["ph", "w", "em", "a", "h"]) if (!k[f] && g[f]) k[f] = g[f];
  if (!k.lv && g.lv) { k.lv = g.lv; k.vb = g.vb; }
  k.src = `${k.src}; ${goneId} merged in (${SRC})`;
  merged[goneId] = keptId;
  list = list.filter((x) => x.id !== goneId);
  touched.add(keptId);
};
merge("huff-center-therapies", "huff-center-therapies-pediatric-rehabilitati",
  "Speech, occupational and physical therapy and the multidisciplinary feeding and swallowing program, all with a physician referral (referral fax 828-213-1625).");
merge("pisgah-legal", "pisgah-legal-services", "It also helps with FEMA appeals, contractor fraud and insurance disputes.");
merge("la-promesa-true-ridge", "true-ridge-la-promesa", "En español: ayuda con FAFSA y becas.");
merge("legal-aid-nc", "legal-aid-of-north-carolina", "Spanish pro se packets and Listen & Learn clinics.");
merge("vecinos-farmworker-health", "vecinos-farmworker-health-program", "Sin importar estatus.");
merge("wnc-minnie-jones-health-center", "wnc-community-health-services-minnie-jones-h", "Children are generally seen even when the adult list is closed.");
merge("mahec-dental", "mahec-dental-health-center", "It accepts children too (a teaching clinic, often booked far out) and is one of the few Medicaid dental providers in Asheville.");
merge("mahec-psychiatry", "mahec-center-for-psychiatry-and-mental-welln");
merge("river-of-hope", "river-of-hope-behavioral-health");
merge("ahope-day-center-showers", "ahope-day-center-homeward-bound");
merge("ssi-ssdi", "social-security-administration");
merge("vaya-family-partners", "vaya-system-of-care-family-partners");
merge("vaya-health-member-line", "vaya-health", "Ask for a Care Coordinator: they keep lists of which behavioral health providers have openings.");
merge("cenzontle", "cenzontle-language-justice-cooperative");
merge("cdsa", "under-age-3", "Early intervention referral for hearing loss: 828-251-6091.");
merge("asheville-community-movement", "asheville-community-movement-wild-things-fre");
merge("blue-ridge-health-arden", "blue-ridge-health-arden-2", "Another listing gave 303 Airport Rd, Arden; confirm which site before going.");
merge("audiology-unc-pediatric-carolina-hearing-tin", "pediatric-hearing");
merge("haircuts", "hair-stylists-experienced-with-autistic-kids");
/* the clinic line first: the cell number the guide gave is not the clinic's */
set("huff-center-therapies-pediatric-rehabilitati", { ph: "828-213-1725 (Huff Center) / 828-273-9508 (a cell number the guide lists)" });
/* links to listings merged earlier now go straight to the kept one */
const prior = res.file.meta.merged || {};
for (const [a, b] of Object.entries(prior)) if (merged[b]) prior[a] = merged[b];
res.file.meta.merged = { ...prior, ...merged };
res.file.resources = list;
res.file.meta.count = list.length;
res.file.meta.sources.push("Whole-directory filing review 30 Nov 2026: wrong SNIFF tags removed, Spanish tags matched to language fields, duplicates merged, vague names fixed (see scripts/apply-filing-review-all-2026-11-30.mjs)");
for (const id of touched) { const r = list.find((x) => x.id === id); if (r && !r.src.includes(SRC)) r.src = `${r.src}; ${SRC}`; }
if (DASH.test(JSON.stringify(list))) throw new Error("dash in resources");
save(res);

/* events that pointed at a merged listing */
const ev = load("events.json");
let moved = 0;
for (const e of ev.file.events) if (e.rid && res.file.meta.merged[e.rid] && !list.some((r) => r.id === e.rid)) { e.rid = res.file.meta.merged[e.rid]; moved++; }
save(ev);

const cl = load("changelog.json");
cl.file.groups.find((g) => g.id === "added").entries.unshift({ date: "Nov 30 2026",
  what: "Whole directory: filing checked, duplicates merged",
  detail: `Every listing's SNIFF tags were checked against what the listing says: ${dropped} wrong ones removed (for example WIC on formula samples and a milk depot, diaper banks under parenting groups and food stamps). ${Object.keys(merged).length} duplicate listings merged, so a search shows one full listing instead of two half-stories (Pisgah Legal, Legal Aid NC, CDSA, MAHEC Dental, Vaya and others). Vague names fixed: "Under age 3" is now CDSA, and "Monday" to "Sunday" are now clearly the day's food schedule. El Telar no longer shows the interpreting co-op's phone.`,
  source: "scripts/apply-filing-review-all-2026-11-30.mjs" });
save(cl);
console.log(`dropped ${dropped} tags; merged ${Object.keys(merged).length}; renamed/fixed ${touched.size}; ${moved} events relinked; ${list.length} listings now`);
