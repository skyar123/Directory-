/*
 * 31 Dec 2026. Holy Cow Food Truck's January 2027 schedule (@holycowHPC,
 * Haywood Pathways Center), shared by Skylar as a picture. The truck had
 * been paused since June 2026, so the listing is updated too.
 * Addresses for Maggie Valley UMC (4192 Soco Rd), First Presbyterian
 * Waynesville (305 N Main St), First United Methodist Waynesville
 * (566 S Haywood St) and Antioch Baptist (542 Iron Duff Rd) from church
 * directories via web search, 31 Dec 2026; Plains Methodist and New
 * Covenant are given by name only, as the flyer has them.
 */
import { readFileSync, writeFileSync } from "node:fs";
const DASH = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");
const load = (f) => { const path = new URL(`../data/${f}`, import.meta.url); return { path, file: JSON.parse(readFileSync(path, "utf8")) }; };
const save = ({ path, file }) => writeFileSync(path, JSON.stringify(file, null, 1) + "\n");
const SRC = "Holy Cow Food Truck's January 2027 schedule, shared by Skylar Belt 31 Dec 2026";
const IMG = [{ f: "flyers/holy-cow-food-truck-2027-01.jpg", w: 1018, h: 608, label: "January 2027" }];
const V = {
  mv: { n: "Maggie Valley United Methodist Church", a: "Maggie Valley United Methodist Church, 4192 Soco Rd, Maggie Valley", t: "4-6pm" },
  an: { n: "Antioch Baptist Church", a: "Antioch Baptist Church, 542 Iron Duff Rd, Waynesville", t: "4-6pm" },
  pl: { n: "Plains Methodist", a: "Plains Methodist (Haywood County; ask Haywood Pathways for the address)", t: "4-6pm" },
  fp: { n: "First Presbyterian Waynesville", a: "First Presbyterian Church, 305 N Main St, Waynesville", t: "4-6pm" },
  fu: { n: "First United Methodist Waynesville", a: "First United Methodist Church, 566 S Haywood St, Waynesville", t: "4-6pm" },
  nc: { n: "New Covenant", a: "New Covenant (Haywood County; ask Haywood Pathways for the address)", t: "11am-1pm" },
};
const plan = { 1: "mv", 4: "an", 5: "pl", 6: "fp", 7: "nc", 8: "mv", 11: "an", 12: "mv", 13: "fu", 14: "nc",
  19: "pl", 20: "fp", 21: "nc", 22: "mv", 25: "an", 26: "mv", 27: "fu", 28: "nc", 29: "mv" };
const add = Object.entries(plan).map(([d, k]) => {
  const v = V[k]; const day = String(d).padStart(2, "0");
  return { id: `holy-cow-food-truck-2027-01-${day}`, date: `2027-01-${day}`, time: v.t, kind: "event",
    what: `Holy Cow Food Truck free meal at ${v.n}`, where: v.a,
    detail: "Free hot meal from Haywood Pathways Center's Holy Cow food truck. No questions asked; a donation is welcome but not needed.",
    tags: ["Free", "Food"], rid: "holy-cow-food-truck-haywood", src: SRC, img: IMG };
});
const E = load("events.json");
for (const e of add) {
  if (E.file.events.some((x) => x.id === e.id)) throw new Error("exists " + e.id);
  if (DASH.test(JSON.stringify(e))) throw new Error("dash " + e.id);
  E.file.events.push(e);
}
save(E);
const R = load("resources.json");
const r = R.file.resources.find((x) => x.id === "holy-cow-food-truck-haywood");
if (!r || !/paused/.test(r.h)) throw new Error("expected the paused Holy Cow listing");
r.n = "Holy Cow Food Truck free hot meals (Haywood County)";
r.d = "Free hot meals from Haywood Pathways Center's food truck, at a different church each weekday. January 2027: Maggie Valley UMC (most Fridays and some Tuesdays, 4-6pm), Antioch Baptist on Iron Duff Rd (Mondays, 4-6pm), Plains Methodist (Tuesdays, 4-6pm), First Presbyterian and First United Methodist in Waynesville (Wednesdays, 4-6pm), and New Covenant (Thursdays, 11am-1pm). Closed weekends, Jan 15 and Jan 18. Each date is on the calendar. Pathways also serves free to-go meals and a nightly dinner at its dining hall, 179 Hemlock St, Waynesville.";
r.a = "Different church each day (see the calendar); Haywood Pathways Center, 179 Hemlock St, Waynesville";
r.h = "Mon to Fri, mostly 4-6pm (Thursdays 11am-1pm); closed weekends. Schedule posted monthly by @holycowHPC";
r.note = "The truck was paused from June 2026 and is back on a monthly schedule from January 2027 (posted by @holycowHPC). Pathways' own to-go meals and nightly 6:30pm dinner at the dining hall were listed in June 2026; confirm they still run. Plains Methodist and New Covenant addresses are not on the flyer.";
r.src += "; " + SRC + " (scripts/apply-holy-cow-january-2026-12-31.mjs)";
for (const k of ["n", "d", "a", "h", "note"]) if (DASH.test(r[k])) throw new Error("dash " + k);
save(R);
const cl = load("changelog.json");
cl.file.groups.find((g) => g.id === "added").entries.unshift({ date: "Dec 31 2026",
  what: "Holy Cow Food Truck is back: January 2027 free meal stops in Haywood County",
  detail: "19 free hot meal stops in January at Maggie Valley UMC, Antioch Baptist, Plains Methodist, First Presbyterian and First United Methodist in Waynesville, and New Covenant, with the schedule picture. The listing no longer says the truck is paused.",
  source: "scripts/apply-holy-cow-january-2026-12-31.mjs" });
save(cl);
console.log("added", add.length);
