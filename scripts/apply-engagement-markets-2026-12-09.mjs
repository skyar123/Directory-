/*
 * 9 Dec 2026, shared by Skylar Belt. Run once.
 *  - Two Community Engagement Markets on Tue 8 Dec 2026: Bartlett Arms
 *    Apartments (2:30-4:30pm) and Big Ivy Community Center (1-6pm).
 *    Shared the day after, so they are recorded as past events, and both
 *    stops are added to the Community Engagement Markets listing.
 *  - The ROAR Really Really Free Market flyer (13 Dec) was shared again; it
 *    is already in the app with that flyer (28 Nov), so nothing changes.
 */
import { readFileSync, writeFileSync } from "node:fs";
const DASH = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");
const load = (f) => { const path = new URL(`../data/${f}`, import.meta.url); return { path, file: JSON.parse(readFileSync(path, "utf8")) }; };
const save = ({ path, file }) => writeFileSync(path, JSON.stringify(file, null, 1) + "\n");
const SRC = "Market dates shared by Skylar Belt, 9 Dec 2026";
const ev = load("events.json");
const add = [
  { id: "community-engagement-market-bartlett-arms-2026-12-08", date: "2026-12-08", time: "2:30-4:30pm", kind: "event",
    what: "Community Engagement Market at Bartlett Arms Apartments",
    where: "Bartlett Arms Apartments, 121 Bartlett St, Asheville 28801",
    detail: "Free farmers' market-style food distribution (Buncombe County with MANNA FoodBank), plus resource tables.",
    note: "No ID or income check at these markets.", tags: ["Free", "Food"], rid: "community-engagement-markets", src: SRC },
  { id: "community-engagement-market-big-ivy-2026-12-08", date: "2026-12-08", time: "1-6pm", kind: "event",
    what: "Community Engagement Market at Big Ivy Community Center (Barnardsville)",
    where: "Big Ivy Community Center, 540 Dillingham Rd, Barnardsville 28709",
    detail: "Free farmers' market-style food distribution (Buncombe County with MANNA FoodBank), plus resource tables. Same place as the Big Ivy Community Club food pantry.",
    note: "No ID or income check at these markets.", tags: ["Free", "Food"], rid: "community-engagement-markets", src: SRC },
];
for (const e of add) { if (ev.file.events.some((x) => x.id === e.id)) throw new Error("exists " + e.id); ev.file.events.push(e); }
if (!ev.file.events.some((x) => x.id === "roar-really-really-free-market-2026-12-13" && x.img)) throw new Error("expected ROAR flyer already in");
const rs = load("resources.json");
const r = rs.file.resources.find((x) => x.id === "community-engagement-markets");
if (!r || /Bartlett/.test(r.note)) throw new Error("listing");
r.note = `${r.note} Bartlett Arms Apartments (121 Bartlett St, Asheville) and Big Ivy Community Center (540 Dillingham Rd, Barnardsville) are stops too: both had a market on Tue 8 Dec 2026.`;
r.src = `${r.src}; Bartlett Arms and Big Ivy stops from ${SRC.toLowerCase()}`;
for (const x of [...add, r]) if (DASH.test(JSON.stringify(x))) throw new Error("dash");
save(ev); save(rs);
const cl = load("changelog.json");
cl.file.groups.find((g) => g.id === "added").entries.unshift({ date: "Dec 9 2026",
  what: "Community Engagement Market stops: Bartlett Arms and Big Ivy",
  detail: "Markets at Bartlett Arms Apartments (121 Bartlett St, Asheville) and Big Ivy Community Center (540 Dillingham Rd, Barnardsville) on Dec 8 are recorded, and both stops are on the Community Engagement Markets listing.",
  source: "scripts/apply-engagement-markets-2026-12-09.mjs" });
save(cl);
console.log("added 2 market events; updated listing");
