/*
 * Validates data/ before you commit an edited export. The workflow in the
 * README is "download the JSON, drop it in, commit" -- this is what catches a
 * truncated download or a hand-edit that broke a reference.
 *
 *   npm run check
 */
import { readFileSync, readdirSync, statSync } from "node:fs";

const read = (f) => JSON.parse(readFileSync(new URL(`../data/${f}`, import.meta.url), "utf8"));
const problems = [];
const note = (m) => problems.push(m);

const resources = read("resources.json");
const sniff = read("sniff.json");
const people = read("point-people.json");
const cra = read("community-resource-assessment.json");
const changelog = read("changelog.json");
const food = read("food-by-day.json");
const events = read("events.json");
const calendar = read("calendar.json");
const geo = read("geo.json");

const sectionIds = new Set(sniff.sections.map((s) => s.id));
const needKeys = new Set(sniff.needs.map((n) => n.key));

/* resources */
const seen = new Set();
for (const r of resources.resources) {
  if (!r.id) note(`resource with no id: ${r.n}`);
  if (seen.has(r.id)) note(`duplicate resource id: ${r.id}`);
  seen.add(r.id);
  if (!r.n) note(`resource ${r.id} has no name`);
  if (!sectionIds.has(r.sec)) note(`resource ${r.id} has unknown section "${r.sec}"`);
  if (!r.src) note(`resource ${r.id} has no src -- every fact needs a provenance`);
  for (const k of r.needs || []) {
    // "I:*" style wildcards point at a whole section rather than one question
    if (k.endsWith(":*")) {
      if (!sectionIds.has(k.slice(0, -2))) note(`resource ${r.id} wildcard "${k}" has no section`);
    } else if (!needKeys.has(k)) {
      note(`resource ${r.id} references unknown SNIFF question "${k}"`);
    }
  }
}

/* Fields that hold the wrong kind of thing (30 Nov 2026: an IEP guide showed
   "NCDPI dispute resolution 984-236-2550. Free at every step" as its hours,
   and listings combined two programs because a workbook cell was split in the
   wrong place). See scripts/apply-listing-cleanup-2026-11-30.mjs. */
const PHONE_IN = /(?:\(\d{3}\)|\b\d{3})[\s.-]\d{3}[\s.-]\d{4}\b/;
const HOURSISH = /\b(\d{1,2}(:\d\d)?\s?(am|pm)|noon|midnight|24\/7|mon|tue|wed|thu|fri|sat|sun|daily|weekdays?|weekends?|monthly|weekly|twice|appointment|any ?time|hours|season|nov|dec|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|school days|when called|varies|vary|open|closed|dawn|dusk|dispatch|year|week)\w*/i;
for (const r of resources.resources) {
  const d = r.d || "", h = r.h || "", a = r.a || "";
  if (/^(and|or|plus)\s/i.test(d) || /^[,;]/.test(d)) note(`resource ${r.id}: write-up starts mid-sentence ("${d.slice(0, 40)}"), likely two programs in one listing`);
  if (/^\([^()]*\):/.test(d)) note(`resource ${r.id}: write-up starts with a cut-off "(...):" from the workbook`);
  if (/\((see|ver)\s+(part\s+)?\d+(\.\d+)?[^)]*\)/i.test(`${d} ${r.note || ""}`)) note(`resource ${r.id}: points at a workbook section ("see Part ..."), which the app does not have`);
  if (h && !HOURSISH.test(h)) note(`resource ${r.id}: hours field has no days or times ("${h.slice(0, 50)}")`);
  if (h && PHONE_IN.test(h) && h.split(PHONE_IN).length > 2) note(`resource ${r.id}: hours field holds phone numbers ("${h.slice(0, 50)}")`);
  if (/^(referral|apply|call|ask|start|confirm|see)\b/i.test(a)) note(`resource ${r.id}: address field holds an instruction ("${a.slice(0, 50)}")`);
}

/* food schedule */
for (const d of food.days) {
  if (!d.sites.length) note(`food day ${d.day} has no sites`);
  for (const s of d.sites) if (!s.place) note(`a site on ${d.day} has no name`);
}

