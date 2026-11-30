/*
 * Family calendar tidy, 30 Nov 2026. Run once.
 *
 * Skylar Belt asked for the app to be more accurate and simpler. The family
 * calendar (data/calendar.json, from the Public Edition) had:
 *  - Winter Lights at the NC Arboretum listed 52 times, once a night from
 *    13 Nov 2026 to 3 Jan 2027, so it crowded "Starting this week" every
 *    week. It is now one listing that runs the whole season (the Arboretum's
 *    own page gives 13 Nov 2026 to 3 Jan 2027, per web search 30 Nov 2026).
 *  - 114 listings saying "The listing does not say where". Where the venue is
 *    certain, it is filled in: Winter Lights is at the Arboretum, the
 *    Asheville Art Museum's programs are at the museum (2 South Pack Square,
 *    the address on its directory row), and the Museum of Science's Dinner
 *    Under Dinos parent's night out is at the museum (43 Patton Ave). Camps
 *    and Arboretum classes, which can meet elsewhere, are left as they were.
 *  - 357 listings with long dashes, from the organizers' own wording. Number
 *    ranges now use a hyphen ("6-14", "1-3 pm"); a dash between two parts of
 *    a title becomes a colon ("Produce Market: ArtSpace"); a dash in a
 *    sentence becomes a comma.
 *  - 29 addresses ending in a repeated city ("..., Asheville, NC 28801,
 *    Asheville"), now just "..., Asheville".
 *
 * It also puts the Bountiful Cities 2027 Share Market flyers (English and
 * Spanish, already in public/flyers) on the Share Markets listing, so the
 * full year of dates is on the listing as well as on each date.
 */
import { readFileSync, writeFileSync } from "node:fs";
const DASH = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");
const DASHES = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]", "g");
const D = "[" + String.fromCharCode(0x2013, 0x2014) + "]";
const load = (f) => { const path = new URL(`../data/${f}`, import.meta.url); return { path, file: JSON.parse(readFileSync(path, "utf8")) }; };
const save = ({ path, file }) => writeFileSync(path, JSON.stringify(file, null, 1) + "\n");

/* ranges first, then title parts, then sentence dashes; anything left is a hyphen */
const tidyText = (s, title) => {
  let t = s
    .replace(new RegExp(`(\\d)\\s*${D}\\s*(\\d)`, "g"), "$1-$2")
    .replace(new RegExp(`\\b(am|pm|noon|a\\.m\\.|p\\.m\\.)\\s*${D}\\s*(\\d)`, "gi"), "$1-$2");
  if (title) {
    t = t.replace(new RegExp(`\\s+${D}\\s+`), (m, i) => (t.slice(0, i).includes(":") ? ", " : ": "));
  }
  t = t
    .replace(new RegExp(`\\s+${D}\\s+`, "g"), ", ")
    .replace(new RegExp(`([A-Za-z\\u00C0-\\u017F])${D}([A-Za-z\\u00C0-\\u017F])`, "g"), "$1, $2")
    .replace(DASHES, "-")
    .replace(/,\s*,/g, ",").replace(/:\s*,/g, ":").replace(/\s+,/g, ",");
  return t;
};
const tidyObj = (o, titleKey) => {
  let changed = false;
  for (const [k, v] of Object.entries(o)) {
    if (typeof v !== "string" || !DASH.test(v)) continue;
    o[k] = tidyText(v, k === titleKey);
    changed = true;
  }
  return changed;
};
const NOWHERE = "The listing does not say where. Check the event page.";
const dropNoWhere = (e) => {
  const rest = (e.note || "").replace(NOWHERE, "").trim();
  if (rest) e.note = rest; else delete e.note;
};

const cal = load("calendar.json");
const ev = cal.file.events;

/* Winter Lights: one listing for the season */
const lights = ev.filter((e) => e.org === "NC Arboretum" && e.what === "Winter Lights");
if (lights.length !== 52) throw new Error(`expected 52 Winter Lights nights, found ${lights.length}`);
lights.sort((a, b) => a.date.localeCompare(b.date));
const keep = lights[0];
if (keep.date !== "2026-11-13" || lights[51].date !== "2027-01-03") throw new Error("Winter Lights dates changed");
Object.assign(keep, {
  end: "2027-01-03",
  time: "6-10pm nightly",
  where: "North Carolina Arboretum, Asheville",
  detail: "An open-air walk-through light show in the Arboretum's gardens, every night from Nov 13, 2026 to Jan 3, 2027. Tickets are sold on the Arboretum's site.",
});
dropNoWhere(keep);
const drop = new Set(lights.slice(1).map((e) => e.id));
cal.file.events = ev.filter((e) => !drop.has(e.id));

/* venues that are certain */
let filled = 1;
for (const e of cal.file.events) {
  if (e.where) continue;
  if (e.org === "Asheville Art Museum") {
    e.where = "Asheville Art Museum, 2 South Pack Square, Asheville"; dropNoWhere(e); filled++;
  } else if (e.org === "Asheville Museum of Science" && /^Dinner Under Dinos/.test(e.what)) {
    e.where = "Asheville Museum of Science, 43 Patton Ave, Asheville"; dropNoWhere(e); filled++;
  }
}
if (filled !== 14) throw new Error(`expected to fill 14 venues, filled ${filled}`);

/* repeated city at the end of an address */
let cities = 0;
for (const e of cal.file.events) {
  const m = (e.where || "").match(/^(.*), NC \d{5}, ([^,]+)$/);
  if (m && m[1].includes(", " + m[2].trim())) {
    e.where = m[1];
    cities++;
  }
}

/* long dashes */
let dashed = 0;
for (const e of cal.file.events) if (tidyObj(e, "what")) dashed++;
for (const k of ["series", "watch", "calendars"]) for (const x of cal.file[k]) if (tidyObj(x, "what")) dashed++;
if (DASH.test(JSON.stringify(cal.file))) throw new Error("a long dash is left in calendar.json");
save(cal);

/* Share Markets listing: the year's flyers */
const ev2 = load("events.json");
const shareImg = ev2.file.events.find((e) => e.id === "share-market-self-help-2027-01-06")?.img;
if (!shareImg || shareImg.length !== 2) throw new Error("Share Market flyers not found");
const res = load("resources.json");
const r = res.file.resources.find((x) => x.id === "bountiful-cities-share-markets");
if (!r || r.img) throw new Error("bountiful-cities-share-markets changed");
r.img = shareImg;
save(res);

const cl = load("changelog.json");
cl.file.groups.find((g) => g.id === "added").entries.unshift({ date: "Nov 30 2026",
  what: "Family calendar tidied",
  detail: `Winter Lights at the Arboretum is one listing for the season (Nov 13 to Jan 3) instead of 52 nightly ones, so it no longer crowds "Starting this week". ${filled} listings now say where they are (Winter Lights, the Asheville Art Museum's programs, Dinner Under Dinos). ${dashed} listings read more simply (long dashes replaced) and ${cities} addresses lost a repeated city name. The Share Markets listing shows the 2027 flyers.`,
  source: "scripts/apply-calendar-tidy-2026-11-30.mjs" });
save(cl);
console.log(`Winter Lights folded (${drop.size} nights removed); ${filled} venues filled; ${cities} addresses; ${dashed} entries tidied`);
