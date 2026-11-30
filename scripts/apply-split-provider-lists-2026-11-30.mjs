/*
 * One listing per provider, 30 Nov 2026. Run once.
 *
 * Skylar Belt asked for providers to have their own listings rather than be
 * crammed into one (done for speech and OT in scripts/apply-filing-fix-
 * 2026-11-30.mjs). This splits the other provider lists the same way:
 * testing providers, harm reduction, lactation, autism-experienced and
 * drive-worthy dentists, community-recommended pediatricians, local
 * audiology, neurodiverse-friendly camps and foster and kinship closets.
 * Where a provider already had its own listing (ACAPS, WNCAP, Great Smiles,
 * the Lilac milk depot, WIC, Catholic Charities, True Ridge, Pisgah Legal,
 * Endaya Law, CIMA), the list's detail is added to that listing instead.
 * The immigration legal list duplicated four listings that already had the
 * same facts, so it simply goes. Every new listing keeps the list's source
 * and says when the source gave no phone. "Camp Tall Tree" is left out:
 * the only one found online is in Michigan.
 */
import { readFileSync, writeFileSync } from "node:fs";
const DASH = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");
const load = (f) => { const path = new URL(`../data/${f}`, import.meta.url); return { path, file: JSON.parse(readFileSync(path, "utf8")) }; };
const save = ({ path, file }) => writeFileSync(path, JSON.stringify(file, null, 1) + "\n");
const SRC = "split from a provider list, 30 Nov 2026 (scripts/apply-split-provider-lists-2026-11-30.mjs)";
const res = load("resources.json");
let list = res.file.resources;
const byId = (id) => { const r = list.find((x) => x.id === id); if (!r) throw new Error(`no ${id}`); return r; };
const blank = { pp: "", sp: "⚪ Not listed - ask", spd: "Not stated in the source. Ask when you call.", ph: "", em: "", w: "", a: "", h: "", os: "", t: "", lv: "", vb: "", note: "" };
const NOPHONE = "The source gave no phone or website: look it up before sending a family.";
const added = [];
const add = (fromId, r) => {
  const from = byId(fromId);
  const row = { ...blank, sec: from.sec, ...r, src: `${from.src}; ${SRC}` };
  if (!row.ph && !row.w && !row.note) row.note = NOPHONE;
  if (list.some((x) => x.id === row.id)) throw new Error(`exists: ${row.id}`);
  added.push(row);
};
const extend = (id, f) => {
  const r = byId(id);
  if (f.d) r.d = `${r.d} ${f.d}`.trim();
  if (f.needs) r.needs = [...new Set([...r.needs, ...f.needs])];
  for (const k of ["w", "ph", "a", "h"]) if (f[k] && !r[k]) r[k] = f[k];
  r.src = `${r.src}; detail from a provider list added, 30 Nov 2026 (scripts/apply-split-provider-lists-2026-11-30.mjs)`;
};

/* testing providers */
add("additional-testing-providers-create-roots-ps", { id: "create-testing-center", n: "CReATE: psychological, neuropsychological and educational testing",
  ph: "828-231-3297", w: "createnc.com", needs: ["I:*", "I:5a", "II:*", "II:2a", "IX:*", "IX:2a"],
  d: "Psychological, neuropsychological and psychoeducational evaluations. Listed online as the Center for Research, Assessment, and Treatment Efficacy.",
  note: "A web search did not confirm the phone; check createnc.com." });
add("additional-testing-providers-create-roots-ps", { id: "roots-psychology", n: "Roots Psychology (Robb Durr, PhD): testing only",
  needs: ["I:*", "I:5a", "IX:*", "IX:2a"], d: "Psychological testing (no therapy)." });

