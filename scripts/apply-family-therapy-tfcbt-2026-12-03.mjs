/*
 * Family therapy and TF-CBT findings, 3 Dec 2026. Run once.
 *
 * From the 20 Nov to 3 Dec 2026 research on Medicaid family therapy and
 * TF-CBT for young children, Skylar Belt's calls, and two voicemails she shared:
 *  - Eliada Counseling Center gets its own listing. Luke McKenzie, clinical
 *    director, confirmed family counseling and Medicaid (voicemail, 1 Dec).
 *  - Your Next Chapter Counseling: family therapy confirmed (Katie, voicemail),
 *    main number fixed, how to book, plans, Samantha Morgan (CPP).
 *  - Flourish, Winter to Spring, RHA (TF-CBT), Mountain CAC, CARING for
 *    Children, the Aspire / Children's Hope Alliance row, MAHEC, Clarvida and
 *    Family Preservation Services, Vaya, custody mediation: filled in or fixed.
 *  - New: Carolina Pediatric Therapy behavioral health (TF-CBT), Ellie Mental
 *    Health Asheville-Central, Jessie Cave, LCMHC.
 *  - Skylar's rulings (1 Dec 2026): Children's Hope Alliance's Buncombe
 *    location is foster care only, no therapy; MAHEC does not do family therapy.
 *  - Flag: RHA's own site no longer backs the "24/7 walk-in" on two RHA rows.
 */
import { readFileSync, writeFileSync } from "node:fs";
const DASH = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");
const load = (f) => { const path = new URL(`../data/${f}`, import.meta.url); return { path, file: JSON.parse(readFileSync(path, "utf8")) }; };
const save = ({ path, file }) => writeFileSync(path, JSON.stringify(file, null, 1) + "\n");
const SCRIPT = "scripts/apply-family-therapy-tfcbt-2026-12-03.mjs";
const tag = (s) => `${s} (${SCRIPT})`;

const res = load("resources.json");
const R = res.file.resources;
const get = (id) => { const r = R.find((x) => x.id === id); if (!r) throw new Error(`missing row ${id}`); return r; };
const addNeeds = (r, keys) => { r.needs = [...new Set([...(r.needs || []), ...keys])]; };
const addSecs = (r, secs) => { r.secs = [...new Set([...(r.secs || [r.sec]), ...secs])]; };
const addSrc = (r, s) => { r.src = `${r.src}; ` + tag(s); };

/* new rows get the same field order as the rest of the file */
const blank = { pp: "", sp: "⚪ Not listed - ask", spd: "Not stated in the source. Ask when you call.", ph: "", em: "", w: "", a: "", h: "", os: "", t: "", lv: "", vb: "", note: "" };
const ORDER = ["id", "n", "pp", "sp", "spd", "ph", "em", "w", "d", "a", "h", "os", "t", "lv", "vb", "sec", "secs", "needs", "src", "note", "new"];
const row = (o) => {
  for (const k of Object.keys(o)) if (!ORDER.includes(k)) throw new Error(`unexpected field ${k} on ${o.id}`);
  for (const k of ["id", "n", "d", "sec", "needs", "src"]) if (!o[k]) throw new Error(`${o.id || "new row"} has no ${k}`);
  return Object.fromEntries(ORDER.filter((k) => k in o || k in blank).map((k) => [k, k in o ? o[k] : blank[k]]));
};

/* ---------- Your Next Chapter Counseling: confirmed family therapy, fixed number ---------- */
{
  const r = get("your-next-chapter-counseling");
  if (r.ph !== "828-268-3339" || !r.d.startsWith("Montford Ave: Derek Martinez")) throw new Error("your-next-chapter-counseling changed");
  r.ph = "828-392-6097 (main, call or text) / 828-845-8731 (Samantha Morgan) / 828-268-3339 (Derek Martinez)";
  r.pp = "Katie (intake); Derek Martinez; Samantha Morgan";
  r.a = "440 Montford Ave, Asheville NC 28801";
  r.h = "Mon-Fri (no evenings listed)";
  r.d = "Family therapy is offered: confirmed by phone, Dec 2026 (Katie, returning Skylar's voicemail). To start, go to yournextchaptercounseling.com and press Book a Free Consult (top right). The therapist matching tool asks what you are looking for: choose family therapy, then fill in the form (what you want therapy for, your schedule). Someone calls back to match a therapist, then you book a free 15-minute consultation to see if it is a good fit. Questions: call or text 828-392-6097. In network with Healthy Blue, AmeriHealth Caritas, Carolina Complete Health, UHC Community Plan, WellCare (now part of Carolina Complete Health) and Vaya (homepage list). Offices at 440 Montford Ave in Asheville, plus Hendersonville and Waynesville; every service in person or online. Play-based work for young children and whole-family sessions; affirming care for all identities, relationships, and family structures. Derek Martinez, LCMHC, 828-268-3339 (anxiety, feeling stuck, acceptance work). Samantha Morgan, LCSW, 828-845-8731 (complex trauma; a shame-free space for kids and adults): certified in Child-Parent Psychotherapy (CPP) and EMDR, with advanced training for ages 0 to 5 and their caregivers and a focus on attachment disruption and early childhood; no after-school openings right now.";
  r.note = "Medicaid for Samantha Morgan: her Psychology Today listing shows Medicaid (AmeriHealth Caritas, Carolina Complete Health); the June 2026 handout said about $150 a session with major commercial insurance. Ask which clinicians take the family's plan, and whether Medicaid covers family sessions. Other number seen: 828-708-7088 (contact page). Confirm that \"VAYA Health\" on their list means Vaya Partners.";
  r.t = "Medicaid, Kids / 0-5 | Verified 12/2026 by phone: family therapy offered.";
  r.lv = "2026-12-03";
  r.vb = "SB";
  addNeeds(r, ["VII:5a"]);
  addSrc(r, "voicemail from Katie at Your Next Chapter Counseling (from 828-392-6097) returning Skylar Belt's family therapy voicemail, transcript shared 3 Dec 2026: family therapy offered, Book a Free Consult, therapist matching tool, 15-minute consultation, call or text this number; yournextchaptercounseling.com homepage (phone, in-network plans, offices, in person or online, affirming care), checked 20 Nov 2026; Psychology Today, Samantha Morgan profile (CPP, EMDR, ages 0 to 5 training, insurance, 828-845-8731, no after-school openings), checked 1 Dec 2026");
}

