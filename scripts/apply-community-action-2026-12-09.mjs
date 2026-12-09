/*
 * 9 Dec 2026, a family handout on Community Action shared by Skylar Belt.
 * Run once.
 *  - Community Action Opportunities weatherization: brought up to date
 *    (services, renters with landlord permission, who gets priority, who
 *    may qualify, Buncombe and Henderson).
 *  - New: Community Action Opportunities Life Works (coaching for one to
 *    three years toward a living-wage job, school and stability).
 *  - New: Mountain Projects, Haywood County's Community Action agency
 *    (weatherization, family support, employment and education support,
 *    Family Self-Sufficiency for families with HUD housing help).
 *  Map points from the US Census geocoder, 9 Dec 2026.
 */
import { readFileSync, writeFileSync } from "node:fs";
const DASH = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");
const load = (f) => { const path = new URL(`../data/${f}`, import.meta.url); return { path, file: JSON.parse(readFileSync(path, "utf8")) }; };
const save = ({ path, file }) => writeFileSync(path, JSON.stringify(file, null, 1) + "\n");
const SRC = "Community Action family handout (Buncombe, Henderson and Haywood), shared by Skylar Belt 9 Dec 2026";
const FED = { sp: "🟠 Interpreter available", spd: "Federally or publicly funded: a free qualified interpreter must be provided on request. Ask for one when you call." };
const blank = { pp: "", ph: "", em: "", w: "", a: "", h: "", os: "", t: "", lv: "", vb: "", note: "" };

const res = load("resources.json");
const list = res.file.resources;
const wx = list.find((r) => r.id === "community-action-opportunities-weatherizatio");
if (!wx || /landlord/.test(wx.d)) throw new Error("weatherization listing");
Object.assign(wx, FED, {
  n: "Community Action Opportunities weatherization (Buncombe and Henderson)",
  a: "25 Gaston St, Asheville NC 28801",
  d: "Free weatherization for income-eligible homes, for a warmer, safer home and lower energy bills: insulating walls, floors and attics, sealing drafts, repairing or replacing heating and cooling systems when eligible, smoke and carbon monoxide detectors, and replacing some inefficient refrigerators. Homeowners and renters can apply; renters need the landlord's permission, and the landlord may be asked to pay toward some work. Priority goes to families with young children, older adults, people with disabilities and households with high energy costs. Families on SNAP (food stamps), SSI or Work First may qualify. Apply on the website or call.",
  t: "Free, Kids / 0-5",
  note: `Openings, funding and waits vary: call to ask what is open now. ${wx.note}`,
  src: `${wx.src}; updated from the ${SRC}`,
});

const add = [
  { ...blank, ...FED, id: "community-action-opportunities-life-works",
    n: "Life Works: coaching toward a living-wage job and stability (Community Action Opportunities)",
    ph: "828-252-2495", w: "communityactionopportunities.org", a: "25 Gaston St, Asheville NC 28801",
    d: "A longer-term program, usually one to three years, with a personal coach who helps a parent set goals, build on strengths and work through barriers: finding a job that pays a living wage, going back to school or finishing career training, resumes and interview practice, finding child care and transportation, working toward stable housing, and budgeting and savings. Money may help with approved costs such as tuition, work uniforms, child care, tools or car repairs, depending on the person's goals, program approval and funding. For people 16 and older who meet income guidelines and are ready to work toward full-time work. Buncombe and Henderson counties. Apply on the website or call.",
    t: "Free, Coaching",
    note: "A job or permanent housing is not needed to apply, and a criminal record or DSS involvement does not rule anyone out. Openings and waits vary: call to ask what is open now. In Haywood County, Mountain Projects runs similar programs (its own listing).",
    sec: "V", secs: ["V", "VIII"], needs: ["V:*", "V:4a", "V:7a", "V:8a", "VIII:*", "VIII:9a", "VIII:17a"],
    src: SRC, new: true },
  { ...blank, ...FED, id: "mountain-projects-haywood-community-action",
    n: "Mountain Projects: weatherization, family support and job help (Haywood County)",
    ph: "828-452-1447", w: "mountainprojects.org", a: "2177 Asheville Rd, Waynesville NC 28786",
    d: "Haywood County's Community Action agency. Weatherization assistance for income-eligible homes to cut energy bills, family support, and employment and education support (jobs, school and training) similar to Life Works (with different eligibility rules). Families with HUD housing assistance can also join its Family Self-Sufficiency program.",
    t: "Free",
    note: "Openings, funding and waits vary: call to ask what is open now. Buncombe and Henderson families go to Community Action Opportunities instead (828-252-2495).",
    sec: "VIII", secs: ["VIII", "V"], needs: ["VIII:*", "VIII:14a", "VIII:6a", "V:*", "V:7a", "V:8a"],
    src: SRC, new: true },
];
for (const r of add) { if (list.some((x) => x.id === r.id)) throw new Error("exists " + r.id); list.push(r); }
res.file.meta.count = list.length;
for (const r of [wx, ...add]) if (DASH.test(JSON.stringify(r))) throw new Error("dash " + r.id);
save(res);

const geo = load("geo.json");
geo.file.places["community-action-opportunities-life-works"] = { lat: 35.580005, lon: -82.557674, matched: "25 GASTON ST, ASHEVILLE, NC, 28801" };
geo.file.places["mountain-projects-haywood-community-action"] = { lat: 35.506147, lon: -82.965037, matched: "2177 ASHEVILLE RD, WAYNESVILLE, NC, 28786" };
save(geo);

const cl = load("changelog.json");
cl.file.groups.find((g) => g.id === "added").entries.unshift({ date: "Dec 9 2026",
  what: "Community Action: Life Works, Mountain Projects, and weatherization updated",
  detail: "New listings for Community Action Opportunities' Life Works coaching program (Buncombe and Henderson) and Mountain Projects, Haywood County's Community Action agency. The CAO weatherization listing now covers renters, who gets priority and who may qualify.",
  source: "scripts/apply-community-action-2026-12-09.mjs" });
save(cl);
console.log("updated weatherization; added Life Works and Mountain Projects; total", list.length);