/* harm reduction */
extend("wncap", { d: "Harm reduction at its fixed site, Mon-Fri 9am-5pm: supplies, naloxone and HIV and hepatitis C testing.", needs: ["VII:*", "VII:6a"], h: "Mon-Fri 9am-5pm" });
add("harm-reduction-wncap-the-steady-collective-h", { id: "the-steady-collective", n: "The Steady Collective: mobile harm reduction",
  w: "thesteadycollective.org", needs: ["VII:*", "VII:6a"], h: "Tue, Wed and Fri (times below)",
  d: "Judgment-free mobile harm reduction: supplies and naloxone. Listed stops: Tue 12-1:30pm at 201 Tunnel Rd; Wed 10am-12:30pm at 271 Haywood St; Fri 2-5pm at 12 New Jersey Ave / 1022 Haywood Rd.",
  note: "Schedule conflict: a 14 Nov 2026 reading of its site lists Tue 3-4:30pm in Candler (1808 Pisgah Hwy), Wed 10am-12:30pm at 271 Haywood St and Fri 2-5pm at 39 Parkway Dr, West Asheville. Check thesteadycollective.org before going." });
add("harm-reduction-wncap-the-steady-collective-h", { id: "holler-harm-reduction", n: "Holler Harm Reduction: rural delivery (Madison and North Buncombe)",
  ph: "828-290-9066", needs: ["VII:*", "VII:6a"], h: "Mon-Fri 10am-5pm",
  d: "Harm reduction supplies delivered in Madison County and North Buncombe: call or text to arrange." });

/* lactation */
add("lactation-support-asheville-lactation-consul", { id: "asheville-lactation-consulting", n: "Asheville Lactation Consulting (IBCLCs)",
  ph: "828-373-3345", sp: "🟠 Interpreter available", needs: ["III:*", "III:4a", "X:*", "X:2"],
  d: "Board-certified lactation consultants (Liz Mills, Julie Holcomb). Consults run 1.5 to 2 hours; home visits within 15 miles cost extra.",
  note: "Address conflict: the practice's own site gives 64 Peachtree Rd, Suite 30, while a federal provider registry lists 573 Fairview Rd Ste 6 and 828-279-1735. Confirm before sending a family." });
extend("wic", { d: "WIC also has breastfeeding peer counselors. The county breastfeeding site, buncombebreastfeed.org, lists more help." });

/* dentists */
const DENT = ["III:*", "III:3a", "IX:*", "IX:9a"];
add("autism-experienced-dentists-community-recomm", { id: "dennis-campbell-dds", n: "Dennis R. Campbell, DDS: dentist recommended for autistic kids",
  ph: "828-254-7291", needs: DENT, d: "A dentist local families recommend as experienced with autistic children." });
add("autism-experienced-dentists-community-recomm", { id: "black-orthodontics", n: "Black Orthodontics: orthodontist recommended for autistic kids",
  needs: DENT, d: "An orthodontist local families recommend as experienced with autistic children." });
extend("great-smiles-pediatric-dentistry-orthodontic", { d: "Local families recommend Dr. Chambers here as experienced with autistic children." });
add("pediatric-dentists-worth-the-drive-flossy-mo", { id: "flossy-mountain-dental", n: "Flossy Mountain Dental (Clyde): pediatric dentist for anxious kids",
  ph: "828-222-0407", a: "600 Hospital Dr, Suite 4, Clyde", h: "Tue-Thu 7:30am-7pm", needs: DENT,
  d: "Unhurried pediatric dentistry with a therapy dog (Bruno) on site daily: worth the drive for anxious kids." });
add("pediatric-dentists-worth-the-drive-flossy-mo", { id: "abc-dental-center-hendersonville", n: "ABC Dental Center (Hendersonville): pediatric dentist, ages 1-18",
  ph: "828-692-9075", a: "200 Beverly Hanks Ctr, Suite A, Hendersonville", needs: DENT,
  d: "Ages 1 to 18. Often shorter Medicaid waits than Asheville. Uses visual supports and social stories for autistic kids, and has nitrous available." });

/* pediatricians (community recommendations, not formal endorsements) */
const PED = ["III:*", "III:1a"];
const REC = "A pediatric practice local families recommend (a community recommendation, not a formal endorsement).";
add("pediatricians-community-recommended-list", { id: "blue-sky-pediatrics", n: "Blue Sky Pediatrics (Dr. Harold Kowa)", needs: PED, d: REC });
add("pediatricians-community-recommended-list", { id: "french-broad-pediatrics", n: "French Broad Pediatrics (Dr. John Templeton)", needs: PED, d: REC });
add("pediatricians-community-recommended-list", { id: "asheville-behavioral-health", n: "Asheville Behavioral Health (Dr. Mona Venzon Rice, Dr. Melissa Thingvoll)",
  needs: [...PED, "II:*", "II:7a"], d: `${REC} Dr. Thingvoll is also listed separately.` });