/* ---------- Eliada: counseling center gets its own listing ---------- */
{
  const r = get("eliada-homes");
  const OLD = "On-campus counseling center, therapeutic services (828-254-5356).";
  if (!r.d.startsWith(OLD)) throw new Error("eliada-homes write-up changed");
  r.d = r.d.replace(OLD, "On-campus counseling center: now its own listing, Eliada Counseling Center (family therapy, TF-CBT, Medicaid).");
  addSrc(r, "counseling center moved to its own listing, 3 Dec 2026");
  if (R.some((x) => x.id === "eliada-counseling-center")) throw new Error("eliada-counseling-center already exists");
  R.splice(R.indexOf(r) + 1, 0, row({
    id: "eliada-counseling-center",
    n: "Eliada Counseling Center",
    pp: "Luke McKenzie (clinical director); Shaun Mears",
    ph: "828-254-5356 (ask for ext. 306, Luke McKenzie, clinical director)",
    w: "eliada.org/therapeuticservices",
    d: "Outpatient counseling on the Eliada campus for children, teens and families, including families involved in foster care or dealing with trauma. Family counseling and Medicaid confirmed by phone, 1 Dec 2026 (Luke McKenzie, clinical director, returning Skylar's call). To start: fill out the inquiry form on the counseling center page (eliada.org/therapeuticservices) or call Luke's direct line, 828-254-5356 ext. 306. Offers family, individual and group therapy, Trauma-Focused CBT (TF-CBT) with a parenting-skills part, CBT, DBT, ground-based equine-assisted therapy, psychological testing, diagnostic assessments and medication management. Shaun Mears's bio lists TF-CBT and play-based work with younger children. Takes Medicaid; its Psychology Today listing names the Vaya Medicaid Tailored Plan and Healthy Blue. Intake starts with an evaluation that may include a Comprehensive Clinical Assessment (CCA); prior records are reviewed.",
    a: "2 Compton Dr, Asheville NC 28806 (Eliada campus)",
    t: "Medicaid | Verified 12/2026 by phone (Luke McKenzie): family counseling, Medicaid.",
    lv: "2026-12-01",
    vb: "SB",
    sec: "II",
    secs: ["II", "VII"],
    needs: ["II:*", "II:7a", "VII:*", "VII:2a", "VII:5a"],
    src: tag("voicemail from Luke McKenzie, clinical director, returning Skylar Belt's call about family counseling, 1 Dec 2026 2:09 PM (transcript shared 3 Dec 2026): provides family counseling, accepts Medicaid, inquiry form on the counseling center page, direct line 828-254-5356 ext. 306; eliada.org Therapeutic Services page (Medicaid-covered outpatient services for children, teens and families including those in foster care; family, individual and group therapy; TF-CBT; ground-based equine; testing; inquiry form; 2 Compton Dr; intake evaluation may include a CCA), checked 20 Nov and 3 Dec 2026; eliada.org Therapists page (Shaun Mears: TF-CBT and play-based work with younger children), checked 1 Dec 2026; Psychology Today, Eliada Counseling Center listing (Vaya and Healthy Blue Medicaid), checked 29 Nov 2026"),
    note: "The counseling center's contact page gives 894 Eliada Home Rd; the main campus address is 2 Compton Dr. Psychology Today lists a consult line, 828-426-5412 ext. 306. Ask whether Shaun Mears or another clinician does TF-CBT with a 5-year-old, and whether Medicaid covers family sessions for the family's plan.",
    new: true,
  }));
}

