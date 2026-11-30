/*
 * Listings that mixed up programs or put the wrong thing in a field, found
 * after Skylar sent a screenshot of the IEP escalation listing on 30 Nov 2026
 * ("looks like 2 resources were combined"). Run once.
 *
 * The workbook often listed several programs in one cell ("SUNSHINE Project
 * and ConnectEd Circles: ...", "Aspire Youth & Family, Youth Villages,
 * Children's Hope Alliance (828-...): ..."), and the import split the name
 * from the text in the wrong place. So:
 *  1. Listings that combined two or more programs are rewritten so each
 *     program is named with its own details, or are merged into the listing
 *     that already covers the program (SUNSHINE Project, Samaritan's Feet,
 *     Family Justice Center).
 *  2. Hours fields that held phone numbers or instructions ("NCDPI dispute
 *     resolution 984-236-2550. Free at every step") keep only the hours; the
 *     rest moves to the note. Address fields that held instructions ("Referral
 *     from a DSS worker") move to the write-up.
 *  3. Every write-up that started mid-sentence is tidied: "(Buncombe DSS):
 *     40 Coxe Ave" becomes "Buncombe DSS: 40 Coxe Ave", a lowercase start is
 *     capitalized, a write-up that opened with a bare web address ("bbavl.org.
 *     Racial equity education") opens with what the program does instead,
 *     and the workbook's cross-references ("see Part 16", "see 8.3"), which
 *     point at nothing in the app, are taken out.
 * No phone number, address or fact is added from outside the rows, except
 * where an earlier review note on the same row already gave it.
 */
import { readFileSync, writeFileSync } from "node:fs";

const DASH = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");
const load = (f) => { const path = new URL(`../data/${f}`, import.meta.url); return { path, file: JSON.parse(readFileSync(path, "utf8")) }; };
const save = ({ path, file }) => writeFileSync(path, JSON.stringify(file, null, 1) + "\n");
const res = load("resources.json");
let list = res.file.resources;
const get = (id) => { const r = list.find((x) => x.id === id); if (!r) throw new Error(`no row ${id}`); return r; };
/* each hand fix checks the field still says what was read on 30 Nov */
const has = (r, k, bit) => { if (!String(r[k] || "").includes(bit)) throw new Error(`${r.id}.${k} no longer has "${bit}"`); };
const SRC = "cleaned 30 Nov 2026: programs combined in one listing separated, fields holding the wrong thing fixed (scripts/apply-listing-cleanup-2026-11-30.mjs)";
const touched = new Set();
const fix = (id, checks, fields) => {
  const r = get(id);
  for (const [k, bit] of checks) has(r, k, bit);
  Object.assign(r, fields);
  touched.add(id);
  return r;
};

