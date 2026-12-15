/*
 * 15 Dec 2026, shared by Skylar Belt while helping someone find dog food
 * and food without a car. Run once.
 *  - "Mutual aid group chat A" is the mutual aid pet resource chat: renamed
 *    and described as such (same Signal link).
 *  - Free Food WNC shared calendar: the real subscribe link replaces the
 *    "search for it" placeholder.
 *  - New: the pet food pantries list (Proton Drive), the pet pantry
 *    companion list to the WNC Free Food & Supplies guide.
 *  - Asheville Humane Society: the Pet Helpline number from its own Pet
 *    Helpline page (web search, 15 Dec 2026), which may be voicemail only.
 */
import { readFileSync, writeFileSync } from "node:fs";
const DASH = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");
const load = (f) => { const path = new URL(`../data/${f}`, import.meta.url); return { path, file: JSON.parse(readFileSync(path, "utf8")) }; };
const save = ({ path, file }) => writeFileSync(path, JSON.stringify(file, null, 1) + "\n");
const SRC = "Shared by Skylar Belt, 15 Dec 2026";
const R = load("resources.json");
const list = R.file.resources;
const get = (id) => { const r = list.find((x) => x.id === id); if (!r) throw new Error("missing " + id); return r; };

const chat = get("mutual-aid-signal-group-a");
if (/pet/i.test(chat.n)) throw new Error("already renamed");
chat.n = "Mutual aid pet resource chat (public Signal group)";
chat.d = "A public Signal group chat for pet mutual aid: neighbors share and ask for pet food, supplies and pet help. Open the link on a phone with the Signal app installed to join. Good for someone who is struggling to feed a dog or cat.";
chat.src = `${chat.src}; identified as the mutual aid pet resource chat, ${SRC.toLowerCase()}`;

const cal = get("free-food-wnc-shared-calendar");
cal.w = "https://calendar.google.com/calendar/r?cid=ZnJlZWZvb2R3bmNAZ21haWwuY29t";
cal.d = "A Google Calendar of free food happening each day across WNC: distributions, pantries, free meals and markets. Open the link to add it to a Google Calendar, or view it day by day.";
cal.note = "Kept by the WNC Free Food & Supplies guide (tiny.cc/freeinwnc). Times change: check the day's entry before going.";
cal.src = `${cal.src}; subscribe link ${SRC.toLowerCase()}`;

const hs = get("asheville-humane-society");
hs.ph = "828-761-2008 (Pet Helpline)";
hs.w = "ashevillehumane.org/get-help/pet-helpline/";
hs.note = "The Humane Society's own pages disagree on whether the Pet Helpline number is still answered or is voicemail only; its online forms (Get Help on the website) are the surest way in. It also points people to partner food pantries for pet food.";
hs.src = `${hs.src || "Public Edition"}; Pet Helpline number and website from ashevillehumane.org via web search, 15 Dec 2026`;

const pantries = { id: "pet-food-pantries-list", n: "Pet food pantries list (WNC community list)",
  pp: "", sp: "⚪ Not listed - ask", spd: "Not stated in the source. Ask when you call.", ph: "", em: "",
  w: "https://drive.proton.me/urls/YFBGJW21MC#eKKuIRyMftZ5", a: "", h: "",
  d: "A volunteer-kept list of free pet food pantries in Western North Carolina: where to get free dog and cat food. A companion to the WNC Free Food & Supplies guide (tiny.cc/freeinwnc). Opens in a browser from the link.",
  os: "", t: "Free", lv: "", vb: "",
  note: "Pair it with the mutual aid pet resource chat on Signal and the Asheville Humane Society Pet Helpline.",
  sec: "VIII", needs: [], src: SRC, new: true };
if (list.some((x) => x.id === pantries.id)) throw new Error("exists");
list.push(pantries);
R.file.meta.count = list.length;
for (const r of [chat, cal, hs, pantries]) if (DASH.test(JSON.stringify(r))) throw new Error("dash " + r.id);
save(R);

const cl = load("changelog.json");
cl.file.groups.find((g) => g.id === "added").entries.unshift({ date: "Dec 15 2026",
  what: "Pet food help: pantry list, pet resource chat, Pet Helpline number; free food calendar link",
  detail: "A new listing for the WNC pet food pantries list. \"Mutual aid group chat A\" is now named for what it is, the mutual aid pet resource chat. The Free Food WNC calendar has its real link, and the Asheville Humane Society has its Pet Helpline number.",
  source: "scripts/apply-pet-food-links-2026-12-15.mjs" });
save(cl);
console.log("done");