/* events: the Events tab sorts on these dates, so a typo would file an
   event under the wrong day rather than fail anywhere you would see it */
const KINDS = new Set(["event", "deadline", "signup"]);
const isDay = (s) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s || "")) return false;
  const d = new Date(s + "T00:00:00Z");
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
};
const eventIds = new Set();
for (const e of events.events) {
  if (!e.id) note(`event with no id: ${e.what}`);
  if (eventIds.has(e.id)) note(`duplicate event id: ${e.id}`);
  eventIds.add(e.id);
  if (!e.what) note(`event ${e.id} has no title`);
  if (!isDay(e.date)) note(`event ${e.id} has date "${e.date}", not a real YYYY-MM-DD day`);
  if (e.end !== undefined && !(isDay(e.end) && e.end >= e.date)) {
    note(`event ${e.id} has end "${e.end}", not a real day on or after its date`);
  }
  if (!KINDS.has(e.kind)) note(`event ${e.id} has unknown kind "${e.kind}"`);
  if (e.tags !== undefined && !Array.isArray(e.tags)) note(`event ${e.id} has tags that are not a list`);
  if (!e.src) note(`event ${e.id} has no src: every event needs a provenance`);
  if (e.rid && !seen.has(e.rid)) note(`event ${e.id} links to unknown resource "${e.rid}"`);
}

/* filing: the needs that build the curated pages (need tiles and the
   development and autism folders) must be backed by the listing's own words.
   Most tags came unreviewed from the workbook, and some were keyword-made
   ("HIV testing" filed under developmental assessment), so a tag here with
   nothing in the name or write-up to support it is treated as a mistake. */