/* ---------- Flourish: full details ---------- */
{
  const r = get("flourish");
  if (r.n !== "Flourish: Counseling") throw new Error("flourish row changed");
  r.n = "Flourish Counseling & Wellness";
  r.ph = "828-532-6717 (call or text)";
  r.a = "34 Orange St, Asheville NC 28801";
  r.pp = "Lakota Gillespie; Jane Argodale; Molly Gordon (the Medicaid clinicians)";
  r.d = "Counseling for children (from preschool), teens and adults: child counseling, trauma recovery, anxiety and OCD, depression, ADHD, autism, EMDR, ERP, equine-assisted and expressive arts therapy, Safe and Sound Protocol, LGBTQIA+ services. Telehealth anywhere in North Carolina. For a child, the intake expects the child and at least one parent or guardian, followed by a parent-only session. Family therapy is not listed as a service on the site, but the FAQ lists the family session code (90847) and a parenting session code without the child (90846). Medicaid: only some clinicians are in network, with Healthy Blue, UHC Community Plan, WellCare (now part of Carolina Complete Health) and AmeriHealth Caritas; the Medicaid clinicians are Lakota Gillespie, Jane Argodale and Molly Gordon. Not in network with Vaya Medicaid.";
  r.note = "Someone recommended it to Skylar (Dec 2026); not yet called. Ask whether Medicaid covers family sessions with one of the three Medicaid clinicians and what ages they see. An earlier check (20 Nov 2026) found one therapist's page saying insurance cannot be used for couples or family counseling. Not an option for Vaya Partners members.";
  r.t = "Medicaid, Kids / 0-5 | NEEDS A CALL";
  addNeeds(r, ["II:*", "II:7a"]);
  addSecs(r, ["II"]);
  addSrc(r, "flourishasheville.com homepage and FAQ, checked 3 Dec 2026 (services, telehealth, child intake with a parent, 90847 and 90846, Medicaid plans and clinicians, not Vaya, 828-532-6717, 34 Orange St); 20 Nov 2026 research (a therapist's page saying insurance cannot be used for family counseling)");
}

/* ---------- Winter to Spring Wellness ---------- */
{
  const r = get("winter-to-spring-wellness");
  const DUP = "Sarah Anderson, LCMHCS. Sarah Anderson, LCMHCS, is certified";
  if (!r.d.includes(DUP)) throw new Error("winter-to-spring-wellness write-up changed");
  r.d = r.d.replace(DUP, "Sarah Anderson, LCMHCS, is certified") + " The site's insurance page lists Medicaid (Healthy Blue, Vaya, Carolina Complete, AmeriHealth, UHC); couples and family therapy is private pay only ($185). Sarah Anderson's page gives the Child & Adolescent Program at 6 Brooklet St, Asheville. Taylor Gray sees ages 4 and up (play therapy, trauma-informed). Amber Lapham, LCMHC, appears under PCIT on Psychology Today.";
  if (r.note) throw new Error("winter-to-spring-wellness note already set");
  r.note = "For a child under 6, ask whether CPP with Sarah Anderson bills to Medicaid as the child's own therapy, since family therapy there is private pay. TF-CBT is not listed for Sarah.";
  addSrc(r, "traumatherapync.com Insurance & Fees page (Medicaid plans; couples and family therapy private pay only, $185) and Sarah Anderson and Taylor Gray pages, checked 1 Dec 2026; Psychology Today PCIT listing (Amber Lapham), checked 20 Nov 2026");
}

/* ---------- MAHEC: no family therapy (Skylar, 1 Dec) ---------- */
{
  const r = get("mahec-center-for-psychiatry-and-mental-welln");
  if (r.note) throw new Error("mahec note already set");
  r.note = "Per Skylar Belt, 1 Dec 2026: MAHEC does not provide family therapy. The TF-CBT clinician on its provider page (Jennifer \"Jenny\" Combs, LCSW) is a school-based therapist in McDowell County. Intake: patients of a MAHEC family medicine practice ask their doctor for a referral to a family medicine therapist; everyone else calls MAHEC Psychiatry for an assessment. No crisis services; ask about wait times.";
  r.t = `${r.t} No family therapy (Skylar, Dec 2026).`;
  addSrc(r, "correction from Skylar Belt, 1 Dec 2026: no family therapy; mahec.net/psychiatry/our-providers, checked 1 Dec 2026; Gmail: \"If they go to MAHEC-MAHEC therapy\" (Gabriel Guyton, 30 Dec 2025)");
}

