/*
 * Every listing with a street address as a Google My Maps import, so the
 * team can see the whole directory on one map: color-coded by what it
 * helps with, an emoji in each name, and a full card (summary, phone,
 * hours, address, Spanish access, website, link back to the app).
 *
 * Coordinates come from data/geo.json (US Census geocoder, 4 Dec 2026).
 * Built on every `vite build` (see vite.config.js) into dist/map/:
 *   wnc-resources.kml   import into Google My Maps (keeps colors)
 *   wnc-resources.csv   the same as a spreadsheet (latitude and longitude)
 *
 *   node scripts/map.mjs [outDir]   builds them by hand (default dist/map)
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const read = (f) => JSON.parse(readFileSync(new URL(`../data/${f}`, import.meta.url), "utf8"));
const SITE = "https://hilarious-bienenstitch-783e5e.netlify.app/";

import { CATEGORIES } from "../src/mapCategories.js";
export { CATEGORIES };
export const categoryOf = (r) => CATEGORIES.find((c) => c.test(r));
const abgr = (rgb) => "ff" + rgb.slice(4, 6) + rgb.slice(2, 4) + rgb.slice(0, 2);

const xml = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const link = (w) => (w ? (w.startsWith("http") ? w : "https://" + w) : "");
const lang = (sp) => (sp || "").replace(/^[^A-Za-z]+/, "");
/* the first sentence or two of the write-up */
const summary = (d) => {
  const t = (d || "").replace(/\s+/g, " ").trim();
  if (t.length <= 260) return t;
  const cut = t.slice(0, 260);
  const end = cut.lastIndexOf(". ");
  return (end > 80 ? cut.slice(0, end + 1) : cut + "…");
};

export function mapRows() {
  const geo = read("geo.json").places;
  const sec = Object.fromEntries(read("sniff.json").sections.map((s) => [s.id, s.name]));
  return read("resources.json").resources
    .filter((r) => geo[r.id] && !/\bclosed\b/i.test(r.n) && !(r.until && r.until < new Date().toISOString().slice(0, 10)))
    .map((r) => ({ r, g: geo[r.id], c: categoryOf({ ...r, needs: r.needs || [] }), section: sec[r.sec] || "" }));
}

export function kml(rows) {
  const styles = CATEGORIES.map((c) => `
  <Style id="cat-${c.id}">
   <IconStyle><color>${abgr(c.rgb)}</color><scale>1</scale>
    <Icon><href>https://www.gstatic.com/mapspro/images/stock/503-wht-blank_maps.png</href></Icon>
   </IconStyle>
   <LabelStyle><scale>0</scale></LabelStyle>
  </Style>`).join("");
  const placemark = ({ r, g, c, section }) => {
    const url = link(r.w);
    const page = `${SITE}#/r/${encodeURIComponent(r.id)}`;
    const rowsHtml = [
      r.ph && `<b>Phone:</b> ${xml(r.ph)}`,
      r.h && `<b>Hours:</b> ${xml(r.h)}`,
      r.a && `<b>Address:</b> ${xml(r.a)}`,
      lang(r.sp) && !/not listed/i.test(r.sp) && `<b>Spanish:</b> ${xml(lang(r.sp))}`,
      url && `<b>Website:</b> <a href="${xml(url)}">${xml(r.w)}</a>`,
      r.note && `<b>Good to know:</b> ${xml(summary(r.note))}`,
      `<a href="${xml(page)}">Open the full listing in the directory</a>`,
    ].filter(Boolean).join("<br>");
    const desc = `${xml(summary(r.d))}<br><br>${rowsHtml}<br><br><i>${xml(c.label)}. Hours and openings change: call first.</i>`;
    const data = [["Category", `${c.emoji} ${c.label}`], ["Phone", r.ph], ["Hours", r.h], ["Address", r.a], ["Spanish", lang(r.sp)], ["Website", url], ["Directory section", section], ["Directory link", page]]
      .map(([k, v]) => `<Data name="${k}"><value>${xml(v || "")}</value></Data>`).join("");
    return `
   <Placemark>
    <name>${xml(`${c.emoji} ${r.n}`)}</name>
    <description><![CDATA[${desc}]]></description>
    <styleUrl>#cat-${c.id}</styleUrl>
    <ExtendedData>${data}</ExtendedData>
    <Point><coordinates>${g.lon},${g.lat},0</coordinates></Point>
   </Placemark>`;
  };
  const folders = CATEGORIES.map((c) => {
    const inC = rows.filter((x) => x.c.id === c.id);
    return inC.length ? `
  <Folder><name>${xml(`${c.emoji} ${c.label} (${inC.length})`)}</name>${inC.map(placemark).join("")}
  </Folder>` : "";
  }).join("");
  return `<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
 <Document>
  <name>WNC Family Resource Directory map</name>
  <description>Every listing with a street address in the WNC Family Resource Directory (${SITE}), color-coded by what it helps with. Hours and openings change: call before sending a family.</description>${styles}${folders}
 </Document>
</kml>
`;
}

export function csv(rows) {
  const cols = ["Name", "Category", "Latitude", "Longitude", "Phone", "Hours", "Address", "Spanish", "Website", "Summary", "Directory link"];
  const q = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  return [cols.map(q).join(","), ...rows.map(({ r, g, c }) => [r.n, `${c.emoji} ${c.label}`, g.lat, g.lon, r.ph, r.h, r.a, lang(r.sp), link(r.w), summary(r.d), `${SITE}#/r/${r.id}`].map(q).join(","))].join("\n") + "\n";
}

export function buildMap(outDir) {
  const rows = mapRows();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/wnc-resources.kml`, kml(rows));
  writeFileSync(`${outDir}/wnc-resources.csv`, csv(rows));
  const counts = {};
  for (const x of rows) counts[x.c.label] = (counts[x.c.label] || 0) + 1;
  return { places: rows.length, counts };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  console.log(buildMap(process.argv[2] || fileURLToPath(new URL("../dist/map", import.meta.url))));
}