const EVIDENCE = {
  "I:1a": /screen|ASQ|milestone|develop|early intervention|CDSA|pediatric|evals?\b/i,
  "I:2a": /early intervention|CDSA|infant.toddler|birth (to|-) ?3|under (age )?3|IFSP|developmental (delay|evaluation)|therapeutic toddler/i,
  "I:3a": /school|IEP|exceptional children|special education|evaluat|Child Find|504/i,
  "I:5a": /evaluat|assessment|psycholog|developmental pediatric|diagnos|neuropsych|testing for|autism (testing|program)|ADHD|evals?\b/i,
  "I:6a": /home visit|nurse home|monitor|developmental screen|care management|CMARC|Healthy Families|Parents as Teachers|ASQ|CDSA|infant.toddler/i,
  "I:7a": /child ?care|preschool|pre-?k|head start|daycare|early learning|child development center/i,
  "II:1a": /behavio|mental health|emotional|infant mental|feelings|trauma|anxiety|social.emotional/i,
  "II:2a": /assess|evaluat|behavio|psycholog|diagnos|ASD|autism|evals?\b/i,
  "IX:1a": /autis|develop|milestone|worry|concern|early intervention|Child Find|screen|where to start|CDSA|infant.toddler/i,
  "IX:2a": /diagnos|evaluat|developmental pediatric|psycholog|testing|assessment|evals?\b|autism program/i,
  "IX:3a": /school|IEP|Child Find|exceptional children|evaluation/i,
  "IX:4a": /speech|occupational|\bOT\b|OTD|OTL|MOTR|feeding|SLP|physical therap|therapy|AAC|language/i,
  "IX:5a": /\bABA\b|behavio|applied behavior/i,
  "VII:2a": /counsel|therap|psycholog|mental health|EMDR|LCSW|LPC|clinician/i,
  "VII:7a": /domestic|violence|abuse|safe|DV|helpmate|protective order|50B|trafficking/i,
  "VIII:6a": /hous|rent|evict|shelter|homeless|landlord|section 8|mortgage|deposit|repair|homeowner|rebuild|mitigation/i,
  "VIII:7a": /shelter|homeless|overnight|code purple|bed|housing first/i,
  "VIII:14a": /utilit|heat|power|electric|gas|LIHEAP|CIP|duke|water bill|propane|energy|weatheriz|financial assistance/i,
  "VIII:16a": /legal|law|attorney|court|lawyer|immigra/i,
  "VIII:17a": /ride|transport|bus|transit|mobility|gas card|car|driv|van|trip/i,
};
/* every other section, checked 30 Nov 2026 (scripts/apply-filing-review-all-2026-11-30.mjs) */
Object.assign(EVIDENCE, {
  "I:4a": /special education|IEP|exceptional children|EC services|504|inclusion|developmental day/i,
  "I:8a": /playgroup|play group|play and learn|story ?time|play time|parent.child|meet other/i,
  "I:9a": /family (resource )?cent|community cent|drop.in|library|resource center|family center/i,
  "I:10a": /after.?school|out.of.school|tutor|youth program|boys (&|and) girls|club/i,
  "I:11a": /camp|recreation|sport|summer|swim|museum|park|class|program|arts|nature|play/i,
  "II:3a": /consult|teacher|classroom|childcare|child care|school|educator/i,
  "II:4a": /classroom|day treatment|therapeutic (preschool|classroom|toddler)|school/i,
  "II:5a": /parent.child|play|parenting|support group|PCIT|Circle of Security|Triple P|group/i,
  "II:6a": /home.based|in.home|intensive in.home|home visit|family preservation|MST|IIH|at home/i,
  "II:7a": /mental health|therap|counsel|clinic|behavioral health|psychiat|psycholog/i,
  "II:8a": /communit|clinic|school.based|early care|family cent|childcare|mental health|therap/i,
  "II:9a": /psychiat|medication|PMHNP|prescri/i,
  "III:1a": /pediatric|doctor|primary care|clinic|health cent|physician|well.child|medical home|FQHC/i,
  "III:2a": /specialist|specialty|cardio|neuro|audiolog|hospital|surgery|developmental.behavioral|genetic|orthop|ENT|ophthalm|hearing|vision|eye|endocrin|GI\b|pulmon|allerg/i,
  "III:3a": /dent|teeth|oral|orthodon/i,
  "III:4a": /nutrition|WIC|food|feed|growth|diet|lactation|breastfeed|formula|meal/i,
  "III:5a": /insurance|medicaid|health choice|CHIP|marketplace|enroll|ACA|coverage|navigator/i,
  "III:6a": /nurse|home health|visit/i,
  "IV:1a": /call|line|phone|211|referral|helpline|information/i,
  "IV:2a": /phone|line|call|text|warmline|helpline|telehealth|virtual/i,
  "IV:3a": /home visit|home.based|in.home|at home|coach|parenting help|nurse/i,
  "IV:4a": /parent|support group|class|education|group|workshop|training/i,
  "IV:5a": /resource cent|family cent|parent cent|support cent|family resource|parent support/i,
  "IV:6a": /respite|break|childcare|child care|drop.?off|sitter|night out|camp|overnight/i,
  "IV:7a": /drop.in|playgroup|meet other|families|community cent|play|library|gather/i,
  "V:1a": /GED|high school|HiSET|equivalency|diploma|adult basic/i,
  "V:2a": /ESL|English|ESOL|language class/i,
  "V:3a": /computer|digital|tech|laptop|internet|device/i,
  "V:4a": /job|train|career|apprentice|workforce|certif|vocational|employment|skills/i,
  "V:5a": /literacy|read|write|tutor/i,
  "V:6a": /citizenship|immigra|residency|green card|DACA|TPS|naturaliz|legal/i,
  "V:7a": /college|technical|A-B Tech|community college|tuition|scholarship|university|degree|course|training/i,
  "V:8a": /job|employ|career|work|hiring|resume|workforce/i,
  "VI:1a": /doctor|clinic|primary care|medical|health cent|physician|FQHC|urgent|hospital|free clinic|care\b/i,
  "VI:2a": /specialist|specialty|audiolog|hospital|surgery|dental|cardio|neuro|hearing|vision/i,
  "VI:3a": /prenatal|pregnan|OB|midwi|doula|birth|maternal|maternity/i,
  "VI:4a": /insurance|medicaid|coverage|marketplace|enroll|ACA|navigator|health plan/i,
  "VII:1a": /evaluat|assess|mental health|counsel|therap|psych|intake|screen/i,
  "VII:3a": /psychiat|medication|PMHNP|prescri|MAT|buprenorphine|suboxone/i,
  "VII:4a": /group|support group|circle|peer|class/i,
  "VII:5a": /couple|marital|family (therapy|counsel)|family|relationship/i,
  "VII:6a": /substance|recovery|addiction|alcohol|drug|opioid|MAT|detox|harm reduction|naloxone|narcan|sober|treatment/i,
  "VIII:1a": /TANF|work first|cash|financial|money|emergency assistance|benefit|DSS|crisis/i,
  "VIII:2a": /SSI|disability|social security|SSDI/i,
  "VIII:3a": /SNAP|food stamp|food and nutrition|FNS|EBT|DSS|benefit/i,
  "VIII:4a": /WIC/i,
  "VIII:5a": /pantry|food|meal|groceries|market|fridge/i,
  "VIII:8a": /domestic|violence|DV|shelter|safe|abuse|helpmate/i,
  "VIII:9a": /child ?care|subsid|voucher|pre-?k|head start|scholarship|smart start/i,
  "VIII:10a": /toy|book|gift|christmas|holiday|library|read/i,
  "VIII:11a": /car seat|crib|stroller|equipment|gear|baby item|pack.?n.?play|furniture|bed/i,
  "VIII:12a": /cloth|coat|shoe|closet|free store|uniform|wear/i,
  "VIII:13a": /furniture|appliance|household|home suppl|bed|mattress|kitchen|free store|habitat restore|supplies/i,
  "VIII:15a": /immigra|citizenship|DACA|TPS|green card|asylum|refugee|newcomer|visa|legal/i,
  "VIII:18a": /interpret|translat|spanish|bilingual|language|ASL/i,
  "X:1": /211|call|line|helpline|navigator|where to start/i,
  "X:2": /pregnan|prenatal|birth|postpartum|doula|mother|mom|maternal|baby|infant|lactation|breastfeed|newborn|WIC/i,
  "X:3": /legal|law|attorney|court|lawyer/i,
  "X:4": /money|benefit|tax|financ|bank|credit|cash|SSI|budget|income|EITC|VITA|bill/i,
  "X:5": /phone|internet|device|laptop|lifeline|broadband|wifi|computer|hotspot|tablet/i,
  "X:6": /deaf|hard of hearing|ASL|sign language|hearing|captio|relay|interpreter/i,
  "X:7": /disabilit|advoca|SSI|rights|ADA|IEP|special needs|I\/DD/i,
  "X:8": /black|african|BIPOC|people of color|melanin/i,
  "X:9": /LGBT|queer|trans|gay|lesbian|pride|gender|nonbinary/i,
  "X:10": /immigra|refugee|newcomer|spanish|latin|hispan|ESL|asylum|international/i,
});
/* tags a person reviewed and kept although the listing does not use the
   words above (30 Nov 2026), as "id need" */