/* ---------- Aspire / Youth Villages / Children's Hope Alliance row ---------- */
{
  const r = get("aspire-youth-family");
  if (r.ph !== "1-800-320-4157 (Children's Hope Alliance)") throw new Error("aspire-youth-family phone changed");
  r.d = "Listed together in the workbook for child and family therapy and day treatment: Aspire Youth & Family, Youth Villages and Children's Hope Alliance. Checked Dec 2026: Children's Hope Alliance's Buncombe location is foster care only, with no therapy attached (Skylar Belt, 1 Dec 2026). Aspire Youth & Family serves teens: the Kids at Work! culinary skills program (828-556-1155) and outpatient substance use treatment for adolescents, adults and families in Clyde and Waynesville. Youth Villages has its own listing (828-250-3700).";
  r.note = "Children's Hope Alliance's website lists outpatient therapy with TF-CBT and Medicaid, with admissions at 844-226-8855, but that is not offered at the Buncombe location. Its school-based therapy is in Mooresville schools. The workbook's 828-236-2877 now sits on the private foster care licensing listing.";
  r.t = "Teens, Foster care | Checked 12/2026: no therapy at CHA's Buncombe location.";
  /* no longer surfaces for child or family therapy searches; Youth Villages has its own listing */
  if (!r.needs.includes("II:7a") || !r.needs.includes("VII:5a")) throw new Error("aspire-youth-family needs changed");
  r.needs = r.needs.filter((k) => k !== "II:7a" && k !== "VII:5a");
  r.lv = "2026-12-01";
  r.vb = "SB";
  addSrc(r, "correction from Skylar Belt, 1 Dec 2026: Children's Hope Alliance's Buncombe location is foster care only, no therapy; childrenshopealliance.org Outpatient Services page (TF-CBT, Medicaid, Mooresville school-based program), checked 1 Dec 2026; Buncombe JCPC Continuum of Services (Aspire, Kids at Work!, 828-556-1155) and rehab.com and rehabs.org (Aspire outpatient, Clyde and Waynesville), checked 29 Nov 2026");
}

/* ---------- CARING for Children outpatient ---------- */
{
  const r = get("caring-for-children-outpatient-mental-health");
  if (!r.note.startsWith("CARING for Children is now part of Eckerd Connects")) throw new Error("caring outpatient note changed");
  r.note = "CARING for Children is now part of Eckerd Connects. 828-785-1590 is the Respite Scholarship line (Amy Hobson; see that listing and her point-person entry). For outpatient therapy, the NPI registry lists Caring For Children, Inc. as a behavioral health agency at 225 E Chestnut St, Asheville, 828-450-3943; WebMD (third party) lists Medicaid accepted. Eckerd's CARING for Children services page lists only foster care, therapeutic foster care and respite. TF-CBT not confirmed; call 828-450-3943 before referring.";
  addSrc(r, "this directory's CARING for Children Respite Scholarship listing and Amy Hobson point-person entry (828-785-1590); eckerd.org CARING for Children Our Services page and WebMD listing, checked 29 Nov 2026");
}

/* ---------- Mountain Child Advocacy Center ---------- */
{
  const r = get("mountain-child-advocacy-center");
  if (r.note || r.pp) throw new Error("mountain-child-advocacy-center note or point person already set");
  r.pp = "Heidi Kixmiller (TF-CBT)";
  r.note = "Age limit reported 29 Nov 2026 (Skylar Belt): they would not start therapy with a 6-year-old until age 7. Their site lists PCIT for ages 2.0 to 7.0, TF-CBT for 3 to 18 and AF-CBT from 7, so ask which program the age-7 rule comes from. The NC Child Treatment Program roster lists Heidi Kixmiller, LCSW (TF-CBT, ages 3 to 18), 828-367-8969, at 11 Vanderbilt Park Dr. The site lists 11 Vanderbilt Park Dr, Suite A, Asheville 28803, with therapy also at the Family Justice Center, 35 Woodfin St; the workbook gave Mission Children's Hospital, 3rd floor.";
  addSrc(r, "Skylar Belt, 29 Nov 2026 (age-7 start reported for a 6-year-old); mtncac.org Services page (program ages, Vanderbilt Park Dr), via research 20 Nov 2026; NC Child Treatment Program roster, checked 1 Dec 2026");
}

/* ---------- RHA: outpatient and TF-CBT; the 24/7 walk-in claim ---------- */
const RHA_HOURS = "Walk-in hours are in question: RHA's Same Day Access page lists the Behavioral Health Crisis Center at C3356 as Mon-Fri 8am to 8pm, and an RHA notice from 10 Mar 2020 ended 24/7 walk-in urgent care there; another RHA page says it is open 7 days and to call for hours. The 828-254-2700 line answers 24/7, and RHA Mobile Crisis (1-888-573-1006) is 24/7. Call before sending anyone overnight.";
const RHA_HOURS_SRC = "rhahealthservices.org Same Day Access and Walk-In Crisis page (C3356: crisis center Mon-Fri 8am to 8pm, same-day access Mon-Fri 8am to 5pm), C3356 BHUC change notice (10 Mar 2020) and Crisis & Walk-In Services page, checked 3 Dec 2026";
{
  const r = get("rha-health-services");
  if ((r.needs || []).length || r.note) throw new Error("rha-health-services needs or note changed");
  r.d = `${r.d} Outpatient therapy at C3356 for children and adults: individual, group and family therapy, Trauma-Focused CBT (TF-CBT), telehealth for individual, group and family therapy, and school-based services. Takes Medicaid, Medicare and NC Health Choice; self-refer by calling or walking in. Same-day access (walk in for an assessment, no appointment): RHA's site lists Mon-Fri 8am to 5pm, upstairs at C3356; Child First notes from Sep 2026 say 8am to 2pm, so go early. Helen White, LCSW, is on the NC Child Treatment Program roster for TF-CBT (ages 3 to 18), 828-713-2627. RHA Child First (ages 0 to 5) is its own listing.`;
  r.pp = "Helen White, LCSW (TF-CBT)";
  r.t = `${r.t} | TF-CBT (Helen White)`;
  r.needs = ["II:*", "II:7a", "VII:*", "VII:2a", "VII:5a"];
  addSecs(r, ["II"]);
  r.note = RHA_HOURS;
  addSrc(r, `rhahealthservices.org C3356 and outpatient pages (Medicaid, self-referral, family therapy, TF-CBT, telehealth, school-based), checked 1 Dec 2026; NC Child Treatment Program roster (Helen White), checked 1 Dec 2026; Drive: Caseload Clinical Case Synthesis, 29 Sep 2026 (same-day access weekdays 8 to 2); ${RHA_HOURS_SRC}`);

  const c = get("rha-24-7-walk-in-crisis-behavioral-health-ur");
  if (c.note) throw new Error("rha-24-7-walk-in-crisis note already set");
  c.note = RHA_HOURS;
  addSrc(c, RHA_HOURS_SRC);
}