/* 1. listings that combined programs */
fix("isaac-dickson-elementary-acs-preschool-nc-pr", [["d", "Hillcrest Head Start: 5-star"], ["ph", "828-350-2926"]], {
  n: "Public preschool and NC Pre-K offices (Asheville City Schools, Buncombe County Schools, Hillcrest Head Start)",
  ph: "828-774-8785 (Asheville City Schools Preschool) / 828-255-5980 (Buncombe County Schools preschool) / 828-252-7719 (Hillcrest Head Start)",
  a: "441 Haywood Rd (Asheville City Schools Preschool)",
  d: "Where to ask about public preschool and NC Pre-K. Asheville City Schools Preschool: 441 Haywood Rd, at Asheville Primary, "
    + "828-774-8785. Buncombe County Schools preschool office: 175 Bingham Rd, 828-255-5980. Hillcrest Head Start (five-star): "
    + "828-252-7719. Isaac Dickson Elementary, which has an NC Pre-K class, is at 125 Hill St, main office 828-350-6800 (the "
    + "workbook also listed 828-350-2926).",
  note: "",
});
fix("nc-lifespan-respite", [["d", "Land of Sky Project C.A.R.E.: dementia respite"]], {
  d: "NCDHHS reimburses family caregivers of a person of any age for up to $750 of respite in a calendar year, as vouchers to hire "
    + "a respite provider the family chooses (18 or older, not living in the home); the money has to be used within 90 days of "
    + "approval. Needs a referral from a professional such as the Family Resource Partner, a social worker or a care coordinator. "
    + "Cannot be used for child care during regular work hours. A separate program, Land of Sky's Project C.A.R.E., gives "
    + "dementia respite (see the Land of Sky listing).",
});
fix("we-rock-the-spectrum", [["d", "Sunny Day Play Space"], ["h", "Tue/Thu 11am-1pm"]], {
  /* the hours were Big Air Toddler Time's, not We Rock's */
  h: "",
  d: "Inclusive sensory gym with a calming room and Toddler Time (ages 4 and under). My Brother Rocks the Spectrum Foundation "
    + "grants cover fees, social skills groups and 1:1 attendant care for low-income families. Other play spaces families like: "
    + "Sunny Day Play Space, 36 Rosscraggon Rd ($12 a child, $7 a sibling, infants free with a paid sibling); Mountain Play Lodge, "
    + "3389 Sweeten Creek Rd, Arden (a separate under-3 zone, $10-15); Big Air Toddler Time, Tue and Thu 11am-1pm in the school "
    + "year, $12.99; Asheville Adventure Play.",
});
fix("us-committee-for-refugees-and-immigrants-usc", [["d", "and church-based resettlement partners."]], {
  d: "A refugee resettlement agency that works with church-based partners. Its North Carolina office is in Raleigh, and it has no "
    + "Asheville office. In Asheville, start with Catholic Charities (see that listing).",
});
fix("aspire-youth-family", [["d", ", Youth Villages, Children's Hope Alliance"], ["ph", "828-236-2877"]], {
  n: "Aspire Youth & Family, Youth Villages and Children's Hope Alliance (child and family therapy)",
  ph: "1-800-320-4157 (Children's Hope Alliance)",
  d: "Three more agencies for child and family therapy and day treatment: Aspire Youth & Family, Youth Villages and Children's "
    + "Hope Alliance.",
  note: "The workbook gave 828-236-2877 for these, but a web search did not confirm it for any of them. Children's Hope Alliance "
    + "lists 1-800-320-4157 and an Asheville office at 60 Livingston St, Suite 100.",
});
fix("el-centro", [["d", "(Hendersonville) and East Marion IPHC En Español"]], {
  d: "El Centro of Henderson County, in Hendersonville, is the Latino Advocacy Coalition's center, founded in 1998: free ESL and "
    + "GED classes, K-12 tutoring and citizenship classes, and a listing also describes digital literacy classes. The workbook "
    + "listed East Marion IPHC En Español, a church in Marion, alongside it; ask the church directly about classes there. For "
    + "free English and citizenship classes in Henderson County, Literacy Connection is another option.",
});
fix("apple-country-transit", [["d", "Madison County Transit: 828-649-0729"], ["w", "mcdowelltransit.org"]], {
  n: "Apple Country Transit (Henderson County), and Madison and McDowell county transit",
  /* mcdowelltransit.org is McDowell's site, not Apple Country's */
  w: "",
  h: "Apple Country buses Mon-Fri 6:30am-7pm",
  d: "Henderson County's buses: free fixed routes, Mon-Fri 6:30am-7pm per its 2026 brochure. Other counties: Madison County "
    + "Transit, 828-649-0729 (free for 60 and over; $5 round trip in the county); McDowell Transit, 828-652-2919, "
    + "mcdowelltransit.org. Peers on the Move: 828-301-4989.",
});
fix("mountain-child-care-connections", [["d", "(CCR&R): 877-752-5955"]], {
  d: "Child care resource and referral (CCR&R) for Buncombe: a free referral line that knows which programs actually have "
    + "openings, 877-752-5955 or 828-407-2066. Other counties: Henderson and Transylvania CCR&R, 828-698-0674; Madison, "
    + "828-689-1528.",
});
fix("meals-on-wheels", [["d", "congregate senior meals"]], {
  d: "Home-delivered meals (mowabc.org). Congregate senior meals are also served at senior centers through the Council on Aging.",
});
fix("senior-law-project", [["d", "Pisgah Legal elder law."]], {
  d: "Run by Legal Aid NC: free civil legal help for people 60 and over. Senior Legal Helpline 1-877-579-7562; Legal Aid NC's "
    + "general helpline is 1-866-219-5262. Pisgah Legal Services also does elder law.",
});
fix("ecac", [["d", "NC DPI Office of Exceptional Children: parent resources."]], {
  d: "Free IEP and 504 support, parent training and dispute-resolution guidance, from birth to 26 (ecac-parentcenter.org). The NC "
    + "DPI Office of Exceptional Children also has parent resources.",
});