const REVIEWED = new Set([
  "summer-meals-for-kids-sun-bucks-120-child VIII:3a", "caiyalynn-burrell-child-crisis-center II:9a", "community-paramedics-mcot III:6a",
  "community-paramedics-mcot VII:6a", "rha-24-7-walk-in-crisis-behavioral-health-ur VII:1a", "12-baskets-cafe I:9a",
  "12-baskets-cafe IV:7a", "haywood-street-congregation-downtown-welcome I:9a", "haywood-street-congregation-downtown-welcome IV:7a",
  "project-comfort VIII:13a", "colaborativa-la-milpa-cima VIII:15a", "eblen-charities-helene-rebuilding-and-rental VIII:1a",
  "salvation-army-rent-assistance VIII:1a", "swannanoa-valley-christian-ministry VIII:1a", "wnc-repair-cafe VIII:13a",
  "wncap VI:1a", "smile-starters III:3a", "access-family-services II:7a",
  "circle-of-security IV:3a", "family-support-network-of-wnc IV:2a", "family-support-network-of-wnc IV:5a",
  "project-cara-mahec II:8a", "rha-child-first II:7a", "wings-of-flight-center-for-change VII:1a",
  "ywca-motherlove II:5a", "carolina-pediatric-therapy-east-asheville III:2a", "carolina-pediatric-therapy-safe-and-sound-pr II:6a",
  "buncombe-county-kinship-support-group IV:6a", "blue-ridge-healthy-families X:2", "books-alive-with-ms-ann I:8a",
  "amerihealth-caritas-nc VI:4a", "bilingual-birdies I:8a", "my-daddy-taught-me-that IV:4a",
  "buncombe-partnership-for-children IV:5a", "sand-hill-kitchen-bagged-lunches VIII:5a", "period-pantry-locations VIII:13a",
  "community-closet-murphy-oakley VIII:13a", "barnard-supply-hub-marshall VIII:5a", "black-mountain-counseling-center VII:5a",
  "swain-county-health-department VI:1a", "swain-county-health-department III:1a", "beacon-community-center-english-class X:10",
  "buncombe-library-wifi X:5",
  "the-little-gym-parent-survival-nights I:11a", "angel-s-watch IV:6a", "asheville-city-schools I:4a",
  "autism-society-of-nc IV:5a", "buncombe-county-schools I:4a", "dr-melissa-thingvoll-developmental-pediatric II:9a",
  "hands-voices-nc-guide-by-your-side X:6", "the-arc-of-buncombe-county IV:5a", "vaya-health X:7",
  "vaya-health VII:6a", "vaya-health X:1", "we-rock-the-spectrum I:8a",
  "weighted-blankets-project-linus VIII:11a", "a-b-tech V:4a", "ecac IV:5a",
  "literacy-together V:2a", "fostering-the-family IV:5a", "nc-kinship-relative-care IV:5a",
  "faithaction-id VIII:15a", "eblen-charities VIII:12a", "eblen-charities VIII:1a",
  "cula-labor-advocacy X:4", "just-economics-wnc X:4", "mountain-bizworks V:4a",
  "mountain-bizworks X:4", "12-baskets-tech-help-tuesdays I:9a", "beloved-asheville-asheville-in-black-and-kid VIII:5a",
  "building-bridges-of-asheville X:8", "cula-centro-unido-latino-americano V:8a", "pflag-asheville X:9",
  "shiloh-community-association X:8", "ymi-cultural-center I:9a", "family-resource-center-at-emma II:8a",
  "family-resource-center-at-emma IV:7a", "family-resource-center-at-emma X:1", "findhelp-org IV:1a",
  "findhelp-org X:1", "hora-del-cuento-bilingue I:8a", "wnc-community-health-services III:1a",
  "wnc-community-health-services VI:1a",
]);
const SVCS = new Set(["speech", "ot", "feeding"]);
for (const r of resources.resources) {
  const text = [r.n, r.d, r.note, r.h, r.t].join(" ");
  for (const k of r.needs || []) {
    if (EVIDENCE[k] && !EVIDENCE[k].test(text) && !REVIEWED.has(`${r.id} ${k}`)) note(`resource ${r.id} is filed under ${k} but nothing in it says so: check the tag`);
  }
  for (const s of r.svc || []) if (!SVCS.has(s)) note(`resource ${r.id} has unknown service tag "${s}"`);
  if (r.until !== undefined && !isDay(r.until)) note(`resource ${r.id} has until "${r.until}", not a real YYYY-MM-DD day`);
  /* a listing that names several providers must say whose number is whose */
  if (/:\s*[^:]+,|\bproviders\b/i.test(r.n) && r.ph) {
    const nums = r.ph.split(/\s*\/\s*/);
    if (nums.length > 1 && nums.some((x) => !/\(.+\)/.test(x))) note(`resource ${r.id} lists several providers but a number does not say whose it is: ${r.ph}`);
  }
}

