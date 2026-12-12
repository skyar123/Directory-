/*
 * 12 Dec 2026. Skylar asked for town and city events across Buncombe and
 * the counties around it (parades, festivals, lights), not only Asheville.
 * Read that day:
 *  - The Mountaineer, "Holiday magic is lighting up Haywood: the mega
 *    Christmas events calendar" (Waynesville celebration, Balsam lights,
 *    Cherokee's Enchanted Island of Lights);
 *  - City of Hendersonville, Downtown Hendersonville page (Holly Jolly
 *    Train Rides);
 *  - Visit Haywood, Ice Fest Weekend 2027.
 * Things only seen in search summaries (Rosman parade, Hendersonville's
 * New Year's Eve Apple Rise) are left out until a primary page confirms
 * them; docs/event-sources.md lists them as yearly events to check.
 */
import { readFileSync, writeFileSync } from "node:fs";
const DASH = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");
const load = (f) => { const path = new URL(`../data/${f}`, import.meta.url); return { path, file: JSON.parse(readFileSync(path, "utf8")) }; };
const save = ({ path, file }) => writeFileSync(path, JSON.stringify(file, null, 1) + "\n");
const MTN = "The Mountaineer's 2026 Haywood holiday events calendar, read 12 Dec 2026";
const MTNW = "https://www.themountaineer.com/holidays2026/holiday-magic-is-lighting-up-haywood-the-mega-christmas-events-calendar/article_ecc5d0a5-3041-4b25-bbf3-40889ee53f6b.html";
const add = [
  { id: "waynesville-smoky-mountain-christmas-2026-12-12", date: "2026-12-12", time: "6-9pm", kind: "event",
    what: "A Smoky Mountain Christmas Celebration (downtown Waynesville)", where: "Main Street, downtown Waynesville",
    detail: "Lights, luminaries, music, horse-drawn wagon rides, Santa, ice carvers at work, and First Baptist Church's Little Bethlehem live nativity.",
    tags: ["Kids"], src: MTN, w: MTNW },
  { id: "balsam-mountain-inn-light-show-2026", date: "2026-12-12", end: "2027-01-06", time: "Dark to 10pm nightly", kind: "event",
    what: "Free drive-through light show at Balsam Mountain Inn", where: "Balsam Mountain Inn, 68 Seven Springs Dr, Balsam",
    detail: "Animated lights along the loop road around the inn, set to music: tune the car radio, or walk the loop. Free, every night until Jan 6.",
    note: "Free photos with Santa on Sat Dec 19, 3 to 5pm.",
    tags: ["Free", "Kids"], src: MTN, w: MTNW },
  { id: "balsam-mountain-inn-santa-2026-12-19", date: "2026-12-19", time: "3-5pm", kind: "event",
    what: "Photos with Santa at Balsam Mountain Inn", where: "Balsam Mountain Inn, 68 Seven Springs Dr, Balsam",
    detail: "Photos with Santa by an on-site photographer, at the inn with the free drive-through light show.",
    tags: ["Kids"], src: MTN, w: MTNW },
  { id: "hendersonville-holly-jolly-train-rides-2026-12-19", date: "2026-12-19", time: "5-8pm", kind: "event",
    what: "Holly Jolly Train Rides (downtown Hendersonville)", where: "Historic Courthouse, 1 Historic Courthouse Sq, Main St, Hendersonville",
    detail: "Holiday train rides for kids at the Historic Courthouse downtown, put on by the City of Hendersonville.",
    tags: ["Kids"], src: "City of Hendersonville, Downtown Hendersonville events, read 12 Dec 2026",
    w: "https://www.hendersonvillenc.gov/downtown-hendersonville" },
  { id: "cherokee-enchanted-island-of-lights-2026", date: "2026-12-12", end: "2027-01-02", time: "3-9pm daily", kind: "event",
    what: "Enchanted Island of Lights (Cherokee)", where: "Oconaluftee Island, US 441, Cherokee",
    detail: "A free walk-through light display on Oconaluftee Island, with music and visits with Santa. About an hour and a half west of Asheville.",
    tags: ["Free", "Kids"], src: MTN, w: MTNW },
  { id: "haywood-ice-fest-weekend-2027-01-28", date: "2027-01-28", end: "2027-01-31", time: "All weekend", kind: "event",
    what: "Ice Fest Weekend across Haywood County", where: "Waynesville, Canton, Maggie Valley, Lake Junaluska and Clyde",
    detail: "Four days of winter fun in Haywood's towns: Waynesville's Ice Block Party on Main Street (Saturday), Canton's \"Anything But Snow\" snowman contest and Mill Around Town (Friday), a life-sized snow globe trail in Maggie Valley, and the Ice Light Garden at Lake Junaluska.",
    note: "Visit Haywood: 828-944-0761.",
    tags: ["Kids"], src: "Visit Haywood, Ice Fest Weekend 2027, read 12 Dec 2026",
    w: "https://www.visithaywood.com/events/details/ice-fest-weekend-2027" },
];
const E = load("events.json");
for (const e of add) {
  if (E.file.events.some((x) => x.id === e.id)) throw new Error("exists " + e.id);
  if (DASH.test(JSON.stringify(e))) throw new Error("dash " + e.id);
  E.file.events.push(e);
}
save(E);
const cl = load("changelog.json");
cl.file.groups.find((g) => g.id === "added").entries.unshift({ date: "Dec 12 2026",
  what: "Town events around Buncombe: Waynesville, Hendersonville, Balsam, Cherokee, Haywood Ice Fest",
  detail: "Waynesville's Smoky Mountain Christmas Celebration (Dec 12), Hendersonville's Holly Jolly Train Rides (Dec 19), Balsam Mountain Inn's free light show and Santa photos, Cherokee's free Enchanted Island of Lights, and Haywood County's Ice Fest Weekend (Jan 28 to 31). docs/event-sources.md now has a yearly list of town events by county.",
  source: "scripts/apply-town-events-2026-12-12.mjs" });
save(cl);
console.log("added", add.length);
