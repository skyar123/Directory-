/*
 * Leicester Community Center's 3rd annual Christmas Extravaganza, from a
 * flyer Skylar Belt shared 30 Nov 2026 (a Facebook post; the poster's name is
 * left out). Run once.
 *  - Fri 18 Dec 2026: parents shop for the children in their household aged
 *    10 and under; pre-registration is required, through the flyer's QR code.
 *  - Sat 19 Dec 2026: festivities, no registration needed.
 * The QR code was read from the flyer image: a Sign-Up Genius page. The
 * flyer gives no times and no street address; the center's own page, as the
 * Leicester food row's 23 Nov review note records, is at 2979 New Leicester
 * Hwy, so that address is used with "check the flyer" wording.
 */
import { readFileSync, writeFileSync } from "node:fs";
const DASH = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");
const load = (f) => { const path = new URL(`../data/${f}`, import.meta.url); return { path, file: JSON.parse(readFileSync(path, "utf8")) }; };
const save = ({ path, file }) => writeFileSync(path, JSON.stringify(file, null, 1) + "\n");
const SRC = "Flyer shared by Skylar Belt, 30 Nov 2026; sign-up link read from the flyer's QR code";

const e = {
  id: "leicester-christmas-extravaganza-2026-12-18", date: "2026-12-18", end: "2026-12-19", kind: "event",
  time: "Fri Dec 18 (shop for kids, register first) and Sat Dec 19 (festivities)",
  what: "Christmas Extravaganza: shop for your kids (Leicester Community Center)",
  where: "Leicester Community Center, 2979 New Leicester Hwy, Leicester",
  detail: "Leicester Community Center's 3rd annual Christmas Extravaganza. On Friday night, Dec 18, parents and caregivers shop for "
    + "the children in their household aged 10 and under; pre-registration is required. Saturday, Dec 19 has festivities with no "
    + "registration needed.",
  note: "Register before Friday at the Sign-Up Genius link (the flyer's QR code). The flyer gives no times, so check the sign-up "
    + "page or call the center for them.",
  w: "signupgenius.com/go/4090F49AEA628A7F94-67822394-leicester",
  tags: ["Free", "Kids"], src: SRC,
};
if (DASH.test(JSON.stringify(e))) throw new Error("dash in event");
const ev = load("events.json");
if (ev.file.events.some((x) => x.id === e.id)) throw new Error("event exists");
ev.file.events.push(e);
save(ev);

const cl = load("changelog.json");
cl.file.groups.find((g) => g.id === "added").entries.unshift({ date: "Nov 30 2026",
  what: "Leicester Christmas Extravaganza, Dec 18 and 19",
  detail: "Leicester Community Center: on Friday Dec 18, parents shop for their children aged 10 and under (register first at the Sign-Up Genius link from the flyer's QR code); Saturday Dec 19 festivities need no registration. On the Events tab.",
  source: "scripts/apply-leicester-christmas-2026-11-30.mjs" });
save(cl);
console.log("added the Leicester Christmas Extravaganza");
