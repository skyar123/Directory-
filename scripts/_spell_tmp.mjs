import { readFileSync } from "node:fs";
import { buildIndex } from "../src/shortlist.js";
const read = (f) => JSON.parse(readFileSync(new URL(`../data/${f}`, import.meta.url), "utf8"));
const R = read("resources.json").resources.map((r) => ({ id: r.id, name: r.n, tags: r.t || "", detail: r.d || "", address: r.a || "", origSection: r.os || "", needs: r.needs || [], spanish: r.sp || "" }));
const idx = buildIndex(R, read("sniff.json").needs);
for (const q of process.argv.slice(2).join(" ").split("|").map((s) => s.trim())) {
  const t0 = Date.now(); const s = idx.suggest(q); console.log(q.padEnd(22), "->", JSON.stringify(s), (Date.now()-t0)+"ms", "rank", idx.rank(s || q).size);
}
