/*
 * Laundry Love Asheville, from the organizers' post Skylar Belt shared
 * 29 Nov 2026. Run once.
 *  - Monday 30 Nov 2026 at Fiesta Laundromat, 615 N Merrimon Ave (N1 and N2
 *    bus lines), from 11am with the last wash at 2:30pm. Up to 3 loads paid
 *    for, with detergent and dryer sheets.
 *  - The listing said "last Sunday of every month" and evening/weekend; this
 *    date is a Monday daytime, so the day is now described as varying, and
 *    the post settles the address question (615 N Merrimon, which the BBB
 *    lists as 712 Merrimon Ave).
 */
import { readFileSync, writeFileSync } from "node:fs";
const DASH = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");
const load = (f) => { const path = new URL(`../data/${f}`, import.meta.url); return { path, file: JSON.parse(readFileSync(path, "utf8")) }; };
const save = ({ path, file }) => writeFileSync(path, JSON.stringify(file, null, 1) + "\n");
const SRC = "Laundry Love Asheville's post shared by Skylar Belt, 29 Nov 2026";

const res = load("resources.json");
const r = res.file.resources.find((x) => x.id === "laundry-love");
if (!r) throw new Error("no laundry-love row");
const expect = { d: "free laundry (coins and soap provided) at Fiesta Laundromat, 615 Merrimon Ave, last Sunday of every month.", a: "615 Merrimon Ave" };
for (const [k, v] of Object.entries(expect)) if (r[k] !== v) throw new Error(`laundry-love ${k} changed: ${r[k]}`);
Object.assign(r, {
  n: "Laundry Love Asheville",
  d: "Free laundry at Fiesta Laundromat, 615 N Merrimon Ave, on the N1 and N2 bus lines: it pays for up to 3 loads and provides "
    + "detergent and dryer sheets. About monthly, and the day varies: the November 2026 date was Monday Nov 30, from 11am with "
    + "the last wash at 2:30pm (it was listed before as the last Sunday of the month).",
  a: "615 N Merrimon Ave, Asheville",
  h: "About monthly, day varies (Mon Nov 30, 2026: 11am, last wash 2:30pm)",
  t: "Free",
  note: "Word of mouth: dates come from the organizers' own posts, so check the next date before sending a family. "
    + "The organizers give 615 N Merrimon Ave; the BBB lists Fiesta Laundries at 712 Merrimon Ave.",
  src: `${r.src}; ${SRC}`,
});
if (DASH.test(JSON.stringify(r))) throw new Error("dash in row");
save(res);

const e = {
  id: "laundry-love-2026-11-30", date: "2026-11-30", time: "11am-2:30pm (last wash 2:30pm)", kind: "event",
  what: "Laundry Love: free laundry (Fiesta Laundromat)",
  where: "Fiesta Laundromat, 615 N Merrimon Ave, Asheville (N1 and N2 bus lines)",
  detail: "Up to 3 loads paid for, with detergent and dryer sheets. Starts at 11am; the last wash is at 2:30pm.",
  note: "Bring the laundry; nothing to sign up for is mentioned in the post.",
  tags: ["Free"], rid: "laundry-love", src: SRC,
};
if (DASH.test(JSON.stringify(e))) throw new Error("dash in event");
const ev = load("events.json");
if (ev.file.events.some((x) => x.id === e.id)) throw new Error("event exists");
ev.file.events.push(e);
save(ev);

const cl = load("changelog.json");
cl.file.groups.find((g) => g.id === "added").entries.unshift({ date: "Nov 30 2026",
  what: "Laundry Love today, Fiesta Laundromat",
  detail: "Monday Nov 30, 11am to last wash at 2:30pm, at Fiesta Laundromat, 615 N Merrimon Ave (N1 and N2 buses): up to 3 loads paid for, with detergent and dryer sheets. The Laundry Love listing now says its day varies instead of last Sunday of the month.",
  source: "scripts/apply-laundry-love-2026-11-30.mjs" });
save(cl);
console.log("updated laundry-love and added today's event");
