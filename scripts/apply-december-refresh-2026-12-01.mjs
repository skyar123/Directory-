/*
 * December refresh, 1 Dec 2026. Run once.
 *
 * Wording that went out of date when November ended, and an end date on
 * listings that were only for Thanksgiving 2026. A listing's `until` (its
 * last day) now makes the app leave it out of lists, folders, search and
 * Ask AI the next day; its own page says it ended.
 */
import { readFileSync, writeFileSync } from "node:fs";
const DASH = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");
const load = (f) => { const path = new URL(`../data/${f}`, import.meta.url); return { path, file: JSON.parse(readFileSync(path, "utf8")) }; };
const save = ({ path, file }) => writeFileSync(path, JSON.stringify(file, null, 1) + "\n");
const SRC = "December refresh, 1 Dec 2026 (scripts/apply-december-refresh-2026-12-01.mjs)";
const res = load("resources.json");
const byId = (id) => { const r = res.file.resources.find((x) => x.id === id); if (!r) throw new Error(`no ${id}`); return r; };
const swap = (id, field, from, to) => {
  const r = byId(id);
  if (!(r[field] || "").includes(from)) throw new Error(`${id}.${field} changed`);
  r[field] = r[field].replace(from, to).replace(/\s{2,}/g, " ").trim();
  if (!r.src.includes(SRC)) r.src = `${r.src}; ${SRC}`;
};

/* only for Thanksgiving 2026 */
for (const [id, until] of [["shepherds-table-marion-thanksgiving", "2026-11-26"], ["garren-creek-thanksgiving-boxes-swannanoa", "2026-11-26"], ["community-thanksgiving-marion-2026-11-14", "2026-11-14"]]) {
  const r = byId(id); r.until = until; r.src = `${r.src}; ${SRC}`;
}

swap("community-engagement-markets", "note", " The winter guide says the Nov 25, 2026 Pisgah View market is canceled; not confirmed online, so check the county's market calendar.", "");
swap("haywood-street-congregation-downtown-welcome", "note",
  "serve free feasts with coats on Black Friday, Nov 27, 10am-1pm, and Dec 25-27, and a Sunday breakfast 8:30-10:30am. None of that was confirmed online: in 2022 Haywood Street's Thanksgiving feast was the Wednesday before.",
  "serve free feasts with coats Dec 25-27, and a Sunday breakfast 8:30-10:30am. None of that was confirmed online.");
swap("free-monthly-dads-group-early-childhood", "d", "the next meeting was posted for 11 November 2026.", "the last meeting posted was 11 November 2026, so ask the poster for December's date.");
swap("between-heartbeats-pregnancy-infant-loss-group", "d", "Next dates: Tue Nov 24 and Tue Dec 22, 2026, 6pm.", "Next date: Tue Dec 22, 2026, 6pm.");
swap("between-heartbeats-pregnancy-infant-loss-group", "h", "Tue Nov 24 and Tue Dec 22, 2026, 6pm", "Next: Tue Dec 22, 2026, 6pm");
swap("ymca-wnc-mobile-food-markets", "d", "Its last listed November 2026 stop is Tue Nov 24, 1pm, Hendersonville Family YMCA; check the December schedule before sending anyone.", "Check the December schedule before sending anyone.");
if (DASH.test(JSON.stringify(res.file.resources))) throw new Error("dash");
save(res);

const cl = load("changelog.json");
cl.file.groups.find((g) => g.id === "added").entries.unshift({ date: "Dec 1 2026",
  what: "December refresh: Thanksgiving-only listings retire themselves",
  detail: "Listings that were only for Thanksgiving 2026 now drop out of lists, folders, search and Ask AI on their own (their pages say they ended), and wording that pointed at November dates is updated (the dads group, the pregnancy loss circle, YMCA mobile markets, Haywood Street's holiday meals).",
  source: "scripts/apply-december-refresh-2026-12-01.mjs" });
save(cl);
console.log("December refresh applied");
