/*
 * 12 Dec 2026. Skylar asked why the Marshall Christmas parade was missing:
 * no source the app reads covers town parades, tree lightings or Santa
 * events. The parades still ahead on 12 Dec in the directory's area, from:
 *  - 828newsNOW, "Christmas parades and tree-lighting ceremonies in
 *    Asheville and WNC: 2026 schedule" (Marshall, Fairview);
 *  - WNC Times, 2026 county-by-county guide to WNC Christmas parades
 *    (Marshall, Fairview, Hot Springs);
 *  - Chimney Rock State Park's Santa on the Chimney, from a web search.
 * choosemarshall.com is Marshall, Michigan, not Marshall NC: not used.
 * docs/event-sources.md now lists where these come from each year.
 */
import { readFileSync, writeFileSync } from "node:fs";
const DASH = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");
const load = (f) => { const path = new URL(`../data/${f}`, import.meta.url); return { path, file: JSON.parse(readFileSync(path, "utf8")) }; };
const save = ({ path, file }) => writeFileSync(path, JSON.stringify(file, null, 1) + "\n");
const N828 = "828newsNOW 2026 Christmas parade and tree-lighting schedule, read 12 Dec 2026";
const WNCT = "WNC Times 2026 county-by-county guide to WNC Christmas parades, read 12 Dec 2026";
const add = [
  { id: "marshall-christmas-parade-2026-12-12", date: "2026-12-12", time: "11am", kind: "event",
    what: "Marshall Christmas Parade", where: "Downtown Marshall (Main Street)",
    detail: "Madison County's annual Christmas parade through downtown Marshall. Free.",
    note: "The ROAR Really Really Free Market is in Marshall the next day (Sun Dec 13, 2 to 5pm).",
    tags: ["Free", "Kids"], src: `${N828}; ${WNCT}`,
    w: "https://828newsnow.com/news/228822-christmas-parades-and-tree-lighting-ceremonies-in-asheville-and-wnc-2026-schedule/" },
  { id: "fairview-holiday-parade-2026-12-12", date: "2026-12-12", time: "10am", kind: "event",
    what: "Fairview Holiday Parade", where: "Starts at TE Connectivity, 1396 Charlotte Hwy, Fairview, heading west past Fairview Library and Fairview Elementary",
    detail: "Fairview's holiday parade along Charlotte Highway. Free.",
    tags: ["Free", "Kids"], src: `${N828}; ${WNCT}`,
    w: "https://828newsnow.com/news/228822-christmas-parades-and-tree-lighting-ceremonies-in-asheville-and-wnc-2026-schedule/" },
  { id: "hot-springs-holiday-parade-2026-12-12", date: "2026-12-12", time: "4pm", kind: "event",
    what: "Hot Springs Holiday Parade", where: "Downtown Hot Springs",
    detail: "Hot Springs' holiday parade through downtown. Free.",
    note: "Only one guide lists it: check with the Town of Hot Springs before driving out.",
    tags: ["Free", "Kids"], src: WNCT,
    w: "https://wnctimes.com/article/sleigh-bells-and-main-streets-your-complete-2026-county-by-county-guide-to-wnc-christmas-parades" },
  { id: "chimney-rock-santa-on-the-chimney-2026-12-12", date: "2026-12-12", time: "From 11am", kind: "event",
    what: "Santa on the Chimney: Santa rappels down Chimney Rock", where: "Chimney Rock State Park, Chimney Rock",
    detail: "Santa climbs down the rock face, with holiday activities for kids. Park admission applies.",
    note: "From a web search, not the park's own page: check times and tickets with the park before going.",
    tags: ["Kids"], src: "Web search of holiday guides, 12 Dec 2026" },
];
const E = load("events.json");
for (const e of add) {
  if (E.file.events.some((x) => x.id === e.id)) throw new Error("exists " + e.id);
  if (DASH.test(JSON.stringify(e))) throw new Error("dash " + e.id);
  E.file.events.push(e);
}
save(E);
const cl = load("changelog.json");
cl.file.groups.find((g) => g.id === "added").entries.unshift({ date: "Dec 12 2026",
  what: "Christmas parades on Dec 12: Marshall, Fairview, Hot Springs; Santa on the Chimney",
  detail: "The parades still ahead this season in the directory's area, from the 828newsNOW and WNC Times parade guides. docs/event-sources.md now lists where town parades, tree lightings and other family events come from, so they are checked every year.",
  source: "scripts/apply-parades-2026-12-12.mjs" });
save(cl);
console.log("added", add.length);
