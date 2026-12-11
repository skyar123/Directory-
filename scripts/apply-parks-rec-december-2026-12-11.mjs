/*
 * 11 Dec 2026. Asheville Parks & Recreation's events for the rest of
 * December, read from the city's own pages that day (Skylar asked for
 * Parks department events to be pulled in):
 *  - "Celebrate the Season with Asheville's 2026 Holly Jolly Holidays Event
 *    Guide" (ashevillenc.gov/news/asheville-holiday-events-2026/);
 *  - "The Big Fish swims back to the River Arts District" (Dec 12).
 * Events from 11 Dec on. APR Holiday Camp is already on the family
 * calendar, so it is not added again. The city's events API
 * (ashevillenc.gov/wp-json/tribe/events/v1/) lists only board meetings,
 * so the news posts are the source to check each month.
 * Also checked: Arms Around ASD (armsaroundasd.org/events) has no dates
 * until 2027 and is closed Dec 20 to Jan 9; its listing says so.
 */
import { readFileSync, writeFileSync } from "node:fs";
const DASH = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");
const load = (f) => { const path = new URL(`../data/${f}`, import.meta.url); return { path, file: JSON.parse(readFileSync(path, "utf8")) }; };
const save = ({ path, file }) => writeFileSync(path, JSON.stringify(file, null, 1) + "\n");
const GUIDE = "Asheville Parks & Recreation, 2026 Holly Jolly Holidays Event Guide (ashevillenc.gov), read 11 Dec 2026";
const W = "https://www.ashevillenc.gov/news/asheville-holiday-events-2026/";
const REG = "Sign up at ashevillenc.gov (Parks & Recreation, Register Online) or call the community center.";
const MO = "Murphy-Oakley Community Center, 749 Fairview Rd, Asheville";
const TR = "asheville-parks-rec-therapeutic-recreation", APR = "asheville-parks-recreation";
const ev = (id, date, time, what, where, detail, extra = {}) => ({
  id: `apr-${id}-${date}`, date, time, kind: "event", what, where, detail, tags: ["Free"], rid: APR, src: GUIDE, w: W, ...extra });
const add = [
  ev("tr-candlelight-stroll", "2026-12-11", "5:30-9pm", "Therapeutic Recreation After Dark: Candlelight Stroll (teens and adults with disabilities)", `Meet at ${MO}`,
    "A road trip to Weaverville's Candlelight Stroll and Winter Wonderland with other teens and adults with disabilities. $5, ages 14 and up.", { tags: [], rid: TR, note: `Advance registration required. ${REG}` }),
  ev("candy-cane-flashlight-hunt", "2026-12-11", "5:30-7pm", "Candy Cane Flashlight Hunt (Murphy-Oakley Park)", "Murphy-Oakley Park, 749 Fairview Rd, Asheville",
    "Hot chocolate and a hunt for candy canes and treasures in the dark. Bring a flashlight or headlamp. Free, all ages.", { tags: ["Free", "Kids"] }),
  ev("drop-and-swap", "2026-12-11", "5:30-7pm", "Drop & Swap: clothes, books and home goods (Burton Street)", "Burton Street Community Center, 134 Burton St, Asheville",
    "Bring gently used clothing, books and home goods to swap with neighbors, and leave with something new-to-you. Free, all ages.", { note: `Advance registration required. ${REG}` }),
  ev("santas-workshop-morning", "2026-12-12", "9-11am", "A Morning at Santa's Workshop (ages 2 to 10)", "Stephens-Lee Community Center, 30 George Washington Carver Ave, Asheville",
    "Decorate cookies, make ornaments and reindeer food, write letters to Santa and take photos with him. $5 per child, ages 2 to 10 with an adult.", { tags: ["Kids"], ages: ["toddler", "preschool", "school"] }),
  ev("holiday-bingo", "2026-12-12", "12-2pm", "Holiday Bingo & Festive Fun (Burton Street)", "Burton Street Community Center, 134 Burton St, Asheville",
    "Holiday bingo for the whole family. Free, all ages.", { note: `Advance registration required. ${REG}` }),
  ev("holiday-vendor-festival", "2026-12-12", "1-5pm", "Holiday Vendor Festival (Shiloh), Dec 12 and 13", "Linwood Crump Shiloh Community Center, 121 Shiloh Rd, Asheville",
    "Two days of local makers, artisans and food trucks. Free to get in and shop.", { end: "2026-12-13", tags: ["Free admission"] }),
  { id: "big-fish-river-arts-celebration-2026-12-12", date: "2026-12-12", time: "3-7pm", kind: "event",
    what: "The Big Fish returns: lantern making, puppet parade and lighting (River Arts District)",
    where: "Cotton Mill Studios, 122 Riverside Dr, then the Craven Street Boat Launch, Asheville",
    detail: "Free drop-in lantern making from upcycled bottles at Cotton Mill Studios, 3 to 5pm. At 5:30pm a river parade with giant puppets walks to the Craven Street Boat Launch, and at 6pm the Big Fish (Trash Trout) sculpture is lit up again, with hot drinks and snacks.",
    note: "The Craven Street Boat Launch parking area is closed 4 to 7pm for the event.",
    tags: ["Free", "Kids"], rid: APR, src: "City of Asheville news, \"The Big Fish swims back to the River Arts District\", read 11 Dec 2026",
    w: "https://www.ashevillenc.gov/news/the-big-fish-swims-back-to-the-river-arts-district-community-celebration-planned-for-dec-12/" },
  ev("tr-adult-crafting-cookies", "2026-12-15", "10am-12pm", "Therapeutic Recreation Adult Crafting: Holiday Cookies (adults with disabilities)", MO,
    "Decorate holiday cookies. Free, ages 17 and up with disabilities. Two sessions: 10 to 11am and 11am to noon.", { rid: TR, note: `Advance registration required. ${REG}` }),
  ev("jingle-bell-toddler-party", "2026-12-16", "10am-12pm", "Jingle Bell Toddler Party (ages 4 and under)", "Stephens-Lee Community Center, 30 George Washington Carver Ave, Asheville",
    "Inflatables, toys, activity stations, a snowball toss and festive snacks. $5 per child, ages 4 and under with an adult.", { tags: ["Kids"], ages: ["baby", "toddler", "preschool"] }),
  ev("tr-adult-movement-hockey", "2026-12-16", "10am-12pm", "Therapeutic Recreation Adult Movement: Hockey (adults with disabilities)", "Tempie Avery Montford Community Center, 34 Pearson Dr, Asheville",
    "Gym-floor hockey adapted for all skill levels. Free, ages 17 and up with disabilities.", { rid: TR, note: `Advance registration required. ${REG}` }),
  ev("candy-cane-flashlight-hunt-malvern", "2026-12-16", "5:30-7pm", "Candy Cane Flashlight Hunt (Malvern Hills Park)", "Malvern Hills Park, Asheville (the guide also names Murphy-Oakley Park)",
    "Hot chocolate and a hunt for candy canes and treasures in the dark. Bring a flashlight or headlamp. Free, all ages.", { tags: ["Free", "Kids"],
      note: "The city's guide gives both parks for this date; check which one before going." }),
  ev("tr-club-connect-ornaments", "2026-12-17", "4-6pm", "Therapeutic Recreation Club Connect: Light Up Ornaments (ages 6 to 22 with disabilities)", MO,
    "Make friends and craft light-up ornaments. $5, ages 6 to 22 with disabilities.", { tags: ["Kids"], rid: TR, note: `Advance registration required. ${REG}` }),
];
const E = load("events.json");
for (const e of add) {
  if (!e.end) delete e.end;
  if (E.file.events.some((x) => x.id === e.id)) throw new Error("exists " + e.id);
  if (DASH.test(JSON.stringify(e))) throw new Error("dash " + e.id);
  E.file.events.push(e);
}
save(E);

