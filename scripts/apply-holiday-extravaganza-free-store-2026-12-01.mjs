/*
 * 1 Dec 2026, shared by Skylar Belt. Run once.
 *  - The WNC Holiday Extravaganza for foster, adoptive and kinship families
 *    (Crossnore Communities for Children), Sat 5 Dec 2026, 8-10am, Big Air
 *    Trampoline Park, from a community email forwarded through Vaya
 *    Partners. Staff names and contact details in the email are left out;
 *    the email's RSVP link was not included in what was shared.
 *  - Asheville Parks & Recreation's own post about the Holiday Free Store
 *    confirms the flyer and adds a holding room for families arranging a ride.
 */
import { readFileSync, writeFileSync } from "node:fs";
const DASH = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");
const load = (f) => { const path = new URL(`../data/${f}`, import.meta.url); return { path, file: JSON.parse(readFileSync(path, "utf8")) }; };
const save = ({ path, file }) => writeFileSync(path, JSON.stringify(file, null, 1) + "\n");
const ev = load("events.json");
const e = {
  id: "wnc-holiday-extravaganza-foster-kinship-2026-12-05", date: "2026-12-05", time: "8-10am", kind: "event",
  what: "WNC Holiday Extravaganza for foster, adoptive and kinship families (Crossnore)",
  where: "Big Air Trampoline Park, 1626 Hendersonville Rd #160, Asheville",
  detail: "A holiday morning of food, jumping, play and connection for foster, adoptive and kinship families across Western North Carolina, whatever their licensing agency.",
  note: "RSVP is asked for: the invitation's RSVP link was not in what was shared, so call Crossnore (866-892-6213) or ask the family's agency for it.",
  tags: ["Free", "Kids"], rid: "crossnore-communities-for-children",
  src: "Crossnore Communities for Children's invitation, forwarded by Vaya Partners and shared by Skylar Belt, 1 Dec 2026",
};
if (ev.file.events.some((x) => x.id === e.id)) throw new Error("exists");
ev.file.events.push(e);
const fs = ev.file.events.find((x) => x.id === "asheville-holiday-free-store-2026-12-05");
if (!fs) throw new Error("no free store");
fs.note = "Nothing to sign up for. A holding room (limited space) keeps families' picks until 4pm while they arrange a ride.";
fs.src = `${fs.src}; Asheville Parks & Recreation's Facebook post, shared by Skylar Belt 1 Dec 2026`;
for (const x of [e, fs]) if (DASH.test(JSON.stringify(x))) throw new Error("dash");
save(ev);
const cl = load("changelog.json");
cl.file.groups.find((g) => g.id === "added").entries.unshift({ date: "Dec 1 2026",
  what: "Holiday Extravaganza for foster, adoptive and kinship families, Dec 5",
  detail: "Crossnore's WNC Holiday Extravaganza: Sat Dec 5, 8 to 10am, Big Air Trampoline Park (1626 Hendersonville Rd #160), food, jumping and play for any foster, adoptive or kinship family; RSVP asked. The Holiday Free Store (same day) now notes its holding room for families arranging a ride.",
  source: "scripts/apply-holiday-extravaganza-free-store-2026-12-01.mjs" });
save(cl);
console.log("added extravaganza; updated free store");