/* plain punctuation: no long dashes anywhere in data/, the house style, so a
   fresh import or hand edit that brings them back is caught */
{
  const LONG = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");
  for (const f of readdirSync(new URL("../data/", import.meta.url)).filter((x) => x.endsWith(".json"))) {
    const text = readFileSync(new URL(`../data/${f}`, import.meta.url), "utf8");
    if (LONG.test(text)) {
      const n = text.split("\n").filter((l) => LONG.test(l)).length;
      note(`data/${f} has ${n} line(s) with a long dash: use a hyphen for ranges, a colon or comma in text`);
    }
  }
}

/* flyers: every picture an event names is in public/flyers, small enough
   for a phone on a slow connection, and every file there is used, so the
   folder does not fill with flyers nothing shows */
const FLYERS = new URL("../public/flyers/", import.meta.url);
const jpegSize = (buf) => {
  for (let i = 2; i < buf.length - 9;) {
    if (buf[i] !== 0xFF) { i++; continue; }
    const m = buf[i + 1];
    if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) return { w: buf.readUInt16BE(i + 7), h: buf.readUInt16BE(i + 5) };
    i += 2 + buf.readUInt16BE(i + 2);
  }
  return null;
};
const flyerFiles = new Set(readdirSync(FLYERS).filter((f) => !f.startsWith(".")));
const flyersUsed = new Set();
const checkFlyers = (e) => {
  if (e.img === undefined) return;
  if (!Array.isArray(e.img) || !e.img.length) { note(`${e.id} has img that is not a list of flyers`); return; }
  for (const x of e.img) {
    const name = typeof x?.f === "string" && x.f.startsWith("flyers/") ? x.f.slice(7) : "";
    if (!name || name.includes("/")) { note(`${e.id} has a flyer "${x?.f}" outside flyers/`); continue; }
    if (!flyerFiles.has(name)) { note(`${e.id} names flyer ${x.f}, which is not in public/flyers`); continue; }
    if (!/\.(jpe?g|png|webp)$/i.test(name)) note(`flyer ${x.f} is not a jpg, png or webp`);
    if (x.label !== undefined && typeof x.label !== "string") note(`${e.id} flyer ${x.f} has a label that is not text`);
    if (!(Number.isInteger(x.w) && x.w > 0 && Number.isInteger(x.h) && x.h > 0)) note(`${e.id} flyer ${x.f} needs its size in pixels as w and h`);
    else if (/\.jpe?g$/i.test(name)) {
      const size = jpegSize(readFileSync(new URL(name, FLYERS)));
      if (!size || size.w !== x.w || size.h !== x.h) note(`${e.id} flyer ${x.f} says ${x.w}x${x.h} but the file is ${size ? size.w + "x" + size.h : "unreadable"}`);
    }
    flyersUsed.add(name);
  }
};
for (const e of events.events) checkFlyers(e);
for (const r of resources.resources) checkFlyers(r);
for (const e of calendar.events) checkFlyers(e);
for (const f of flyerFiles) {
  if (!flyersUsed.has(f)) note(`public/flyers/${f} is not used by any event`);
  else if (statSync(new URL(f, FLYERS)).size > 450 * 1024) note(`public/flyers/${f} is over 450 KB: shrink it`);
}