add("pediatricians-community-recommended-list", { id: "prospect-pediatric-behavioral-health", n: "Prospect Pediatric Behavioral Health (Dr. Paul Trombley)",
  needs: [...PED, "II:*", "II:7a"], d: REC });

/* audiology: the UNC listing keeps UNC; the two local practices get their own */
{
  const r = byId("pediatric-hearing");
  r.n = "UNC Hospitals pediatric audiology (Chapel Hill and Raleigh)";
  r.d = "UNC Hospitals Audiology, 984-974-4479, janie.rodesiler@unchealth.unc.edu.";
  r.src = `${r.src}; local practices moved to their own listings (${SRC})`;
}
add("pediatric-hearing", { id: "carolina-hearing-and-tinnitus", n: "Carolina Hearing & Tinnitus (Hendersonville Rd): audiology", sec: "VI",
  needs: ["III:*", "III:2a", "X:*", "X:6"], d: "A local audiology (hearing testing) practice on Hendersonville Rd." });
add("pediatric-hearing", { id: "wnc-audiology", n: "WNC Audiology (Asheland Ave)", sec: "VI",
  needs: ["III:*", "III:2a", "X:*", "X:6"], d: "A local audiology (hearing testing) practice on Asheland Ave." });

/* legal */
extend("endaya-law", { w: "endayalaw.com", needs: ["VIII:*", "VIII:16a", "X:*", "X:3"],
  d: "Bilingual law office for domestic violence, family law and immigration, with fees indexed to income for working families (roughly $19,500 to $65,000 for one person, up to about $130,000 for a family of four). Text or WhatsApp." });
add("sliding-scale-legal-representation-nc-legal", { id: "north-carolina-legal-services", n: "North Carolina Legal Services (sliding-scale lawyers)",
  sp: "⚪ Not listed - ask", needs: ["VIII:*", "VIII:16a", "X:*", "X:3"],
  d: "Sliding-scale legal representation: $160 an hour under 250% of the poverty line, $215 an hour under 400%." });
extend("colaborativa-la-milpa-cima", { d: "CIMA also runs immigration rapid response and Know Your Rights trainings." });

/* camps */
const CAMP = ["I:*", "I:11a", "IX:*", "IX:7a"];
add("neurodiverse-friendly-camps-lakey-gap-tall-t", { id: "camp-lakey-gap", n: "Camp Lakey Gap: overnight camp for autistic campers (Black Mountain)",
  w: "camplakeygap.org", needs: CAMP,
  d: "A week-long overnight camp for autistic campers of all ages at Christmount in Black Mountain, with 1:1 or 1:2 staff. 2026 sessions ran June 14 to July 31 at $2,400 a session." });
add("neurodiverse-friendly-camps-lakey-gap-tall-t", { id: "talisman-camps", n: "Talisman Camps (neurodiverse children and teens)", needs: CAMP,
  d: "Camps for neurodiverse children and teens." });
add("neurodiverse-friendly-camps-lakey-gap-tall-t", { id: "connect-program-hendersonville", n: "Connect Program: summer social-skills camp (Hendersonville, ages 6-19)", needs: CAMP,
  d: "A summer social-skills camp in Hendersonville for ages 6 to 19." });
add("neurodiverse-friendly-camps-lakey-gap-tall-t", { id: "full-spectrum-farms", n: "Full Spectrum Farms (Sylva)", needs: ["IX:*", "IX:7a"],
  d: "A 34-acre farm community in Sylva for autistic people." });
add("neurodiverse-friendly-camps-lakey-gap-tall-t", { id: "osega-sensory-friendly-gymnastics", n: "OSEGA sensory-friendly gymnastics (Fletcher)", needs: CAMP,
  d: "Sensory-friendly gymnastics classes in Fletcher." });
add("neurodiverse-friendly-camps-lakey-gap-tall-t", { id: "blue-ridge-treks", n: "Blue Ridge Treks: therapy-informed outdoor wellness", needs: ["IX:*", "IX:7a"],
  d: "Therapy-informed outdoor wellness programs." });