/* Arms Around ASD: its own listing, at Asheville Mall */
const R = load("resources.json");
const id = "arms-around-asd";
if (R.file.resources.some((r) => r.id === id)) throw new Error("exists " + id);
const r = { id, n: "Arms Around ASD (Asheville Mall): low-cost self-care, classes and coaching for autistic people and families",
  pp: "", sp: "⚪ Not listed - ask", spd: "Not stated in the source. Ask when you call.",
  ph: "828-424-7604", em: "armsaroundasd@gmail.com", w: "armsaroundasd.org",
  a: "Asheville Mall, 3 Tunnel Rd, Suite L-40, Asheville NC 28805",
  d: "A volunteer-run nonprofit for autistic people of all ages and abilities and the people who care for or work with them: families, caregivers, teachers and therapists. Low-cost or free massage and bodywork, reiki, acupuncture, foot rubs, chair yoga and dance, health and dental screenings, executive functioning coaching, mindfulness and support groups, social groups, stop-motion animation workshops, a transitions navigator, and the Big Hug Boutique, where autistic adults can sell art and get work experience. No one is turned away for inability to pay.",
  h: "Closed Dec 20, 2026 to Jan 9, 2027", os: "", t: "Free or low cost, All ages, Family support",
  lv: "", vb: "",
  note: "Most group classes can be booked online from the website's Sign Up/Calendar page; other services are by appointment through the office. Its events page has no dates until 2027.",
  sec: "IX", secs: ["IX", "IV"], needs: ["IX:*", "IV:*", "IV:4a", "IV:7a"],
  src: "armsaroundasd.org (home, contact, services, sign-up and events pages), read 11 Dec 2026; Skylar asked for its events", new: true };
if (DASH.test(JSON.stringify(r))) throw new Error("dash arms");
R.file.resources.push(r);
R.file.meta.count = R.file.resources.length;
save(R);
const G = load("geo.json");
G.file.places[id] = { lat: 35.597546, lon: -82.535887, matched: "3 TUNNEL RD, ASHEVILLE, NC, 28805" };
save(G);

const cl = load("changelog.json");
cl.file.groups.find((g) => g.id === "added").entries.unshift({ date: "Dec 11 2026",
  what: "Parks & Rec December events and Arms Around ASD",
  detail: "Twelve Asheville Parks & Recreation events for Dec 11 to 17 (flashlight hunts, Santa's Workshop, a toddler party, a swap, bingo, the vendor festival, the Big Fish celebration and Therapeutic Recreation outings), and a listing for Arms Around ASD at Asheville Mall.",
  source: "scripts/apply-parks-rec-december-2026-12-11.mjs" });
save(cl);
console.log("added", add.length, "events and Arms Around ASD");