/* the Public Edition calendar: the same rules, plus its own window and
   labels. Its src is built from org and status, so org and status are what
   every entry has to carry instead. */
const STATUSES = new Set(["library", "organizer", "recheck", "season"]);
const FITS = new Set(["family", "caregiver", "general"]);
const AGES = new Set(["baby", "toddler", "preschool", "school", "teen", "adult"]);
const { from, to } = calendar.meta;
if (!isDay(from) || !isDay(to)) note(`calendar.json meta needs a real from and to day`);
for (const e of calendar.events) {
  if (!e.id) note(`calendar event with no id: ${e.what}`);
  if (eventIds.has(e.id)) note(`duplicate event id across events.json and calendar.json: ${e.id}`);
  eventIds.add(e.id);
  if (!e.what) note(`calendar event ${e.id} has no title`);
  if (!isDay(e.date)) note(`calendar event ${e.id} has date "${e.date}", not a real YYYY-MM-DD day`);
  else if (e.date < from || e.date > to) note(`calendar event ${e.id} on ${e.date} is outside ${from} to ${to}`);
  if (e.end !== undefined && !(isDay(e.end) && e.end >= e.date)) {
    note(`calendar event ${e.id} has end "${e.end}", not a real day on or after its date`);
  }
  if (!KINDS.has(e.kind)) note(`calendar event ${e.id} has unknown kind "${e.kind}"`);
  if (e.tags !== undefined && !Array.isArray(e.tags)) note(`calendar event ${e.id} has tags that are not a list`);
  if (!e.org) note(`calendar event ${e.id} has no org`);
  if (!STATUSES.has(e.status)) note(`calendar event ${e.id} has unknown status "${e.status}"`);
  if (!FITS.has(e.fit)) note(`calendar event ${e.id} has unknown fit "${e.fit}"`);
  for (const a of e.ages || []) if (!AGES.has(a)) note(`calendar event ${e.id} has unknown age group "${a}"`);
  if (!e.w) note(`calendar event ${e.id} has no link to its listing`);
  if (e.rid && !seen.has(e.rid)) note(`calendar event ${e.id} links to unknown resource "${e.rid}"`);
}
for (const s of calendar.series) {
  if (!s.org || !s.what || !s.note) note(`calendar series "${s.what}" needs org, what and its verification note`);
  for (const k of ["first", "last"]) if (s[k] !== undefined && !isDay(s[k])) note(`calendar series "${s.what}" has ${k} "${s[k]}", not a real day`);
  if (s.rid && !seen.has(s.rid)) note(`calendar series "${s.what}" links to unknown resource "${s.rid}"`);
}
for (const w of calendar.watch) {
  if (!w.org || !w.what || !w.status) note(`calendar lead "${w.what}" needs org, what and its announcement status`);
  if (w.rid && !seen.has(w.rid)) note(`calendar lead "${w.what}" links to unknown resource "${w.rid}"`);
}
for (const c of calendar.calendars) if (!c.org || !c.w) note(`monitored calendar "${c.org}" needs org and a link`);

