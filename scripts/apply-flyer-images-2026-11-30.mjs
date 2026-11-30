/*
 * Flyer images on events, 30 Nov 2026. Run once.
 *
 * Skylar Belt asked to keep the flyers shared for events, so event cards can show
 * them. The image files are in public/flyers (published with the site); this
 * script links each one to its events with an `img` list of { f, w, h, label }
 * (w and h are the picture's size in pixels).
 * Only events still to come get a flyer. Every file was saved with its
 * metadata stripped, and the Facebook and Instagram screenshots were cropped
 * to the flyer itself, so no poster's name or account bar is kept.
 *
 * It also adds the Asheville Museum of Science's "Mornings at the Museum:
 * Five and Under" flyer (shared 30 Nov 2026) to the family calendar's
 * listing for Fri 4 Dec 2026: the flyer gives 8 to 10am, which the calendar
 * lacked. And it fixes the museum's web address: the museum's own site is
 * ashevillescience.org (web search, 30 Nov 2026, which also gives 43 Patton
 * Ave and 828-254-7162 from the site's footer); ashevillemuseumofscience.org,
 * which the directory and calendar used, is not the museum's site.
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
const DASH = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");
const load = (f) => { const path = new URL(`../data/${f}`, import.meta.url); return { path, file: JSON.parse(readFileSync(path, "utf8")) }; };
const save = ({ path, file }) => writeFileSync(path, JSON.stringify(file, null, 1) + "\n");
/* a JPEG's width and height, from its frame header, so a card can keep the
   flyer's shape before the picture arrives */
const jpegSize = (buf) => {
  for (let i = 2; i < buf.length - 9;) {
    if (buf[i] !== 0xFF) { i++; continue; }
    const m = buf[i + 1];
    if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) return { w: buf.readUInt16BE(i + 7), h: buf.readUInt16BE(i + 5) };
    i += 2 + buf.readUInt16BE(i + 2);
  }
  throw new Error("no JPEG frame header");
};
const flyer = (f, label) => {
  const file = new URL(`../public/${f}`, import.meta.url);
  if (!existsSync(file)) throw new Error(`no file public/${f}`);
  const { w, h } = jpegSize(readFileSync(file));
  return label ? { f, w, h, label } : { f, w, h };
};
const ES = "En español";

const IMAGES = {
  "community-closet-murphy-oakley-2026-12-09": [flyer("flyers/community-closet-murphy-oakley.jpg")],
  "mountain-strong-open-house-2026-12-17": [flyer("flyers/mountain-strong-open-house.jpg"), flyer("flyers/mountain-strong-open-house-es.jpg", ES)],
  "emote-clothing-swap-2026-12-27": [flyer("flyers/emote-clothing-swap.jpg")],
  "cowboy-christmas-toy-giveaway-2026-12-05": [flyer("flyers/cowboy-christmas-toy-giveaway-2026.jpg")],
  "candler-church-kids-christmas-2026-12-20": [flyer("flyers/candler-church-kids-christmas-2026.jpg")],
  "roar-really-really-free-market-2026-12-13": [flyer("flyers/roar-really-really-free-market-2026-12.jpg")],
  "leicester-christmas-extravaganza-2026-12-18": [flyer("flyers/leicester-christmas-extravaganza-2026.jpg")],
};
const SHARE = [flyer("flyers/share-markets-2027.jpg"), flyer("flyers/share-markets-2027-es.jpg", ES)];

const ev = load("events.json");
let n = 0;
for (const [id, img] of Object.entries(IMAGES)) {
  const e = ev.file.events.find((x) => x.id === id);
  if (!e) throw new Error(`no event ${id}`);
  if (e.img) throw new Error(`${id} already has a flyer`);
  e.img = img; n++;
}
const shares = ev.file.events.filter((x) => x.id.startsWith("share-market-"));
if (shares.length !== 35) throw new Error(`expected 35 Share Market dates, found ${shares.length}`);
for (const e of shares) { if (e.img) throw new Error(`${e.id} already has a flyer`); e.img = SHARE; n++; }
save(ev);

const cal = load("calendar.json");
const WRONG = "https://ashevillemuseumofscience.org/";
const museum = cal.file.events.concat(cal.file.calendars).filter((x) => x.w === WRONG);
if (museum.length !== 6) throw new Error(`expected 6 calendar links to the wrong museum site, found ${museum.length}`);
for (const e of museum) e.w = "https://ashevillescience.org/";
const m = cal.file.events.find((x) => x.id === "pe-e0131");
if (!m || m.what !== "Mornings at the Museum: Five and Under" || m.date !== "2026-12-04" || m.time) throw new Error("pe-e0131 changed");
Object.assign(m, {
  time: "8-10am",
  where: "Asheville Museum of Science, 43 Patton Ave, Asheville",
  detail: "A morning at the museum just for children 5 and under and their grown-ups. The time is from the museum's flyer, shared 30 Nov 2026.",
  note: "The price is from the museum's calendar listing. Ask the museum whether the $5 EBT rate (Museums for All) applies.",
  w: "https://ashevillescience.org/early-years/",
  img: [flyer("flyers/mornings-at-the-museum-2026-12-04.jpg")],
});
n++;
if (DASH.test(JSON.stringify(m))) throw new Error("dash in calendar entry");
save(cal);

const res = load("resources.json");
const r = res.file.resources.find((x) => x.id === "asheville-museum-of-science");
if (!r || r.w !== "ashevillemuseumofscience.org" || r.a || r.ph) throw new Error("asheville-museum-of-science changed");
Object.assign(r, {
  w: "ashevillescience.org",
  a: "43 Patton Ave, Asheville",
  ph: "828-254-7162",
  src: r.src.replace("(ashevillemuseumofscience.org)", "(ashevillescience.org)")
    + "; web address, street address and phone from the museum's own site (ashevillescience.org) via web search, 30 Nov 2026",
});
if (DASH.test(JSON.stringify(r))) throw new Error("dash in museum row");
save(res);

const cl = load("changelog.json");
cl.file.groups.find((g) => g.id === "added").entries.unshift({ date: "Nov 30 2026",
  what: "Flyers on event cards",
  detail: `Event cards now show the flyer when there is one: tap it to see it full size or send it to a family. ${n} upcoming events have one, including the Share Markets (English and Spanish), Mountain Strong's open house, the Cowboy Christmas toy giveaway, Leicester's Christmas Extravaganza and the Museum of Science's Mornings at the Museum on Fri Dec 4, 8 to 10am. The museum's web address is fixed (ashevillescience.org).`,
  source: "scripts/apply-flyer-images-2026-11-30.mjs" });
save(cl);
console.log(`flyers linked to ${n} events; museum links fixed`);
