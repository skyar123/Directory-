/*
 * Asheville Holiday Free Store, Sat 5 Dec 2026, from a flyer Skylar Belt
 * shared 30 Nov 2026. Run once. The flyer is saved in public/flyers
 * (metadata stripped).
 */
import { readFileSync, writeFileSync } from "node:fs";
const DASH = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");
const load = (f) => { const path = new URL(`../data/${f}`, import.meta.url); return { path, file: JSON.parse(readFileSync(path, "utf8")) }; };
const save = ({ path, file }) => writeFileSync(path, JSON.stringify(file, null, 1) + "\n");
const e = {
  id: "asheville-holiday-free-store-2026-12-05", date: "2026-12-05", time: "10am-4pm", kind: "event",
  what: "Asheville Holiday Free Store: free gifts, winter gear and household items",
  where: "Dr. Wesley Grant Sr. Southside Community Center, 285 Livingston St, Asheville (plenty of off-street parking)",
  detail: "100% free and open to everyone, whatever the household income; no donation needed and no item limits. Departments for clothing, winter gear, toys, books, tools, electronics, holiday decorations and small housewares.",
  note: "Nothing to sign up for is mentioned on the flyer: families just come and shop.",
  tags: ["Free", "Kids"],
  img: [{ f: "flyers/asheville-holiday-free-store-2026.jpg", w: 819, h: 1024 }],
  src: "Flyer shared by Skylar Belt, 30 Nov 2026",
};
if (DASH.test(JSON.stringify(e))) throw new Error("dash in event");
const ev = load("events.json");
if (ev.file.events.some((x) => x.id === e.id)) throw new Error("event exists");
ev.file.events.push(e);
save(ev);
const cl = load("changelog.json");
cl.file.groups.find((g) => g.id === "added").entries.unshift({ date: "Nov 30 2026",
  what: "Asheville Holiday Free Store, Sat Dec 5",
  detail: "10am to 4pm at the Southside Community Center, 285 Livingston St: free clothing, winter gear, toys, books, housewares and decorations, open to everyone with no item limits. With its flyer, on the Events tab.",
  source: "scripts/apply-holiday-free-store-2026-11-30.mjs" });
save(cl);
console.log("added the Asheville Holiday Free Store");