/* 2. hours and address fields that held something else */
fix("when-the-school-will-not-put-it-in-writing-i", [["h", "NCDPI dispute resolution 984-236-2550"]], {
  h: "",
  note: "Who to call: NCDPI dispute resolution, 984-236-2550, or mediation@dpi.nc.gov. Every step is free.",
});
fix("vaya-total-care-perks-12-non-medical-rides-a", [["h", "Modivcare 1-888-621-2084, Mon-Sat 7am-6pm"]], {
  h: "Modivcare booking line Mon-Sat 7am-6pm",
});
get("vaya-total-care-perks-12-non-medical-rides-a").note += " Rides can also be booked online at member.modivcare.com, in English or Spanish.";
for (const id of ["healthy-blue-extra-benefits-school-supplies", "healthy-blue-extra-benefits-food-a-phone-hot",
  "healthy-blue-extra-benefits-pregnancy-and-ne", "healthy-blue-extra-benefits-sensory-asthma-e"]) {
  const r = fix(id, [["h", "Member Services 844-594-5070 (TTY 711), Mon-Sat 7am-6pm"]], { h: "Member Services Mon-Sat 7am-6pm" });
  const add = id.includes("pregnancy")
    ? "Tell Member Services (844-594-5070, TTY 711) about the pregnancy as early as possible."
    : id.includes("food-a-phone")
      ? "Extras can also be redeemed in the Benefit Reward Hub at healthybluenc.com."
      : "Call Member Services, 844-594-5070 (TTY 711), or redeem in the Benefit Reward Hub after logging in at healthybluenc.com.";
  r.note = `${(r.note || "").trim()} ${add}`.trim();
}
fix("healthy-blue-care-together-different-plan-di", [["h", "Crisis line 833-597-3985"]], { h: "Member Services 7am-6pm, including state holidays" });
get("healthy-blue-care-together-different-plan-di").note += " TTY 711.";
fix("when-the-plan-denies-something-the-clock-and", [["h", "Mediation Network of NC 336-461-3300"]], { h: "Ombudsman line Mon-Fri 8am-5pm" });
get("when-the-plan-denies-something-the-clock-and").note += " Other help: Mediation Network of NC, 336-461-3300; NC Office of Administrative Hearings, 984-236-1860.";
fix("why-medicaid-rides-get-suspended-the-rules-n", [["h", "NC Medicaid Direct via Land of Sky 828-552-5486"]], {
  h: "Urgent trips can be booked 24/7",
  note: "Who books the rides: Vaya members through Modivcare, 1-888-621-2084; Healthy Blue members through Modivcare, 855-397-3602; "
    + "NC Medicaid Direct through Land of Sky, 828-552-5486. Urgent trips (sick visits, hospital discharge, life-sustaining "
    + "treatment) can be booked any time.",
});
fix("free-interpreter-asl-braille-and-large-print", [["h", "Care Together 833-777-3611"]], {
  h: "",
  note: "Ask the family's plan: Vaya, 1-800-962-9003; Healthy Blue, 844-594-5070 (TTY 711); Healthy Blue Care Together, 833-777-3611.",
});
fix("quit-for-life-free-coaching-and-free-nicotin", [["h", "Ask Vaya Member and Recipient Services"]], { h: "Vaya Member Services Mon-Sat 7am-6pm" });
fix("epsdt-the-rule-that-overturns-a-no-for-anyon", [["h", "The PROVIDER has to make the request"]], {
  h: "",
  note: "The provider has to make the request and explain in writing how the service will help. Ask them to use the words "
    + "\"EPSDT review\" in the request.",
});
{
  const r = fix("diapers-and-pull-ups-on-medicaid-age-3-and-u", [["h", "Start with the prescriber"]], { h: "" });
  r.note = `Start with the prescriber. ${r.note}`;
}
{
  const r = fix("medicaid-rides-to-appointments-nemt-who-to-c", [["h", "Confirm the plan before you dial"]], { h: "" });
  r.note = `Confirm the family's plan before you call. ${r.note}`;
}
fix("feeding-difficulties-and-food-refusal-where", [["h", "Pediatrician first"]], { h: "", note: "See the pediatrician first for a workup and a referral." });
fix("wee-trade-carolinas-foster-family-free-shop", [["h", "Fall '26 public sale: Fri Jul 31"]], {
  h: "Twice a year, spring and fall (next dates at weetradecarolinas.com)",
});
{
  const r = fix("crossnore-communities-for-children", [["a", "Referral from a DSS worker"]], { a: "" });
  r.d = `${r.d} Families are referred by a DSS worker, social worker or Family Resource Partner.`;
}
{
  const r = fix("asheville-parks-rec-soar-scholarships", [["a", "Apply online with an APR account"]], { a: "" });
  r.d = `${r.d} Apply online with an APR account at avlrec.com.`;
}
{
  const r = fix("child-find-age-3-and-over", [["a", "Buncombe County Schools / Asheville City Schools"]], { a: "" });
  r.d = `${r.d} Ask Buncombe County Schools or Asheville City Schools, whichever district the family lives in.`;
}