/* ---------- Clarvida = Family Preservation Services = Access Family Services ---------- */
{
  const r = get("family-preservation-services");
  if (r.w !== "fpcscorp.com" || r.note) throw new Error("family-preservation-services changed");
  r.w = "clarvida.com/north-carolina/locations";
  r.a = "50 Westgate Pkwy, Asheville NC 28806";
  r.d = "828-225-3100. Now operates as Clarvida (the NPI registry lists Family Preservation Services of North Carolina, LLC doing business as Clarvida at 50 Westgate Pkwy). Outpatient individual, family and group therapy for children and adults, school-based therapy, Intensive In-Home and Family Centered Treatment. Takes Medicaid; Access Family Services, the same company, says most of its clients use Medicaid. Also runs Enhanced Support Services deploying multilingual mental health professionals for children with ASD/IDD in home and school.";
  r.note = "Clarvida's site says Patton Ave walk-in services moved to its Ridgefield clinic (1100 Ridgefield Blvd, Suite 190, 828-670-7723); its NC locations page lists only 50 Westgate Pkwy. Older listings: 1316 Patton Ave, 828-254-5008. Ask where walk-ins happen now and the youngest age for Intensive In-Home and Family Centered Treatment.";
  addNeeds(r, ["II:7a", "VII:*", "VII:5a"]);
  addSrc(r, "clarvida.com NC Locations and Asheville pages (50 Westgate Pkwy, 828-225-3100; outpatient individual, family and group therapy for children and adults; school-based; IIH; FCT), checked 29 Nov 2026; NPI registry (Family Preservation Services of North Carolina, LLC, doing business as Clarvida), checked 29 Nov 2026; FSU field placement listing for Access Family Services (most clients use Medicaid)");

  const c = get("clarvida");
  if (c.ph || c.a || c.note) throw new Error("clarvida changed");
  c.ph = "828-670-7723 (Ridgefield clinic) / 828-225-3100 (Westgate office)";
  c.a = "1100 Ridgefield Blvd, Suite 190, Asheville NC 28806";
  c.note = "Clarvida is the company behind Family Preservation Services and Access Family Services (both have listings here). Its site says the Patton Ave walk-ins moved to this Ridgefield clinic; its NC locations page lists the Westgate office (50 Westgate Pkwy, 828-225-3100).";
  addSrc(c, "clarvida.com Ridgefield and NC Locations pages; NPI registry, checked 29 Nov 2026");
}

/* ---------- Vaya Health: Vaya Partners member line ---------- */
{
  const r = get("vaya-health");
  if (r.ph !== "1-800-962-9003" || r.note) throw new Error("vaya-health changed");
  r.ph = "1-888-235-4673 (Vaya Partners ACCESS Member Services) / 1-800-962-9003 (older Vaya line)";
  r.note = "Vaya Health and Partners Health Management merged into Vaya Partners on 1 Oct 2026. Vaya Partners' contact page lists ACCESS Member Services at 1-888-235-4673, and NC Medicaid's 10 Sep 2026 letter to DSS directors gives the same number for coverage questions; vayahealth.com and many listings here still show 1-800-962-9003. Ask practices whether they are contracted with Vaya Partners, not just Vaya Health.";
  r.t = `${r.t} | Merger done 1 Oct 2026: see note.`;
  addSrc(r, "vayapartners.org contact page and NC Medicaid letter to County DSS Directors (10 Sep 2026), via research 20 Nov 2026");
}

