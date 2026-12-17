/*
 * 17 Dec 2026. Three flyers Skylar shared that morning, all for Dec 17:
 *  - Campaign for Southern Equality's LGBTQ+ Resilience and Resource Center,
 *    its last day (Spanish flyer, reposted by Aflorar Herb Collective);
 *  - Walnut Community Center's free propane exchange in Marshall;
 *  - MANNA Community Market at Wolftown Gym, Cherokee.
 * The volunteers the CSE flyer names are left out, and so is the staff
 * email on the MANNA flyer; the phone numbers the flyers give for
 * questions and sign-up stay in.
 */
import { readFileSync, writeFileSync } from "node:fs";
const DASH = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");
const load = (f) => { const path = new URL(`../data/${f}`, import.meta.url); return { path, file: JSON.parse(readFileSync(path, "utf8")) }; };
const save = ({ path, file }) => writeFileSync(path, JSON.stringify(file, null, 1) + "\n");
const SRC = "Flyer shared by Skylar Belt, 17 Dec 2026";
const add = [
  { id: "cse-resilience-center-last-day-2026-12-17", date: "2026-12-17", time: "1-7pm", kind: "event",
    what: "LGBTQ+ Resilience and Resource Center, last day (Campaign for Southern Equality)",
    where: "Campaign for Southern Equality, 20 Oak St, Asheville",
    detail: "Everything is free and for all ages. Chair massage and a pop-up salon and barbershop (1 to 7pm), Reiki (1 to 4pm), Dungeons & Dragons (2 to 7pm), oracle readings (12 to 2pm), help from Pisgah Legal, WNCCHS and OurVoice (1 to 4pm), garland making (1 to 7pm), a hot lunch (3 to 5pm), tea with Aflorar Herbal Collective and a flower stand from Little Farm (1 to 5pm).",
    note: "A Spanish interpreter is there. Dec 17 is the resource center's last day.",
    tags: ["Free", "Spanish available"], rid: "campaign-for-southern-equality", src: SRC,
    img: [{ f: "flyers/cse-resilience-center-2026-12-17.jpg", w: 950, h: 1170, label: "En español" }] },
  { id: "walnut-propane-exchange-2026-12-17", date: "2026-12-17", time: "10am", kind: "event",
    what: "Free propane exchange (Walnut Community Center)",
    where: "Walnut Community Center, 46 School Rd, Marshall",
    detail: "Bring empty 20 lb tanks to swap for full ones, free. Limit 2 tanks per family.",
    note: "Call 252-732-5692 to reserve a spot.", ph: "252-732-5692",
    tags: ["Free", "RSVP requested"], src: SRC,
    img: [{ f: "flyers/walnut-propane-exchange-2026-12-17.jpg", w: 847, h: 1200 }] },
  { id: "manna-community-market-wolftown-2026-12-17", date: "2026-12-17", time: "11:30am-1:30pm", kind: "event",
    what: "MANNA Community Market: free groceries (Cherokee)",
    where: "Wolftown Gym, 27 Long Branch Rd, Cherokee 28719",
    detail: "Free grocery staples, produce and other perishables from MANNA FoodBank, open to all community members, until 1:30pm or the food runs out. Bring your own bags if you can.",
    note: "Questions: 828-359-6939.", ph: "828-359-6939",
    tags: ["Free", "Food"], src: SRC,
    img: [{ f: "flyers/manna-market-wolftown-2026-12-17.jpg", w: 954, h: 1200 }] },
];
const E = load("events.json");
for (const e of add) {
  if (E.file.events.some((x) => x.id === e.id)) throw new Error("exists " + e.id);
  if (DASH.test(JSON.stringify(e))) throw new Error("dash " + e.id);
  E.file.events.push(e);
}
save(E);
const cl = load("changelog.json");
cl.file.groups.find((g) => g.id === "added").entries.unshift({ date: "Dec 17 2026",
  what: "Dec 17 flyers: CSE resource center's last day, Walnut propane exchange, MANNA market in Cherokee",
  detail: "Campaign for Southern Equality's LGBTQ+ Resilience and Resource Center's free last day (20 Oak St, 1 to 7pm), Walnut Community Center's free propane tank exchange in Marshall (10am, call to reserve), and a free MANNA Community Market at Wolftown Gym in Cherokee (11:30am to 1:30pm), with their flyers.",
  source: "scripts/apply-dec17-flyers-2026-12-17.mjs" });
save(cl);
console.log("added", add.length);