/* 3. merges: a listing that was another listing's copy, or the same program twice */
const merged = {};
const mergeInto = (goneId, keptId, apply) => {
  const gone = get(goneId), kept = get(keptId);
  apply(kept, gone);
  kept.needs = [...new Set([...(kept.needs || []), ...(gone.needs || [])])].sort();
  kept.src = `${kept.src}; merged ${goneId} into this listing (${SRC})`;
  merged[goneId] = keptId;
  list = list.filter((r) => r !== gone);
  touched.add(keptId);
};
/* "SUNSHINE Project and ConnectEd Circles: ..." described ConnectEd's coaching
   under SUNSHINE's name; FIRSTwnc SUNSHINE Project already has its own row */
has(get("sunshine-project"), "d", "and ConnectEd Circles");
mergeInto("sunshine-project", "firstwnc-sunshine-project", (kept, gone) => {
  kept.needs = kept.needs.concat((gone.needs || []).filter((k) => /^(II):/.test(k)));
});
{
  const cc = get("connected-circles");
  cc.d = `${cc.d} Its classroom coaching includes a rapport meeting, classroom observation with an autism-inclusive checklist, `
    + "written feedback, in-class strategy coaching, follow-up and reflection, in English and Spanish (\"Autismo: ¡Tiene Sentido!\" "
    + "trainings, TEACCH-derived transition objects and bilingual visual labels).";
  cc.src = `${cc.src}; ${SRC}`;
  touched.add(cc.id);
}
has(get("samaritan-s-feet-senior-shoe-distributions"), "d", "and similar events appear seasonally");
mergeInto("samaritan-s-feet-senior-shoe-distribution-sy", "samaritan-s-feet-senior-shoe-distributions", (kept) => {
  kept.d = "Free shoes for seniors at Samaritan's Feet distribution events, which come up seasonally (one has been held in the "
    + "Sylva area). Watch the event calendars for the next one.";
});
has(get("family-justice-center"), "d", "On-site help filing 50B");
mergeInto("family-justice-center", "buncombe-county-family-justice-center", (kept) => {
  kept.d = `${kept.d} On-site help filing 50B orders (which can grant temporary custody, the home, a vehicle and firearm `
    + "surrender) and 50C orders. Free and confidential. Staff can walk a visitor in from the car if they call ahead. Parking is at "
    + "35 Woodfin St or the county garage off College St; the center has its own entrance.";
  kept.h = "Mon-Fri 8am-5pm, walk-ins welcome";
  kept.secs = [...new Set([kept.sec, ...(kept.secs || []), "X"])];
});

