/*
 * 31 Dec 2026. Eblen Charities' notice of changes from January 1, 2027,
 * shared by Skylar as a screenshot of Eblen's message:
 *  - no rental or utility assistance applications Jan 1 to Jan 17, 2027;
 *  - from Jan 18, 2027, rent and utility applications are in person only,
 *    at 23 Hamilton St, Asheville 28801, with ALL required documents in
 *    hand (the list is on Eblen's website) to be seen by a caseworker;
 *  - no more rent or utility requests by email;
 *  - no more payments for rental security deposits from Jan 1, 2027.
 * The notice gives 23 Hamilton St as Eblen's office, which settles the old
 * 52 Westgate Pkwy conflict on its listings.
 */
import { readFileSync, writeFileSync } from "node:fs";
const DASH = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");
const load = (f) => { const path = new URL(`../data/${f}`, import.meta.url); return { path, file: JSON.parse(readFileSync(path, "utf8")) }; };
const save = ({ path, file }) => writeFileSync(path, JSON.stringify(file, null, 1) + "\n");
const SRC = "Eblen Charities' notice of procedure changes effective Jan 1, 2027, shared by Skylar Belt 31 Dec 2026 (scripts/apply-eblen-2027-changes-2026-12-31.mjs)";
const R = load("resources.json");
const get = (id) => { const r = R.file.resources.find((x) => x.id === id); if (!r) throw new Error("missing " + id); return r; };
const set = (r, k, v) => { if (DASH.test(v)) throw new Error("dash " + r.id + " " + k); r[k] = v; };
const addSrc = (r) => { r.src = r.src ? r.src + "; " + SRC : SRC; };

const e = get("eblen-charities");
if (!e.d.includes("info@eblencharities.org")) throw new Error("expected the old email step in eblen-charities");
set(e, "d", "Emergency rent, mortgage and utility help, prescriptions, eyeglasses, and gas vouchers for medical trips (828-255-3066). Administers LIEAP/CIP intake for Buncombe. RENT AND UTILITY HELP CHANGES IN 2027: no applications Jan 1 to Jan 17, 2027. From Jan 18, 2027, families apply in person at 23 Hamilton St, Asheville 28801, and must bring ALL the required documents (listed on eblencharities.org) to be seen by a caseworker. Requests by email are no longer accepted. Eblen no longer pays rental security deposits as of Jan 1, 2027. At Christmas it runs the Saint Nicholas Project toy store and in November a Thanksgiving meal giveaway with Ingles.");
set(e, "a", "23 Hamilton St, Asheville 28801");
set(e, "t", "Verified 8/2026; 2027 changes from Eblen's own notice, Dec 2026.");
set(e, "note", "Eblen's notice (Dec 2026) gives 23 Hamilton St as its office, so the older 52 Westgate Pkwy address is out of date. Gather every document on Eblen's list with the family before Jan 18; without them the family will not be seen. The notice is about rent and utility applications: call 828-255-3066 to ask whether LIEAP/CIP intake and gas vouchers follow the same pause. The winter guide says Eblen is closed Dec 30 to Jan 1.");
set(e, "alt", "Jan 1 to 17, 2027, and for security deposits: ABCCM Crisis Ministry (828-259-5300) or Buncombe DSS emergency assistance (828-250-6330). For heat or power bills, Buncombe DSS CIP (828-250-6330).");
addSrc(e);

for (const id of ["eblen-charities-free-store", "eblen-charities-helene-rebuilding-and-rental"]) {
  const r = get(id);
  if (!/Westgate/.test(r.t)) throw new Error("expected address conflict on " + id);
  set(r, "t", r.t.replace(/ CONFLICT: an older internal guide lists 52 Westgate Pkwy\. Confirm the address before sending a family\./, " Address 23 Hamilton St confirmed by Eblen's Dec 2026 notice."));
  addSrc(r);
}
const fs = get("eblen-charities-free-store");
set(fs, "note", fs.note.replace("For appointment-based help Eblen asks for all documents 3 business days before the appointment and household income for everyone.", "Rent and utility help moves to in person only from Jan 18, 2027, with all documents in hand (see the Eblen Charities listing)."));
const hr = get("eblen-charities-helene-rebuilding-and-rental");
set(hr, "note", hr.note.replace("Eblen's general rent help continues by phone, 828-255-3066.", "Eblen's general rent help pauses Jan 1 to 17, 2027, then is in person only at 23 Hamilton St (see the Eblen Charities listing)."));
save(R);

const E = load("events.json");
const add = [
  { id: "eblen-rent-utility-pause-2027-01-01", date: "2027-01-01", end: "2027-01-17", kind: "deadline",
    what: "Eblen Charities: no rent or utility applications Jan 1 to 17",
    detail: "Eblen takes no rental or utility assistance applications from Jan 1 through Jan 17, 2027, and stops paying rental security deposits on Jan 1. Use ABCCM Crisis Ministry (828-259-5300) or Buncombe DSS emergency assistance (828-250-6330) in the meantime.",
    ph: "828-255-3066", w: "eblencharities.org", rid: "eblen-charities", src: SRC },
  { id: "eblen-in-person-applications-2027-01-18", date: "2027-01-18", kind: "deadline",
    what: "Eblen Charities rent and utility help: in person only from today",
    where: "Eblen Charities, 23 Hamilton St, Asheville 28801",
    detail: "Apply in person at Eblen's office. Bring ALL the required documents (listed on eblencharities.org) or a caseworker cannot see you. Email requests are no longer accepted.",
    ph: "828-255-3066", w: "eblencharities.org", rid: "eblen-charities", src: SRC },
];
for (const x of add) {
  if (E.file.events.some((y) => y.id === x.id)) throw new Error("exists " + x.id);
  if (DASH.test(JSON.stringify(x))) throw new Error("dash " + x.id);
  E.file.events.push(x);
}
save(E);

const cl = load("changelog.json");
cl.file.groups.find((g) => g.id === "added").entries.unshift({ date: "Dec 31 2026",
  what: "Eblen Charities: rent and utility help changes for 2027",
  detail: "No rent or utility applications Jan 1 to 17, 2027; from Jan 18, in person only at 23 Hamilton St with all documents in hand; no more email requests; no more rental security deposits. The old 52 Westgate Pkwy address conflict is settled. Both dates are on the calendar.",
  source: "scripts/apply-eblen-2027-changes-2026-12-31.mjs" });
save(cl);
console.log("done");