/* ---------- Custody mediation and visitation ---------- */
{
  const r = get("custody-mediation-and-supervised-visitation");
  const OLD = "A web search did not confirm 828-251-6089 or the Suite 258 address.";
  if (r.h || !r.note.includes(OLD)) throw new Error("custody mediation row changed");
  r.h = "Visits Tue-Thu 2-7:30pm, Fri 2-5:30pm; exchanges also Sun 4:30-5:30pm";
  r.note = r.note.replace(OLD, "A web search did not confirm the Suite 258 address.") + " Research 20 Nov 2026: svdirectory.com lists the Family Visitation Program at 828-251-6089, sliding scale, with referrals from court, DSS, therapists or mediation, and the hours above. For court custody mediation, Buncombe Family Court is listed at 828-259-3415: about a 2-hour orientation (by Zoom in Buncombe), then a parents-only session. Confirm which court line families should call.";
  addSrc(r, "svdirectory.com Family Visitation Program listing; The Mediation Center family mediation page and Hall Booth Smith blog (Family Court 828-259-3415), via research 20 Nov 2026");
}

/* ---------- new listings ---------- */
const NEW = [
  {
    after: "carolina-pediatric-therapy-south-asheville",
    row: row({
      id: "carolina-pediatric-therapy-behavioral-health",
      n: "Carolina Pediatric Therapy - behavioral health (TF-CBT, Triple P)",
      ph: "828-398-0043 (Asheville clinic, scheduling) / 828-670-8056 (main line)",
      w: "carolinapeds.com/pediatric-behavioral-health",
      d: "Behavioral health therapy for children with parents involved: Trauma-Focused CBT (TF-CBT), Triple P (Positive Parenting Program), CBT and mindfulness, for concerns including traumatic stress. Two age programs: birth to 5, and 6 to 12. Therapists work with parents on techniques for their child's needs. The first visit runs about 90 minutes. The child therapy team accepts North Carolina Medicaid; the site says Medicaid covers the entire cost of the evaluation and ongoing therapy. Virtual therapy offered.",
      a: "9 W Summit Ave, Asheville NC 28803",
      t: "Kids / 0-5, Medicaid | Therapy | Telehealth | NEEDS A CALL",
      sec: "II",
      secs: ["II"],
      needs: ["II:*", "II:5a", "II:7a"],
      src: tag("carolinapeds.com homepage (child therapy team accepts NC Medicaid; Medicaid covers the entire cost; Asheville clinic 9 W Summit Ave, 828-398-0043; virtual therapy) and Pediatric Behavioral Health page (TF-CBT and Triple P; Birth to Five and Six to Twelve programs; therapists work with parents; 90-minute first visit), checked 1 Dec 2026; main line from the other Carolina Pediatric Therapy listings"),
      note: "Not yet called. The site does not say which clinics have behavioral health staff: ask for a TF-CBT clinician at the Asheville clinic, which Medicaid plans, the wait, and whether a parent and child can be seen together.",
      new: true,
    }),
  },
  {
    after: "flourish",
    row: row({
      id: "ellie-mental-health-asheville-central",
      n: "Ellie Mental Health (Asheville-Central)",
      ph: "828-393-0902",
      w: "elliementalhealth.com/locations/asheville-central-nc",
      d: "Outpatient therapy clinic with evening hours and telehealth. Approaches listed include Trauma-Focused CBT (TF-CBT), play therapy and sand tray. This clinic's service list shows individual and couples/marriage therapy; family therapy is on Ellie's site-wide menu but not on this clinic's list. Its insurance list includes Vaya, Partners, Healthy Blue, AmeriHealth Caritas and UHC Community Plan Medicaid, and Carolina Complete Health. Reasons people come include co-parenting and adoption or foster care.",
      a: "77 Central Ave, Suite C, Asheville NC 28801",
      h: "Mon-Fri 8am-8pm",
      t: "Medicaid, Evening / weekend | TF-CBT | NEEDS A CALL",
      sec: "VII",
      secs: ["VII", "II"],
      needs: ["VII:*", "VII:2a", "II:*", "II:7a"],
      src: tag("elliementalhealth.com Asheville-Central location page (phone, address, hours, insurance list, services, approaches, visit reasons; telehealth at all locations per FAQ), checked 29 Nov and 1 Dec 2026"),
      note: "Not yet called. No child ages are listed: ask for a therapist who sees young children and whether a parent can join sessions. Psychology Today lists 828-547-2408; ThrivingCampus (third party) says it is not in network with any plan, which conflicts with Ellie's own list.",
      new: true,
    }),
  },
  {
    after: "ellie-mental-health-asheville-central",
    row: row({
      id: "jessie-cave-lcmhc",
      n: "Jessie Cave, LCMHC (TF-CBT)",
      pp: "Jessie Cave",
      ph: "828-622-4147",
      w: "psychologytoday.com/us/therapists/jessie-cave-asheville-nc/1712375",
      d: "Private practice therapist certified in Trauma-Focused CBT (TF-CBT); works with adults, teens, children and families. In person in Asheville or by video; available most days and early evenings. Psychology Today lists Medicaid among the insurance she takes.",
      a: "29 College Place, Asheville NC",
      t: "Medicaid, Evening / weekend | TF-CBT | NEEDS A CALL",
      sec: "VII",
      secs: ["VII", "II"],
      needs: ["VII:*", "VII:2a", "II:*", "II:7a"],
      src: tag("Psychology Today, Jessie Cave profile (TF-CBT certification; adults, teens, children and families; insurance including Medicaid; most days and early evenings; in person and video; 29 College Place; 828-622-4147), checked 1 Dec 2026"),
      note: "Not yet called. Ask the youngest age she sees, which Medicaid plans, whether she does family sessions, and openings.",
      new: true,
    }),
  },
];
for (const { after, row: r } of NEW) {
  if (R.some((x) => x.id === r.id)) throw new Error(`${r.id} already exists`);
  R.splice(R.indexOf(get(after)) + 1, 0, r);
}
{
  const c = get("carolina-pediatric-therapy-south-asheville");
  if (!c.note.startsWith("NOT YET CALLED.")) throw new Error("carolina-pediatric-therapy-south-asheville note changed");
  c.note = `${c.note} Behavioral health (TF-CBT, Triple P, birth to 5 program) has its own listing: Carolina Pediatric Therapy - behavioral health.`;
  addSrc(c, "pointer to the behavioral health listing, 3 Dec 2026");
}