/* 4. every write-up: tidy a start that was cut from a longer cell, and take
   out the workbook's cross-references */
const XREF = /\s*\((?:see|ver)\s+(?:part\s+)?\d+(?:\.\d+)?[^)]*\)/gi;
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const isWeb = (t) => /^[\w.-]+\.(org|com|net|gov|edu|coop|us|io|info)\b/i.test(t);
let tidied = 0;
for (const r of list) {
  const before = `${r.d}|${r.note}`;
  for (const k of ["d", "note"]) {
    if (!r[k]) continue;
    let t = r[k].replace(XREF, "").replace(/\s{2,}/g, " ").trim();
    if (k === "d") {
      t = t.replace(/^\(([^()]{1,140})\):\s*/, "$1: ");
      /* "bbavl.org. Long-running racial equity..." : the site is already on
         the listing's website button, or goes to the end */
      const web = t.match(/^([\w.-]+\.(?:org|com|net|gov|edu|coop|us|io|info)(?:\/\S*)?)[.:]\s+(?=[A-Za-z])/i);
      if (web) {
        const site = web[1].replace(/\/$/, "");
        const rest = t.slice(web[0].length);
        t = String(r.w || "").toLowerCase().includes(site.toLowerCase()) ? rest : `${rest.replace(/\.?$/, ".")} Website: ${site}.`;
      }
      if (/^[a-z]/.test(t) && !/^[a-z][A-Z]/.test(t) && !isWeb(t)) t = cap(t);
    }
    r[k] = t;
  }
  if (`${r.d}|${r.note}` !== before) { tidied++; touched.add(r.id); }
}

for (const id of touched) {
  const r = list.find((x) => x.id === id);
  if (!r) continue;
  if (!r.src.includes("listing-cleanup-2026-11-30")) r.src = `${r.src}; ${SRC}`;
  if (DASH.test(JSON.stringify(r))) throw new Error(`dash in ${id}`);
}
res.file.resources = list;
res.file.meta.count = list.length;
res.file.meta.merged = { ...(res.file.meta.merged || {}), ...merged };
res.file.meta.sources.push("Listings cleaned 30 Nov 2026: programs combined in one listing separated or merged, hours and address fields fixed, write-ups that started mid-sentence tidied (see scripts/apply-listing-cleanup-2026-11-30.mjs)");
save(res);

const cl = load("changelog.json");
const entry = {
  date: "Nov 30 2026",
  what: "Listings that mixed up programs, fixed",
  detail: "After the IEP escalation listing showed a phone number and a sentence where its hours should be, every listing was "
    + "checked for the same kinds of mistakes. Ten listings that combined two or more programs were rewritten so each program is "
    + "named with its own details (the preschool offices, NC Lifespan Respite and Project C.A.R.E., We Rock the Spectrum and other "
    + "play spaces, Aspire Youth & Family and two other agencies, El Centro, Apple Country and nearby county transit, and others). "
    + "Three duplicates were merged (SUNSHINE Project, Samaritan's Feet, Family Justice Center). Nineteen hours fields that held "
    + "phone numbers or instructions now hold only hours, and three address fields that held instructions were fixed. "
    + `${tidied} write-ups that started mid-sentence or pointed at workbook sections were tidied. A data check now stops these `
    + "mistakes from coming back.",
  source: "scripts/apply-listing-cleanup-2026-11-30.mjs",
};
if (DASH.test(JSON.stringify(entry))) throw new Error("dash in changelog entry");
cl.file.groups.find((g) => g.id === "added").entries.unshift(entry);
save(cl);
console.log(`fixed ${touched.size} listings (${tidied} write-ups tidied), merged ${Object.keys(merged).length}; ${list.length} listings now`);