/* people */
const pnames = new Set();
for (const p of people.people) {
  if (!p.n) note("a point person has no name");
  if (pnames.has(p.n)) note(`duplicate point person: ${p.n}`);
  pnames.add(p.n);
}

/* assessment rows */
for (const row of cra.rows) {
  if (!cra.sections.some((s) => s.id === row.section)) {
    note(`assessment row ${row.id} has unknown section "${row.section}"`);
  }
  for (const k of row.needs || []) {
    if (!k.endsWith(":*") && !needKeys.has(k)) {
      note(`assessment row ${row.id} references unknown SNIFF question "${k}"`);
    }
  }
}

const counts = {
  resources: resources.resources.length,
  "SNIFF questions": sniff.needs.length,
  sections: sniff.sections.length,
  "point people": people.people.length,
  "assessment rows": cra.rows.length,
  "changelog entries": changelog.groups.reduce((n, g) => n + g.entries.length, 0),
  "food schedule rows": food.days.reduce((n, d) => n + d.sites.length, 0),
  events: events.events.length,
  "calendar events": calendar.events.length,
  "calendar series": calendar.series.length,
};
for (const [k, v] of Object.entries(counts)) console.log(`${String(v).padStart(5)}  ${k}`);

if (problems.length) {
  console.error(`\n${problems.length} problem(s):`);
  for (const p of problems.slice(0, 40)) console.error("  " + p);
  /* map coordinates (scripts/map.mjs): each belongs to a listing, inside WNC */
{
  const ids = new Set(resources.resources.map((r) => r.id));
  for (const [id, g] of Object.entries(geo.places)) {
    if (!ids.has(id)) note(`geo.json: ${id} is not a listing (merged or renamed? move its point)`);
    if (!(g.lat > 34.9 && g.lat < 36.6 && g.lon > -84.4 && g.lon < -81.0)) note(`geo.json: ${id} is outside western NC (${g.lat}, ${g.lon})`);
  }
}

if (problems.length > 40) console.error(`  ...and ${problems.length - 40} more`);
  process.exit(1);
}
console.log("\ndata/ is consistent");