for (const r of R) if (DASH.test(JSON.stringify(r))) throw new Error(`long dash in ${r.id}`);
save(res);

/* ---------- point people ---------- */
const pp = load("point-people.json");
const PEOPLE = [
  {
    n: "Luke McKenzie", resp: "👍 Responsive", role: "Clinical director", org: "Eliada Counseling Center",
    ph: "828-254-5356 ext. 306", grp: "Mental Health & SU",
    notes: "Returned Skylar's call about family counseling with a voicemail on 1 Dec 2026: Eliada provides family counseling and accepts Medicaid. Families start with the inquiry form on the counseling center page at eliada.org, or call him back at his direct line.",
    lv: "2026-12-01", vb: "SB", internal: false,
    src: "Voicemail transcript, 1 Dec 2026 2:09 PM (screenshot shared by Skylar Belt, 3 Dec 2026)",
  },
  {
    n: "Katie", resp: "👍 Responsive", role: "Intake (last name not given)", org: "Your Next Chapter Counseling",
    ph: "828-392-6097 (call or text)", grp: "Mental Health & SU",
    notes: "Returned Skylar's family therapy voicemail: family therapy is offered. Families press Book a Free Consult on yournextchaptercounseling.com, choose family therapy in the matching tool, fill in the form, then book a free 15-minute consultation. Call or text this number with questions.",
    lv: "2026-12-03", vb: "SB", internal: false,
    src: "Voicemail transcript (screenshot shared by Skylar Belt, 3 Dec 2026)",
  },
];
for (const p of PEOPLE) {
  if (pp.file.people.some((x) => x.n === p.n)) throw new Error(`point person ${p.n} already listed`);
  if (DASH.test(JSON.stringify(p))) throw new Error(`long dash in ${p.n}`);
  pp.file.people.push(p);
}
save(pp);

