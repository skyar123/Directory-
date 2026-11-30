/*
 * Eblen Saint Nicholas Project correction, 30 Nov 2026. Run once.
 *
 * Skylar Belt corrected the listing: Eblen does NOT ask for proof of custody
 * or guardianship at pick-up. The "bring proof" advice came from past years'
 * announcements; it is removed from the sign-up event and the Saint Nicholas
 * listing, and both now say plainly that no proof is asked for.
 */
import { readFileSync, writeFileSync } from "node:fs";
const DASH = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");
const load = (f) => { const path = new URL(`../data/${f}`, import.meta.url); return { path, file: JSON.parse(readFileSync(path, "utf8")) }; };
const save = ({ path, file }) => writeFileSync(path, JSON.stringify(file, null, 1) + "\n");
const SRC = "correction from Skylar Belt, 30 Nov 2026: no proof of custody or guardianship is asked";
const NOT_ASKED = "Eblen does not ask for proof of custody or guardianship.";

const ev = load("events.json");
const e = ev.file.events.find((x) => x.id === "eblen-saint-nicholas-signup-2026-11-16");
if (!e || e.note !== "Bring proof of custody or guardianship when picking up (asked in past years).") throw new Error("eblen sign-up event changed");
e.note = NOT_ASKED;
e.src = `${e.src}; ${SRC}`;
if (DASH.test(JSON.stringify(e))) throw new Error("dash in event");
save(ev);

const res = load("resources.json");
const r = res.file.resources.find((x) => x.id === "eblen-saint-nicholas-project-christmas");
const OLD = " In past years Eblen asked for proof of custody or guardianship when picking up (for example the children's Social Security cards, Medicaid cards or passports), so tell families to bring one.";
if (!r || !r.d.includes(OLD)) throw new Error("eblen-saint-nicholas-project-christmas changed");
r.d = r.d.replace(OLD, ` ${NOT_ASKED}`);
r.src = `${r.src}; ${SRC}`;
if (DASH.test(JSON.stringify(r))) throw new Error("dash in row");
save(res);

const cl = load("changelog.json");
cl.file.groups.find((g) => g.id === "added").entries.unshift({ date: "Nov 30 2026",
  what: "Eblen Saint Nicholas Project: no custody papers needed",
  detail: "The sign-up event and the listing told families to bring proof of custody or guardianship, from past years' announcements. Eblen does not ask for it; both now say so.",
  source: "scripts/apply-eblen-custody-2026-11-30.mjs" });
save(cl);
console.log("Eblen custody wording corrected");
