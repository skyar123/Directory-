/*
 * Every flyer from the chat history, 30 Nov 2026. Run once.
 *
 * Skylar Belt asked to import all the flyer photos uploaded in this chat,
 * not only those for events still to come (scripts/apply-flyer-images-
 * 2026-11-30.mjs did those). This links the rest to their events, which the
 * Events tab keeps under "Already happened", and puts the Code Purple
 * 2026-2027 season sheet (sites, entry rules, how to find out it is called)
 * on the two Code Purple listings, since the season runs to 30 Apr 2027.
 *
 * Phone screenshots were cropped to the flyer (status bar, viewer bar and an
 * Instagram account bar removed); every file has its metadata stripped.
 * Left out: app screenshots, an Eventbrite page screenshot (CCH and YMCA
 * food distribution), page 1 of the FCC notice for the alert test, and the
 * Projexx free store flyer (14 Nov), which has no event here.
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
const DASH = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");
const load = (f) => { const path = new URL(`../data/${f}`, import.meta.url); return { path, file: JSON.parse(readFileSync(path, "utf8")) }; };
const save = ({ path, file }) => writeFileSync(path, JSON.stringify(file, null, 1) + "\n");
/* a JPEG's width and height, from its frame header */
const jpegSize = (buf) => {
  for (let i = 2; i < buf.length - 9;) {
    if (buf[i] !== 0xFF) { i++; continue; }
    const m = buf[i + 1];
    if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) return { w: buf.readUInt16BE(i + 7), h: buf.readUInt16BE(i + 5) };
    i += 2 + buf.readUInt16BE(i + 2);
  }
  throw new Error("no JPEG frame header");
};
const flyer = (name, label) => {
  const f = `flyers/${name}.jpg`;
  const file = new URL(`../public/${f}`, import.meta.url);
  if (!existsSync(file)) throw new Error(`no file public/${f}`);
  const { w, h } = jpegSize(readFileSync(file));
  return label ? { f, w, h, label } : { f, w, h };
};
const ES = "En español";

const EVENTS = {
  "christmas-blessings-candler-2026-11-21": [flyer("christmas-blessings-candler-2026")],
  "code-purple-2026-11-13": [flyer("code-purple-2026-11", "Nov 13 and 14"), flyer("code-purple-season-2026-27", "Season details")],
  "eblen-turkey-giveaway-2026-11-20": [flyer("eblen-turkey-giveaway-2026")],
  "salvation-army-angel-tree-registration-2026-11": [flyer("angel-tree-registration-2026")],
  "bounty-soul-artspace-moved-2026-11-21": [flyer("bounty-soul-artspace-moved-2026-11-21", "Location change"), flyer("bounty-soul-thanksgiving-week-2026", "Thanksgiving week")],
  "bounty-soul-thanksgiving-week-2026-11-25": [flyer("bounty-soul-thanksgiving-week-2026")],
  "community-closet-murphy-oakley-2026-11-18": [flyer("community-closet-murphy-oakley")],
  "restoration-house-haircuts-2026-11-17": [flyer("restoration-house-haircuts-2026-11-17")],
  "mountain-strong-open-house-2026-11-21": [flyer("mountain-strong-open-house"), flyer("mountain-strong-open-house-es", ES)],
  "ywam-food-truck-thanksgiving-2026-11-20": [flyer("ywam-food-truck-2026-11-20")],
  "manna-community-market-shiloh-2026-11-18": [flyer("manna-community-market-shiloh-2026-11-18")],
  "emote-clothing-swap-2026-11-29": [flyer("emote-clothing-swap")],
  "wavl-really-really-free-market-2026-11-28": [flyer("wavl-really-really-free-market-2026-11")],
};

const ev = load("events.json");
for (const [id, img] of Object.entries(EVENTS)) {
  const e = ev.file.events.find((x) => x.id === id);
  if (!e) throw new Error(`no event ${id}`);
  if (e.img) throw new Error(`${id} already has a flyer`);
  e.img = img;
}
save(ev);

const res = load("resources.json");
const season = [flyer("code-purple-season-2026-27")];
for (const id of ["code-purple", "code-purple-winter-shelter-free-art-rides-to"]) {
  const r = res.file.resources.find((x) => x.id === id);
  if (!r) throw new Error(`no resource ${id}`);
  if (r.img) throw new Error(`${id} already has a flyer`);
  r.img = season;
  r.src = `${r.src}; Code Purple 2026-2027 season sheet (Asheville-Buncombe Continuum of Care), photo shared by Skylar Belt 16 Nov 2026`;
  if (DASH.test(JSON.stringify(r))) throw new Error(`dash in ${id}`);
}
save(res);

const n = Object.keys(EVENTS).length;
const cl = load("changelog.json");
cl.file.groups.find((g) => g.id === "added").entries.unshift({ date: "Nov 30 2026",
  what: "Every flyer from the chat, and Code Purple's season sheet",
  detail: `${n} more events have their flyer, including past ones under "Already happened" (Christmas Blessings, the Eblen turkey giveaway, Angel Tree registration, Bounty & Soul's November changes, MANNA's Shiloh market, YWAM's food truck, Restoration House haircuts and the West Asheville free market). The Code Purple listings now show the 2026-2027 season sheet: where to go, who each site takes, entry rules and how to hear when it is called.`,
  source: "scripts/apply-flyer-history-2026-11-30.mjs" });
save(cl);
console.log(`flyers linked to ${n} more events and 2 Code Purple listings`);