/* ---------- changelog ---------- */
const cl = load("changelog.json");
const group = (id) => { const g = cl.file.groups.find((x) => x.id === id); if (!g) throw new Error(`no changelog group ${id}`); return g; };
const SRC = `voicemail transcripts and corrections shared by Skylar Belt, 1 to 3 Dec 2026; research 20 Nov to 3 Dec 2026; ${SCRIPT}`;
const added = [
  { what: "Family therapy confirmed by phone: Eliada Counseling Center and Your Next Chapter Counseling",
    detail: "Luke McKenzie, Eliada's clinical director, confirmed family counseling and Medicaid (voicemail, 1 Dec): start with the inquiry form at eliada.org/therapeuticservices or his line, 828-254-5356 ext. 306. Eliada Counseling Center is now its own listing. Katie at Your Next Chapter confirmed family therapy: press Book a Free Consult on the website for a free 15-minute consult, or call or text 828-392-6097. The directory had 828-268-3339 as Your Next Chapter's main number; that is Derek Martinez's line. Luke and Katie are in Point People." },
  { what: "TF-CBT and CPP for young kids: who offers them",
    detail: "TF-CBT: RHA C3356 (Helen White, LCSW, on the NC Child Treatment Program roster, ages 3 to 18), Carolina Pediatric Therapy (new behavioral health listing: TF-CBT, Triple P, programs for birth to 5 and 6 to 12, NC Medicaid), Eliada Counseling Center (Shaun Mears), and two new listings to call first: Ellie Mental Health Asheville-Central (evenings) and Jessie Cave, LCMHC. CPP for under-6s: Sarah Anderson (Winter to Spring) and Samantha Morgan (Your Next Chapter). Mountain CAC's reported age-7 start and its roster contact are in its note." },
  { what: "Flourish Counseling & Wellness: full details",
    detail: "Call or text 828-532-6717, 34 Orange St, services, telehealth anywhere in NC, the three Medicaid clinicians (Lakota Gillespie, Jane Argodale, Molly Gordon) and their four plans, not Vaya, and the family session billing codes in its FAQ. Family therapy is not listed as a service, so ask before referring." },
  { what: "Clarvida is Family Preservation Services and Access Family Services",
    detail: "The NPI registry lists Family Preservation Services of North Carolina, LLC doing business as Clarvida at 50 Westgate Pkwy, 828-225-3100. Clarvida's Ridgefield clinic (1100 Ridgefield Blvd, Suite 190, 828-670-7723) took the Patton Ave walk-ins. The listings now say so, with outpatient family therapy for children." },
  { what: "Vaya Partners member line on the Vaya Health listing",
    detail: "Vaya Partners lists ACCESS Member Services at 1-888-235-4673, and NC Medicaid's 10 Sep 2026 letter to DSS directors gives the same line. The older 1-800-962-9003 still appears on vayahealth.com and in many listings here; the Vaya Health listing now shows both." },
  { what: "Custody mediation and supervised visitation: hours and the court line",
    detail: "Family Visitation Program hours (from svdirectory.com) and Buncombe Family Court's custody mediation line, 828-259-3415, added. A court form gives 828-259-6505, so confirm which line families should call." },
];
group("added").entries.unshift(...added.map((e) => ({ date: "Dec 3 2026", ...e, source: SRC })));
group("dead-ends").entries.unshift(
  { date: "Dec 2026", what: "Children's Hope Alliance in Buncombe has no therapy",
    detail: "Per Skylar Belt (1 Dec 2026), CHA's Buncombe location is foster care only, with no therapy attached, even though its website lists outpatient therapy with TF-CBT. Don't send families there for therapy.",
    source: `Skylar Belt, 1 Dec 2026; ${SCRIPT}` },
  { date: "Dec 2026", what: "MAHEC Center for Psychiatry and Mental Wellness: no family therapy",
    detail: "Per Skylar Belt (1 Dec 2026). The TF-CBT clinician on MAHEC's provider page is a school-based therapist in McDowell County.",
    source: `Skylar Belt, 1 Dec 2026; mahec.net/psychiatry/our-providers, checked 1 Dec 2026; ${SCRIPT}` },
);
group("open-questions").entries.unshift(
  { date: "OPEN", what: "Is RHA's C3356 walk-in still open 24/7?",
    detail: "Two listings (RHA Health Services; RHA 24/7 walk-in crisis) say 24/7. RHA's Same Day Access page gives the crisis center Mon-Fri 8am to 8pm and same-day access Mon-Fri 8am to 5pm; a 10 Mar 2020 RHA notice ended 24/7 walk-in urgent care; another RHA page says open 7 days, call for hours. Call 828-254-2700, then fix the hours on both listings.",
    source: `${RHA_HOURS_SRC}; ${SCRIPT}` },
  { date: "OPEN", what: "Does Medicaid cover family sessions at Eliada and Your Next Chapter for the family's plan?",
    detail: "Both confirmed family therapy and Medicaid by phone. Before the first visit, confirm the family's plan covers family sessions (90847), especially Healthy Blue Care Together and Vaya Partners.",
    source: `Dec 2026 family therapy calls; ${SCRIPT}` },
  { date: "OPEN", what: "Which Mountain CAC program carries the age-7 rule?",
    detail: "They told Skylar they would start with a 6-year-old only at 7. Their site lists PCIT for 2 to 7 and TF-CBT for 3 to 18. Ask whether a 5 or 6-year-old can start PCIT or TF-CBT now.",
    source: `Skylar Belt, 29 Nov 2026; ${SCRIPT}` },
  { date: "OPEN", what: "Does Carolina Pediatric Therapy's Asheville clinic have a TF-CBT clinician?",
    detail: "Its behavioral health page lists TF-CBT and a birth-to-5 program but not which clinics offer them. Also confirm the scheduling number (828-398-0043 on the site, 828-670-8056 on the other Carolina Pediatric listings).",
    source: `carolinapeds.com, checked 1 Dec 2026; ${SCRIPT}` },
  { date: "OPEN", what: "Do Ellie Asheville-Central and Jessie Cave see 5 and 6-year-olds?",
    detail: "Both list TF-CBT and Medicaid; neither lists child ages. Ellie also lists only individual and couples therapy for this clinic.",
    source: `elliementalhealth.com and Psychology Today, checked 1 Dec 2026; ${SCRIPT}` },
  { date: "OPEN", what: "Flourish: does Medicaid cover family sessions with its Medicaid clinicians?",
    detail: "The FAQ lists the family session code, but family therapy is not listed as a service, and a therapist's page once said insurance cannot be used for family counseling. Ask Lakota Gillespie, Jane Argodale or Molly Gordon's scheduling.",
    source: `flourishasheville.com, checked 3 Dec 2026; ${SCRIPT}` },
);
if (DASH.test(JSON.stringify(cl.file))) throw new Error("long dash in changelog");
save(cl);
console.log(`Family therapy and TF-CBT update applied: ${R.length} resources, ${pp.file.people.length} point people`);
