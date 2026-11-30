/*
 * Library posters and shared calendars, 30 Nov 2026. Run once.
 *
 * Skylar Belt shared (1) a photo of the "Upcoming programs at Pack Memorial
 * Library" bulletin board, (2) screenshots of a shared Google calendar of
 * free toddler events, and asked for the rest of each source's future
 * events. Personal details on the shared calendar (who made it) are left out.
 *
 *  - Posters: WNC Repair Cafe at Pack (3 Dec), the Winter Craft Fair &
 *    Seasonal Celebration (date read as 14 Dec from a blurry photo), the
 *    Adult Winter Reading Challenge (1 Dec to 27 Feb) and the East Asheville
 *    Spanish conversation group (second Thursday monthly; time not given).
 *    Already in the family calendar and left alone: Pack's Spanish groups,
 *    Pilates and Tech Time. The poetry workshop poster's dates could not be
 *    read. Each poster is cropped from the photo into public/flyers.
 *  - Shared calendar: 5 events; 3 were already on the library calendar.
 *    Added: First Chirps (a Music Together baby music class, per the Town of
 *    Weaverville's events listing via web search) and Mobile Monkey, both at
 *    the Weaverville Library and not on the library's own calendar.
 *  - Parallel source: the "free food and supplies around WNC" Google
 *    calendar (freefoodwnc), whose weekly sites are already listings here.
 *    Its monthly events for Dec and Jan are added: the West Asheville free
 *    market (last Saturday, with free walkers and wheelchairs), Budgie's free
 *    market in Candler (first Saturday) and the Asheville Humane Society's
 *    pet food distribution (last Tuesday).
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
const DASH = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");
const load = (f) => { const path = new URL(`../data/${f}`, import.meta.url); return { path, file: JSON.parse(readFileSync(path, "utf8")) }; };
const save = ({ path, file }) => writeFileSync(path, JSON.stringify(file, null, 1) + "\n");
const jpegSize = (buf) => {
  for (let i = 2; i < buf.length - 9;) {
    if (buf[i] !== 0xFF) { i++; continue; }
    const m = buf[i + 1];
    if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) return { w: buf.readUInt16BE(i + 7), h: buf.readUInt16BE(i + 5) };
    i += 2 + buf.readUInt16BE(i + 2);
  }
  throw new Error("no JPEG frame header");
};
const flyer = (name) => {
  const f = `flyers/${name}.jpg`; const file = new URL(`../public/${f}`, import.meta.url);
  if (!existsSync(file)) throw new Error(`no ${f}`);
  return [{ f, ...jpegSize(readFileSync(file)) }];
};
const POSTER = "Photo of the Pack Memorial Library programs board, shared by Skylar Belt 30 Nov 2026";
const SHARED = "A shared Google calendar of free toddler events, screenshots shared by Skylar Belt 30 Nov 2026";
const FREEFOOD = "Free food and supplies around WNC Google calendar (freefoodwnc), read 30 Nov 2026";
const PACK = "Pack Memorial Library, 67 Haywood St, Asheville";
const WEAV = "Weaverville Library, 41 N Main St, Weaverville";
const WEAV_NOTE = "From a parent's shared calendar, not the library's own calendar: call the Weaverville Library, 828-250-6482, to confirm and to ask about later dates.";

const add = [
  { id: "wnc-repair-cafe-pack-2026-12-03", date: "2026-12-03", time: "10am-1pm", kind: "event",
    what: "WNC Repair Cafe at Pack Library: free clothing and fabric repair", where: PACK,
    detail: "Volunteers repair clothing and fabric items, including backpacks and stuffed animals. Drop in any time from 10 to 1 with your well-loved items.",
    tags: ["Free"], rid: "wnc-repair-cafe", img: flyer("pack-poster-repair-2026"), src: POSTER },
  { id: "pack-winter-craft-fair-2026-12-14", date: "2026-12-14", time: "4:30-6:30pm", kind: "event",
    what: "Winter Craft Fair & Seasonal Celebration (Pack Library)", where: PACK,
    detail: "Make your own cards, gift tags and bookmarks, with music by Pan Harmonia and cookies and hot chocolate.",
    note: "The date was read as Dec 14 from a blurry photo of the poster; check with Pack Library before sending a family.",
    tags: ["Free", "Kids"], rid: "buncombe-county-public-libraries", img: flyer("pack-poster-craft-2026"), src: POSTER },
  { id: "bcpl-adult-winter-reading-challenge-2026-12-01", date: "2026-12-01", end: "2027-02-27", kind: "event",
    what: "Adult Winter Reading Challenge (Buncombe libraries)", where: "Any Buncombe County library branch",
    detail: "Pick up a Winter Reading Challenge sheet from any branch, complete any 10 challenges, then return it to a branch to claim a prize and be entered in the grand prize drawing.",
    tags: ["Free"], rid: "buncombe-county-public-libraries", img: flyer("pack-poster-reading-2026"), src: POSTER },
  ...["2026-12-10", "2027-01-14", "2027-02-11"].map((d) => ({
    id: `spanish-conversation-east-asheville-${d}`, date: d, kind: "event",
    what: "Spanish conversation group (East Asheville Library)", where: "East Asheville Library, 3 Avon Rd, Asheville",
    detail: "A free conversation group, held the second Thursday of every month at the East Asheville branch.",
    note: "The poster gives no time: check the library calendar or ask the branch.",
    tags: ["Free", "Spanish"], rid: "buncombe-county-public-libraries", img: flyer("pack-poster-spanish-2026"), src: POSTER })),
  { id: "first-chirps-weaverville-2026-12-01", date: "2026-12-01", time: "10-11am", kind: "event",
    what: "First Chirps: Jingle Jam (baby music, Weaverville Library)", where: WEAV,
    detail: "A free music and rhythm class for babies and young toddlers, ages 4 to 18 months, with their grown-ups. First Chirps is a Music Together class for babies and caregivers.",
    note: WEAV_NOTE, ages: ["baby", "toddler"], tags: ["Free", "Kids"], src: `${SHARED}; Town of Weaverville events listing for Music Together First Chirps via web search, 30 Nov 2026` },
  { id: "mobile-monkey-weaverville-2026-12-03", date: "2026-12-03", time: "10:30-11:15am", kind: "event",
    what: "Mobile Monkey: toddler movement and stories (Weaverville Library)", where: WEAV,
    detail: "A free, short active movement and story program for toddlers 18 months to 2 years.",
    note: WEAV_NOTE, ages: ["toddler"], tags: ["Free", "Kids"], src: SHARED },
  ...["2026-12-26", "2027-01-30"].map((d) => ({
    id: `wavl-really-really-free-market-${d}`, date: d, time: "1-4pm", kind: "event",
    what: "WAVL Really Really Free Market (West Asheville)", where: "27 Balm Grove Ave, back pavilion behind Trinity United Methodist Church, West Asheville",
    detail: "Monthly free market, last Saturday of the month: bring stuff, take stuff (clothes, winter gear, books, tools, food). Free walkers and wheelchairs are available too, and there is warm vegan food.",
    note: "Families do not need to bring anything to take something.",
    tags: ["Free"], src: FREEFOOD })),
  ...["2026-12-05", "2027-01-02"].map((d) => ({
    id: `budgies-free-market-${d}`, date: d, time: "noon-4pm", kind: "event",
    what: "Budgie's Free Monthly Market (Candler)", where: "Budgie's Bakeshop, 1808 Pisgah Hwy, Candler",
    detail: "Free market on the first Saturday of the month. The outdoor pantry and fridge there are open all the time.",
    tags: ["Free"], rid: "budgie-s-bakery-free-pantry", src: `${FREEFOOD}; hours from the Budgie's listing` })),
  ...["2026-12-29", "2027-01-26"].map((d) => ({
    id: `asheville-humane-pet-food-${d}`, date: d, time: "2-4pm", kind: "event",
    what: "Free pet food and supplies (Asheville Humane Society)", where: "Asheville Humane Society, 800 Fairview Rd, Asheville",
    detail: "Monthly pet food and supply distribution, last Tuesday of the month. If a family cannot come, the helpline, 828-761-2008, can help arrange a pickup.",
    ph: "828-761-2008", tags: ["Free"], rid: "asheville-humane-society", src: FREEFOOD })),
];

const ev = load("events.json");
const res = new Set(load("resources.json").file.resources.map((r) => r.id));
for (const e of add) {
  if (ev.file.events.some((x) => x.id === e.id)) throw new Error(`exists: ${e.id}`);
  if (e.rid && !res.has(e.rid)) throw new Error(`no resource ${e.rid}`);
  if (DASH.test(JSON.stringify(e))) throw new Error(`dash in ${e.id}`);
  ev.file.events.push(e);
}
save(ev);
const cl = load("changelog.json");
cl.file.groups.find((g) => g.id === "added").entries.unshift({ date: "Nov 30 2026",
  what: `${add.length} events from library posters and shared calendars`,
  detail: "From the Pack Memorial Library board: WNC Repair Cafe (Dec 3), the Winter Craft Fair (Dec 14, confirm), the Adult Winter Reading Challenge and the East Asheville Spanish group, with the posters. From a shared toddler calendar: First Chirps and Mobile Monkey at the Weaverville Library. From the free food calendar: the West Asheville free market (Dec 26, Jan 30), Budgie's free market (Dec 5, Jan 2) and the Humane Society's pet food days (Dec 29, Jan 26).",
  source: "scripts/apply-posters-calendars-2026-11-30.mjs" });
save(cl);
console.log(`added ${add.length} events`);