/* foster and kinship closets */
const CLOSET = ["VIII:*", "VIII:12a"];
add("foster-and-kinship-closets-giving-tree-foste", { id: "giving-tree-of-wnc", n: "Giving Tree of WNC (foster and kinship closet)", needs: CLOSET,
  d: "A closet of free clothing and items for foster and kinship families." });
add("foster-and-kinship-closets-giving-tree-foste", { id: "foster-pantry", n: "Foster Pantry (foster and kinship families)", needs: CLOSET,
  d: "Free clothing and items for foster and kinship families." });
add("foster-and-kinship-closets-giving-tree-foste", { id: "kaylees-closet", n: "Kaylee's Closet (foster and kinship families)", needs: CLOSET,
  d: "A closet of free clothing and items for foster and kinship families." });
add("foster-and-kinship-closets-giving-tree-foste", { id: "buncombe-hhs-foster-closet", n: "Buncombe HHS Foster Closet and Holiday Wishes (children in foster care)",
  needs: [...CLOSET, "VIII:10a"],
  d: "Buncombe County HHS keeps a Foster Closet of free clothing and items for children in foster care. Each year it also runs Holiday Wishes: children in foster care and young adults in extended foster care submit wish lists that community members sponsor (the winter guide gives Nov 10-30, 2026).",
  note: "Ask the child's social worker for either one." });

list.push(...added);

/* the lists go; old links open the most useful provider */
const GONE = {
  "additional-testing-providers-create-roots-ps": "create-testing-center",
  "harm-reduction-wncap-the-steady-collective-h": "the-steady-collective",
  "lactation-support-asheville-lactation-consul": "asheville-lactation-consulting",
  "autism-experienced-dentists-community-recomm": "great-smiles-pediatric-dentistry-orthodontic",
  "pediatric-dentists-worth-the-drive-flossy-mo": "abc-dental-center-hendersonville",
  "pediatricians-community-recommended-list": "blue-sky-pediatrics",
  "immigration-legal-services-pisgah-legal-cath": "catholic-charities",
  "sliding-scale-legal-representation-nc-legal": "endaya-law",
  "neurodiverse-friendly-camps-lakey-gap-tall-t": "camp-lakey-gap",
  "foster-and-kinship-closets-giving-tree-foste": "buncombe-hhs-foster-closet",
};
for (const [gone, kept] of Object.entries(GONE)) { byId(gone); byId(kept); }
list = list.filter((r) => !GONE[r.id]);
const prior = res.file.meta.merged || {};
for (const [a, b] of Object.entries(prior)) if (GONE[b]) prior[a] = GONE[b];
res.file.meta.merged = { ...prior, ...GONE };
res.file.resources = list;
res.file.meta.count = list.length;
res.file.meta.sources.push("Provider lists split 30 Nov 2026: one listing per provider for testing, harm reduction, lactation, dentists, pediatricians, audiology, camps and foster closets (see scripts/apply-split-provider-lists-2026-11-30.mjs)");
if (DASH.test(JSON.stringify(list))) throw new Error("dash in resources");
save(res);

const ev = load("events.json");
let moved = 0;
for (const e of ev.file.events) if (e.rid && GONE[e.rid]) { e.rid = GONE[e.rid]; moved++; }
save(ev);

const cl = load("changelog.json");
cl.file.groups.find((g) => g.id === "added").entries.unshift({ date: "Nov 30 2026",
  what: "One listing per provider: dentists, pediatricians, camps and more",
  detail: `${added.length} providers that were crammed into ${Object.keys(GONE).length} lists now have their own listings: testing (CReATE, Roots Psychology), harm reduction (The Steady Collective, Holler), Asheville Lactation Consulting, dentists (Flossy Mountain, ABC Dental, Dr. Campbell, Black Orthodontics), pediatricians, local audiology, neurodiverse-friendly camps (Camp Lakey Gap and others) and foster and kinship closets. Where a provider already had a listing, the list's detail went there.`,
  source: "scripts/apply-split-provider-lists-2026-11-30.mjs" });
save(cl);
console.log(`added ${added.length} listings; retired ${Object.keys(GONE).length} lists; ${moved} events relinked; ${list.length} listings now`);
