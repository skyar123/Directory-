/*
 * Changelog entry for the ease-of-use changes, 29 Nov 2026. Run once. The
 * changes are in src/ (see docs/ease-of-use-plan.md); this tells staff what
 * is different.
 */
import { readFileSync, writeFileSync } from "node:fs";
const path = new URL("../data/changelog.json", import.meta.url);
const cl = JSON.parse(readFileSync(path, "utf8"));
const entry = {
  date: "Nov 29 2026",
  what: "Easier for teammates who are less comfortable with technology",
  detail: "The colored need boxes on Home now open a simple page for that need, with the programs to call first at the top. "
    + "Search forgives spelling (\"dipers\" shows diapers) and understands OT, PT, SLP, Mtn and AVL. Each phone number has its own "
    + "call button, street addresses have a Directions button, and Send to a family opens the phone's own menu to text or email "
    + "the phone, address and hours. Badges say \"Checked Aug 2026\" instead of codes. Edit and Mark checked moved under Staff "
    + "tools. The phone's Back button closes the crisis panel. More has a Larger text switch, and Home shows a three-step "
    + "How this works card until you tap Got it. Today shows what starts this week first.",
  source: "src/ (see docs/ease-of-use-plan.md)",
};
if (/[–—]/.test(JSON.stringify(entry))) throw new Error("dash in changelog entry");
const added = cl.groups.find((g) => g.id === "added");
if (added.entries.some((e) => e.what === entry.what)) throw new Error("already added");
added.entries.unshift(entry);
writeFileSync(path, JSON.stringify(cl, null, 1) + "\n");
console.log("changelog entry added");
