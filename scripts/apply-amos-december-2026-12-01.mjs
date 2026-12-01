/*
 * Asheville Museum of Science December events, from the museum's own events
 * feed (ashevillescience.org/wp-json/tribe/events/v1/events), read
 * 1 Dec 2026. Run once.
 *
 * The family calendar had these with no time, no place for the camps and a
 * link to the museum's home page. The feed gives each one's time, price,
 * place (the museum, 43 Patton Ave), ages and event page, and its picture,
 * which is saved in public/flyers (metadata stripped).
 */
import { readFileSync, writeFileSync } from "node:fs";
const DASH = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");
const load = (f) => { const path = new URL(`../data/${f}`, import.meta.url); return { path, file: JSON.parse(readFileSync(path, "utf8")) }; };
const save = ({ path, file }) => writeFileSync(path, JSON.stringify(file, null, 1) + "\n");
const AMOS = "Asheville Museum of Science, 43 Patton Ave, Asheville";
const cal = load("calendar.json");
const byId = (id, what) => { const e = cal.file.events.find((x) => x.id === id); if (!e || !e.what.startsWith(what)) throw new Error(`${id} changed`); return e; };

const m = byId("pe-e0131", "Mornings at the Museum");
Object.assign(m, {
  w: "https://ashevillescience.org/event/mornings-at-the-museum-five-and-under-4/", status: "organizer",
  detail: "Two hours of littles-only time on the museum floor for children 5 and under and their families, with STEAM Storytime and complimentary coffee and light breakfast. Online tickets are capped; a few day-of tickets are held back.",
});

const d = byId("pe-e0171", "Dinner Under Dinos");
Object.assign(d, {
  time: "5:30-9pm", where: AMOS, cost: "$35", ages: ["school"], status: "organizer",
  w: "https://ashevillescience.org/event/dinner-under-dinos-parents-night-out/",
  detail: "A drop-off parents' night out for children 5 to 12: cheese pizza, free exhibit play, scavenger hunts for prizes and an optional kid-friendly movie. Drop-off from 5:30pm, pick-up by 9pm (late fees after 9). Children must be able to use the bathroom on their own.",
  note: "Tickets on the museum's event page; questions to edu@ashevillescience.org.",
  img: [{ f: "flyers/amos-dinner-under-dinos-2026-12-11.jpg", w: 700, h: 500 }],
});

const CAMP = {
  where: AMOS, time: "8am-5pm", ages: ["school"], status: "organizer", cost: "$85 a day or $225 for the 3-day week; aftercare $15 a day",
  detail: "A winter break STEAM camp for kindergarten to 5th grade, with hands-on activities each day. Spaces are limited.",
  img: [{ f: "flyers/amos-steam-winter-camp-2026.jpg", w: 600, h: 338 }],
};
for (const [id, end, w] of [["pe-e0212", "2026-12-23", "https://ashevillescience.org/event/steam-winter-break-camp/"], ["pe-e0239", "2026-12-30", "https://ashevillescience.org/event/steam-winter-break-camp-2/"]]) {
  const e = byId(id, "STEAM Winter Break Camp");
  Object.assign(e, CAMP, { end, w });
  delete e.note;
}
for (const e of [m, d]) if (DASH.test(JSON.stringify(e))) throw new Error("dash");
save(cal);

const cl = load("changelog.json");
cl.file.groups.find((g) => g.id === "added").entries.unshift({ date: "Dec 1 2026",
  what: "Museum of Science December events, with pictures",
  detail: "From the museum's own calendar: Dinner Under Dinos (Fri Dec 11, 5:30 to 9pm, ages 5-12, $35) and the STEAM Winter Break Camp (Dec 21-23 and Dec 28-30, 8am to 5pm, K-5, $85 a day or $225 a week) now have their times, place, prices and pictures; Mornings at the Museum links to its ticket page.",
  source: "scripts/apply-amos-december-2026-12-01.mjs" });
save(cl);
console.log("updated 4 museum events");
