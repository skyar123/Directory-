/*
 * 1 Jan 2027. Rows marked Confirmed in the "WNC Family Directory: Missing
 * Resources and Events, 2027" deep research report (read 31 Dec 2026),
 * pasted by Skylar after docs/deep-research-prompt.md. Each row keeps the
 * report's primary source URL in src, and anything the report could not
 * confirm goes in note as "call first". Rows the report marked UNCONFIRMED
 * as a whole are left out (Gateway Group fatherhood classes, Yokefellow,
 * Prevent Blindness 2027, STAR Camp, Marianna Black storytime, parades
 * known only from social roundups), and so is Folkmoot, which has ended.
 * Rows already in the directory are not repeated.
 * Also from Skylar's Facebook digest of 1 Jan 2027: Pack Memorial Library's
 * monthly free haircuts and two free career workshops at 216 Asheland Ave.
 */
import { readFileSync, writeFileSync } from "node:fs";
const DASH = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");
const load = (f) => { const path = new URL(`../data/${f}`, import.meta.url); return { path, file: JSON.parse(readFileSync(path, "utf8")) }; };
const save = ({ path, file }) => writeFileSync(path, JSON.stringify(file, null, 1) + "\n");
const REP = "Deep research report, WNC Family Directory: Missing Resources and Events 2027, read 31 Dec 2026, shared by Skylar Belt 1 Jan 2027 (scripts/apply-deep-research-2027-01-01.mjs)";
const NOSP = "⚪ Not listed - ask", NOSPD = "Not stated in the source. Ask when you call.";
const SP = { bi: "🟡 Bilingual staff", int: "🟠 Interpreter available", first: "🟢 Spanish-first / Latino-led" };
const res = [];
const R = (o) => res.push({ id: o.id, n: o.n, pp: "", sp: o.sp ? SP[o.sp] : NOSP, spd: o.spd || (o.sp ? "As stated in the source. Confirm when you call." : NOSPD),
  ph: o.ph || "", em: "", w: o.w || "", d: o.d, a: o.a || "", h: o.h || "", os: "Deep research, Jan 2027", t: o.t || "",
  lv: "", vb: "", sec: o.sec, needs: o.needs, src: `${REP}; source: ${o.s}`, note: o.note || "", new: true });

/* Category 1: storytimes and kids' programs outside Buncombe */
R({ id: "madison-county-library-storytimes-kith-and-kin", n: "Madison County libraries and Smart Start: free storytime, movement and Kith and Kin play groups",
  d: "Free weekly preschool programs. School Readiness Storytime (1st and 3rd Mondays) and Pre K Movement (2nd and 4th Mondays), 10:30am at Mars Hill Library. Madison Smart Start's Kith and Kin play groups for children birth to 5 with a caregiver, 10am to noon: Marshall Library most Tuesdays, Beech Glen most Thursdays, Spring Creek select Fridays. Teacher-led play, caregiver connection and a Little Learning Library.",
  a: "Mars Hill Library, 25 Library St, Mars Hill; Marshall Library, 1335 N Main St, Marshall", ph: "828-649-3741 (library) / 828-689-1525 (Smart Start)",
  w: "madisonss.org/programs", h: "Mondays 10:30am (Mars Hill); Kith and Kin Tue, Thu, select Fri 10am to noon", t: "Free, Kids / 0-5", sec: "I", needs: ["I:*", "I:8a", "IV:*", "IV:7a"],
  note: "The storytime and movement days alternated from 2026. The county guide says Helene changed some places, so call ahead.", s: "Madison County Public Library post 13 Dec 2026; madisonss.org/programs" });
R({ id: "haywood-county-library-storytimes", n: "Haywood County Public Library storytimes (Waynesville and Canton)",
  d: "Free library storytimes. Waynesville: Wiggle Worms music and movement for ages 2 to 6, Tuesdays 10:30 to 11am; Mother Goose rhymes and songs for ages 0 to 2, Wednesdays 10:30 to 11am. Canton: Move and Groove music and movement storytime for ages 1 to 5, Thursdays 10:30 to 11am. Storytime-to-go bags for Haywood cardholders.",
  a: "Waynesville Library, 678 S Haywood St, Waynesville; Canton Library, 11 Pennsylvania Ave, Canton", ph: "828-452-5169 (Waynesville) / 828-648-2924 (Canton)",
  w: "haywoodlibrary.org", h: "Tue and Wed 10:30am (Waynesville); Thu 10:30am (Canton)", t: "Kids / 0-5", sec: "I", needs: ["I:*", "I:8a"],
  note: "Confirmed for fall 2026; call to check January 2027. Therapy dogs may be at Mother Goose and storytime may be outside: call first about sensory, allergy or dog worries.", s: "haywoodlibrary.org calendar" });
R({ id: "yancey-county-library-storytime-play-n-learn", n: "Yancey County Public Library: storytime, Lego Club and Play n Learn (Burnsville)",
  d: "Free storytime for ages 0 to 6 (Thursdays 11am), Lego Club (Mondays 11am), and Blue Ridge Partnership for Children's free Play n Learn playgroup for ages 0 to 5 with a caregiver (Mondays 10am). A bilingual English and Spanish storytime ran in Oct 2026.",
  a: "321 School Circle, Burnsville", ph: "828-682-2600 (library) / 828-682-0047 (Blue Ridge Partnership)", w: "yanceycountync.gov/201/Public-Library",
  h: "Mon 10am Play n Learn, Mon 11am Lego, Thu 11am storytime", t: "Free, Kids / 0-5", sec: "I", needs: ["I:*", "I:8a"],
  note: "Confirmed through Nov 2026; check the January restart date after the holiday break.", s: "yanceycountync.gov/201/Public-Library" });
R({ id: "henderson-county-library-storytimes", n: "Henderson County Public Library storytimes and Sensory STEM",
  d: "Main Library: Preschool Storytime ages 3 to 5 (Tue 10:30am), Toddler Time 18 months to 3 (Wed 10:30am), Music and Movement (Thu 10:30am), Bouncing Babies birth to 18 months (Thu 11:15am), and Sensory STEM for birth to 5 on third Fridays at 10am (dress for mess). Branch Family Storytime weekly at 10am: Edneyville and Mills River Mon, Etowah Tue, Fletcher Wed, Green River Thu. Every location is KultureCity sensory inclusive, with sensory bags to use in the library.",
  a: "Main Library, 301 N Washington St, Hendersonville, and branches", ph: "828-697-4725", w: "hendersoncountync.gov/1722/Events-for-Children",
  h: "Winter 2026 to 2027 sessions resume Jan 4, 2027", t: "Kids / 0-5, Sensory-friendly", sec: "I", needs: ["I:*", "I:8a", "IX:*"],
  note: "No fee stated. Some programs need sign-up on hendersonpl.libcal.com.", s: "hendersoncountync.gov/DocumentCenter/View/4128/Winter-2026-2027" });
R({ id: "boys-and-girls-club-henderson-county", n: "Boys and Girls Club of Henderson County: free after school program",
  d: "Free after school program during the school year, Aug 12, 2026 to May 14, 2027, 3 to 7pm. Register online.",
  a: "1304 Ashe St, Hendersonville", ph: "828-693-9444", w: "bgchendersonco.org/membership", h: "School days 3 to 7pm", t: "Free, School age", sec: "I", needs: ["I:*", "I:10a"],
  note: "Ages, grades, transport and space not stated: call first.", s: "bgchendersonco.org/membership" });
R({ id: "transylvania-county-library-storytime", n: "Transylvania County Library storytime and Paws and Pages (Brevard)",
  d: "Free Tuesday storytime with songs, movement and a weekly activity, 10 to 11:30am; Second Saturday Storytime and Craft for birth to 5 at 11am; Paws and Pages, where kids read aloud to a dog, first and third Wednesdays 4 to 5pm (Jan 6 and Jan 20, 2027). Winter reading challenge and take-and-make craft kits run until Jan 30.",
  a: "212 S Gaston St, Brevard", ph: "828-884-3151", w: "transylvaniacounty.librarycalendar.com/events/upcoming", h: "Tue 10am; 2nd Sat 11am; 1st and 3rd Wed 4pm",
  t: "Kids / 0-5", sec: "I", needs: ["I:*", "I:8a"], note: "The early literacy calendar is published in Spanish too (January 2027).", s: "transylvaniacounty.librarycalendar.com" });
R({ id: "the-family-place-brevard-rosman", n: "The Family Place: free open play and playgroups (Brevard and Rosman)",
  d: "Free indoor and fenced outdoor play for children with their caregivers, playgroups with sensory play, music and storytime, snacks and coffee at Open Play. No sign-up for Open Play. Also Circle of Parents (free weekly, with a Kids Circle at the same time) and Spanish programs.",
  a: "970 Old Hendersonville Hwy, Brevard; 88 Chestnut St, Rosman", ph: "828-884-6273", w: "thefamilyplacenc.com/programs", h: "Open Play most weekday mornings from 9:30am; see calendar",
  t: "Free, Kids / 0-5, Walk-in", sec: "I", needs: ["I:*", "I:8a", "IV:*", "IV:7a", "IV:4a"], note: "Closed Jan 1 and Jan 4, 2027. Check the calendar for the location of each session.", s: "thefamilyplacenc.com/calendar-events" });
R({ id: "mcdowell-county-library-storytimes", n: "McDowell County Public Library storytimes and After School Adventures (Marion, Old Fort)",
  d: "Marion: Preschool Storytime ages 3 to 5 (Mon 10:30am), Tiny Tots age 2 and under (Tue 10:30am), After School Adventures for K to 5th grade (some Wednesdays 4 to 5pm). Old Fort storytime Wednesdays 11am to noon. A bilingual Spanish and English Preschool Storytime is on Jan 11, 2027.",
  a: "Marion Library, 90 W Court St, Marion; Old Fort Library, 65 E Mitchell St, Old Fort", ph: "828-652-3858", w: "mcdowellpubliclibrary.libcal.com",
  h: "Mon and Tue 10:30am (Marion); Wed 11am (Old Fort)", t: "Kids / 0-5", sec: "I", needs: ["I:*", "I:8a", "I:10a"], note: "Old Fort's January times not confirmed.", s: "mcdowellpubliclibrary.libcal.com" });
R({ id: "rutherford-county-library-story-times", n: "Rutherford County Library story times (Rutherfordton, Mooresboro)",
  d: "Free Baby Story Time and Preschool Story Time. January 2027: Baby Story Time Jan 4, 10:30 to 11:15am at the County Library; Preschool Story Time Jan 5, 10:30 to 11:30am at the Haynes Branch.",
  a: "County Library, 145 College Ave Suite D, Rutherfordton; Haynes Branch, 2669 Hwy 221A, Mooresboro", ph: "828-287-6115", w: "rutherfordcountylibrary.org",
  t: "Free, Kids / 0-5", sec: "I", needs: ["I:*", "I:8a"], note: "The weekly pattern is not stated: check the homepage each month.", s: "rutherfordcountylibrary.org" });
R({ id: "cashiers-library-preschool-storytime", n: "Albert Carlton Cashiers Community Library preschool storytime",
  d: "Weekly preschool storytime with reading, singing and making, Wednesdays 10:30am. In Sylva, the Jackson County Public Library has had a Thursday 10:30am baby storytime: call to check it is still running.",
  a: "249 Frank Allen Rd, Cashiers", ph: "828-743-0215 (Cashiers) / 828-586-2016 (Sylva)", w: "fontanalib.org", h: "Wed 10:30am", t: "Kids / 0-5", sec: "I", needs: ["I:*", "I:8a"],
  note: "Jackson County's libraries were reported leaving Fontana Regional Library in July 2026: check the current calendar.", s: "highlandsnews.com upcoming events (Dec 2026)" });
R({ id: "jackson-county-youth-athletics", n: "Jackson County Recreation youth athletics (Tiny Tumblers, Homeschool PE, Little Dribblers, T Ball)",
  d: "Low cost youth sports in Cullowhee and Cashiers: Tiny Tumblers ages 3 to 6 ($35), Homeschool PE ages 5 to 12 ($25), Little Dribblers 1st grade ($20), Sandlot T Ball ages 5 to 7 ($25). Registration required.",
  a: "Recreation Complex, 88 Cullowhee Mountain Rd, Cullowhee", ph: "828-293-3053", w: "jacksonnc.org/273/Youth-Athletics", h: "Seasonal", t: "Low cost", sec: "I", needs: ["I:*", "I:11a"], s: "jacksonnc.org/273/Youth-Athletics" });
R({ id: "swain-county-recreation-youth-swim", n: "Swain County Recreation: youth sports and Deep Creek public swim",
  d: "Seasonal youth sports (T Ball ages 3 to 6, basketball $50) and summer public swim at the Deep Creek water park, Memorial Day to Labor Day ($5 residents, $7 others; Monday night swim $1 residents). Resident price needs proof of a local address.",
  a: "30 Rec Park Dr, Bryson City", ph: "828-488-9273", w: "swaincountync.gov/recreation-department", h: "Seasonal; swim weekdays and Sat noon to 5pm, Sun 1 to 5pm",
  t: "Low cost", sec: "I", needs: ["I:*", "I:11a"], note: "The indoor building is closed for flood repairs until further notice: call first.", s: "swaincountync.gov/recreation-department" });
R({ id: "haywood-yancey-4h-clubs", n: "4-H clubs for kids 5 to 18 (Haywood and Yancey Cooperative Extension)",
  d: "4-H clubs through NC Cooperative Extension. Haywood: a homeschool 4-H group, 1st and 3rd Thursdays 1pm. Yancey: Outdoor Adventures, Sewing, LEGO, Arts and Crafts, and spring to fall Garden and Bee clubs. Enroll in 4-H Online first.",
  a: "Haywood Extension, 589 Raccoon Rd Suite 118, Waynesville; Yancey Extension, 30 E US Hwy 19E Bypass, Burnsville", ph: "828-456-3575 (Haywood) / 828-682-6186 (Yancey)",
  w: "yancey.ces.ncsu.edu/4-h-clubs-6", t: "Low cost, School age", sec: "I", needs: ["I:*", "I:10a", "I:11a"],
  note: "Cost not stated. Yancey clubs moved to the Senior Center (503 Medical Campus Dr) in fall 2026: check where they meet in 2027.", s: "haywood.ces.ncsu.edu/2026-2027-haywood-4h-programs; yancey.ces.ncsu.edu/4-h-clubs-6" });
R({ id: "toe-river-arts-art-club-yancey", n: "Toe River Arts after school Art Club (Burnsville, ages 12 to 16)",
  d: "After school art class for middle schoolers at the Yancey library: painting, printmaking, fiber arts, sculpture, basket weaving, sewing. Transport, snacks and supplies included; financial help available. Registration required.",
  a: "Yancey County Public Library, 321 School Circle, Burnsville", ph: "828-765-0520", w: "toeriverarts.org", h: "Thursdays 3:30 to 5:30pm", t: "Teens", sec: "I", needs: ["I:*", "I:10a", "I:11a"],
  note: "Fee not stated: ask about the financial help.", s: "Toe River Arts registration form (2026 to 2027)" });

/* Category 3: family support */
R({ id: "family-support-network-region-a", n: "Family Support Network of Region A (Haywood, Jackson, Swain)",
  d: "Free support for caregivers of children with special needs, and foster, adoptive and kinship families: parent matching, Caregiver Connections groups (mostly virtual in Jan 2027), mentor coaching and navigation. RSVP two days before a group.",
  a: "87 Bonnie Ln, Sylva", ph: "828-586-0661", w: "rapc.org", h: "Groups monthly, e.g. Jan 16 9am (Jackson), Jan 21 6pm (Haywood)", t: "Free", sec: "IV", needs: ["IV:*", "IV:4a", "X:*", "X:7"], s: "rapc.org/post/fsn-jan-2027" });
R({ id: "parent-to-parent-high-country", n: "Parent to Parent Family Support Network, High Country (serves Yancey)",
  d: "Free parent to parent support from trained volunteers, monthly support groups, workshops and a lending library for families of a premature baby, a child with a disability, behavioral or chronic health needs, or after a child's death.",
  a: "Appalachian State University, Boone", w: "appwell.appstate.edu/outreach/growingwell/p2p", t: "Free", sec: "IV", needs: ["IV:*", "IV:4a", "IV:5a", "X:*", "X:7"],
  note: "Phone not confirmed; use the website. Check the date and place of the Yancey group.", s: "appwell.appstate.edu/outreach/growingwell/p2p/about-p2p" });
R({ id: "fsn-hope-parent-resource-center", n: "Family Support Network HOPE Parent Resource Center (serves McDowell)",
  d: "Parent mentors, support groups, workshops, IFSP and IEP help and advocacy training for families of children birth to 26 with special health care needs or disabilities. Staff speak English, Spanish and Hmong.",
  a: "PO Box 11395, Hickory", ph: "828-256-5202 (English) / 828-449-9927 (Spanish)", w: "fsnhope.org", t: "Spanish / bilingual", sp: "bi", sec: "IV", needs: ["IV:*", "IV:4a", "IV:5a", "I:*", "I:4a", "X:*", "X:7"], s: "fsnhope.org/parent-resource-center" });
R({ id: "wnc-down-syndrome-alliance", n: "Western North Carolina Down Syndrome Alliance",
  d: "Volunteer group of families and friends of people with Down syndrome: family events (Fall Fest, which now includes the Buddy Walk), camp and education support, and connections to resources. Serves WNC.",
  w: "wncdsa.org", t: "", sec: "IV", needs: ["IV:*", "IV:4a"], note: "Phone and mailing address not confirmed on its own site: use the website.", s: "wncdsa.org/resources" });
R({ id: "postpartum-avl-support-group-ymca", n: "Postpartum AVL support group at the Asheville YMCA",
  d: "Free postpartum peer support group for mothers with a baby newborn to 12 months. Babies welcome, and free drop-in childcare. Sign up on the YMCA page.",
  a: "Asheville YMCA, 30 Woodfin St, Asheville", ph: "828-210-9622", w: "ymcawnc.org/schedules/events/postpartum-avl-support-group", h: "Fridays 9 to 10:15am (Nov and Dec 2026)",
  t: "Free", sec: "X", needs: ["X:*", "X:2", "VII:*", "VII:4a"], note: "Check the next 2027 date on the page.", s: "ymcawnc.org/schedules/events/postpartum-avl-support-group" });
R({ id: "children-and-family-resource-center-henderson", n: "Children and Family Resource Center (Hendersonville): screenings, doulas, Full Tum Dry Bum",
  d: "Henderson County family center. Free developmental screening for ages 3 to 5 (PREP) and GLO mobile early learning; childbirth, newborn and breastfeeding classes in English and Spanish; birth and postpartum doulas for Medicaid or uninsured residents under 34 weeks pregnant; Parents as Teachers home visits and Circle of Parents. Full Tum, Dry Bum gives baby supplies (diapers, wipes and formula) once a month, by appointment, Fridays 11am to 2pm.",
  a: "851 Case St, Hendersonville", ph: "828-698-0674", w: "childrenandfamily.org", h: "Full Tum Dry Bum pickup Fridays 11am to 2pm by appointment",
  t: "Free, Kids / 0-5", sp: "bi", sec: "IV", needs: ["IV:*", "IV:3a", "IV:4a", "IV:5a", "I:*", "I:1a", "X:*", "X:2", "VIII:*", "VIII:13a"],
  note: "Class days and GLO stops not stated: call.", s: "childrenandfamily.org program pages (PREP, doula project, Full Tum Dry Bum, programas en espanol)" });
R({ id: "nurse-family-partnership-foothills", n: "Nurse Family Partnership of the Foothills (Rutherford, McDowell)",
  d: "Free nurse home visits from pregnancy until the baby turns 2, for first-time mothers who meet income rules. Enroll early in pregnancy.",
  a: "221 Callahan Koon Rd, Spindale; 408 Spaulding Rd, Marion", ph: "828-287-6100 (Rutherford) / 828-652-6811 (McDowell)", w: "foothillshd.org/nfp",
  t: "Free", sec: "X", needs: ["X:*", "X:2", "I:*", "I:6a", "IV:*", "IV:3a"], s: "foothillshd.org/nfp" });
R({ id: "ebci-nurse-family-partnership", n: "Eastern Band of Cherokee Indians Nurse Family Partnership",
  d: "Free nurse home visits from early pregnancy until the baby turns 2 for enrolled EBCI members, first descendants, or when the baby's father is enrolled, if eligible for Cherokee Indian Hospital. Enroll by 37 weeks. No income test; not only first-time parents.",
  a: "73 Kaiser Wilnoty Rd, Cherokee", ph: "828-359-6180", w: "phhs.ebci-nsn.gov/nurse-family-partnership", h: "Mon to Thu 7:45am to 6:30pm",
  t: "Free", sec: "X", needs: ["X:*", "X:2", "I:*", "I:6a", "IV:*", "IV:3a"], s: "phhs.ebci-nsn.gov/nurse-family-partnership" });
R({ id: "region-a-parents-as-teachers", n: "Region A Partnership for Children: Parents as Teachers (Haywood, Jackson, Swain)",
  d: "Free home visits and monthly group connections from pregnancy to kindergarten, with child development information and referrals.",
  a: "116 Jackson St, Sylva", w: "rapc.org/pat", t: "Free", sec: "IV", needs: ["IV:*", "IV:3a", "I:*", "I:6a"], note: "Phone and openings not confirmed: check by county before referring.", s: "rapc.org/pat" });
R({ id: "safe-kids-wnc-car-seats", n: "Safe Kids Western NC (MAHEC): car seat checks",
  d: "Car seat checkups, safety workshops and injury prevention for parents and caregivers, event based. Henderson County Health Department also has child passenger safety help by appointment (828-692-4223) and may have a free seat if a family has none. BuckleUpNC lists permanent car seat check stations in every county.",
  ph: "828-418-0526", w: "safekids.org/coalition/safe-kids-western-north-carolina", t: "", sec: "VIII", needs: ["VIII:*", "VIII:11a"],
  note: "Cost and free seat rules not stated: call first.", s: "safekids.org coalition page; Henderson County Health brochure" });
R({ id: "creating-a-family-nc-kinship", n: "Creating a Family: NC kinship support and free legal clinics",
  d: "Free monthly kinship support gatherings online and in person, and free monthly legal information clinics on custody and permanency options, for grandparents and relatives raising children anywhere in NC. No custody papers needed to learn the options.",
  w: "creatingafamily.org/helping-nc-kinship-families-thrive", t: "Free, Online", sec: "IV", needs: ["IV:*", "IV:4a", "X:*", "X:3"], note: "The clinics give legal information, not representation.", s: "creatingafamily.org/helping-nc-kinship-families-thrive" });

/* Category 4: concrete help outside Buncombe */
R({ id: "madison-county-health-dept-baby-supplies", n: "Madison County Health Department baby supplies",
  d: "Diapers, infant and toddler clothing, and sometimes strollers, pack and plays, car seats, swings and booster seats, as available.",
  a: "493 Medical Park Dr, Marshall", ph: "828-649-3531", w: "madisoncountyhealth.org", t: "Free", sec: "VIII", needs: ["VIII:*", "VIII:11a", "VIII:12a"], note: "Call first: as available.", s: "Madison County resource guide 2026" });
R({ id: "abiding-hope-mars-hill", n: "Abiding Hope (Mars Hill): maternity and baby clothes, diapers, formula",
  d: "Free maternity and baby clothes up to 2T, diapers, wipes and formula for pregnant people and families with babies.",
  a: "105 Chestnut St, Mars Hill", ph: "828-680-1230", w: "abidinghopeinc.org", h: "Call for hours", t: "Free", sec: "VIII", needs: ["VIII:*", "VIII:12a", "X:*", "X:2"], s: "Madison County resource guide 2026" });
R({ id: "neighbors-in-need-madison", n: "Neighbors in Need (Marshall): heating and utility help",
  d: "Heating and utility help after a private interview, plus referrals to partner charities, for Madison County residents in a short-term crisis.",
  a: "Marshall Presbyterian Church, 165 S Main St, Marshall", ph: "828-206-2001", w: "neighborsinneednc.com", h: "Tuesdays 1 to 3pm (not Christmas or New Year weeks, or when schools close for weather)",
  t: "", sec: "VIII", needs: ["VIII:*", "VIII:14a"], note: "Documents to bring not stated: call. It does not run a food pantry now.", s: "neighborsinneednc.com/services" });
R({ id: "loving-hearts-bear-closet-food-nest", n: "Loving Hearts for Christ B.E.A.R. Closet and Food Nest (Marion)",
  d: "Free diapers, wipes, formula, hygiene items, car seats, baby equipment loans, children's clothing, and free hot and frozen meals for families with children.",
  a: "337 Garden Creek Rd, Marion", ph: "828-803-8790", w: "lovingheartsbearcloset.org", h: "Tue noon to 4pm; Wed 11am to 3pm", t: "Free", sec: "VIII", needs: ["VIII:*", "VIII:11a", "VIII:12a", "VIII:5a"],
  note: "While supplies last: call ahead.", s: "lovingheartsbearcloset.org" });
R({ id: "rutherford-county-dss-energy", n: "Rutherford County DSS energy help (LIEAP and CIP)",
  d: "LIEAP heating help (Jan 1 to Mar 31 for any eligible household while funds last) and CIP crisis heating or cooling help for a life-threatening or health-related crisis, income at or below 150% of poverty. Apply by phone, ePASS, email, mail, fax or in person. Spanish application available.",
  a: "389 Fairground Rd, Spindale", ph: "828-287-1248", w: "rutherfordcountync.gov", t: "Free", sp: "int", sec: "VIII", needs: ["VIII:*", "VIII:14a"], s: "rutherfordcountync.gov energy programs page" });
R({ id: "haywood-county-dss-energy", n: "Haywood County DSS energy help (CIP and LIEAP)",
  d: "CIP crisis heating or cooling help up to $600 a year, and LIEAP heating payments (Jan 1 to Mar 31 for any eligible household while funds last). Reserves at or below $2,250. Free interpreters.",
  a: "157 Paragon Pkwy, Clyde", ph: "828-452-6675 / 828-452-6620 option 3 (program information)", w: "haywoodcountync.gov/472/Crisis-Intervention-Program-CIP",
  t: "Free", sp: "int", sec: "VIII", needs: ["VIII:*", "VIII:14a"], note: "Bring ID, income proof, the heating bill and household documents.", s: "haywoodcountync.gov/472/Crisis-Intervention-Program-CIP" });
R({ id: "swain-county-family-resource-center", n: "Swain County Family Resource Center (Bryson City)",
  d: "Food boxes on request, clothing, hygiene products, holiday food and toy programs, and family support for Swain County families. Food distribution Tuesdays and Wednesdays from 10:30am.",
  a: "300 Hughes Branch Rd, Bryson City", ph: "828-488-7505", w: "swaincountync.gov/social-services/economic-services", h: "Food Tue and Wed from 10:30am", t: "Free",
  sec: "VIII", needs: ["VIII:*", "VIII:5a", "VIII:12a", "I:*", "I:9a"], note: "Some clothing and holiday help needs paperwork: call first.", s: "swaincountync.gov/social-services/economic-services" });
R({ id: "salvation-army-forest-city", n: "Salvation Army Rutherford County (Forest City): food pantry",
  d: "Food pantry and social services for Rutherford County households.",
  a: "256 W Main St, Forest City", ph: "828-287-0119", w: "salvationarmyusa.org", h: "Mon to Thu 9am to 4:30pm (closed noon to 1pm)", t: "Free", sec: "VIII", needs: ["VIII:*", "VIII:5a"],
  note: "Backup only: Skylar does not refer to the Salvation Army first. Offer Rutherford's other pantries first.", s: "salvationarmyusa.org Forest City hunger page" });
R({ id: "dig-in-yancey-harvest-share", n: "Dig In Harvest Share (Burnsville): free produce and eggs, seasonal",
  d: "Free local produce and eggs at a seasonal sharing market for anyone in Yancey County. The 2026 season ran Wednesdays 10am to noon, June 3 to Oct 28.",
  a: "West Burnsville Baptist Church, 222 West Burnsville Church Rd, Burnsville", ph: "828-536-0414", w: "diginyancey.org", h: "Seasonal, June to October", t: "Free", sec: "VIII", needs: ["VIII:*", "VIII:5a"],
  note: "2027 dates not announced: check in spring.", s: "diginyancey.org/what-we-do" });
R({ id: "aarp-tax-aide-2027", n: "AARP Tax-Aide and IRS VITA free tax help (2027 season, all counties)",
  d: "Free tax preparation at local volunteer sites. AARP Tax-Aide is for anyone (focus on 50 and older, low to moderate income; no membership needed); VITA is generally for income about $70,244 or less, people with disabilities and limited English speakers. AARP appointments open Jan 15, 2027; preparation Feb 1 to Apr 15. Find sites by ZIP code.",
  ph: "888-227-7669 (AARP Tax-Aide) / 800-906-9887 (IRS VITA)", w: "help.aarp.org/s/article/tax-aide-locations", h: "Appointments from Jan 15, 2027", t: "Free", sec: "X", needs: ["X:*", "X:4"],
  note: "Local 2027 sites show in the locators from February. Buncombe families can also use OnTrack WNC.", s: "help.aarp.org/s/article/tax-aide-locations; irs.gov free tax return preparation" });
R({ id: "blue-ridge-health-stokes-dental", n: "Blue Ridge Health Stokes Dental Center (Hendersonville): sliding scale dental, all ages",
  d: "Dental care for children and adults on a sliding scale, including uninsured and Medicaid patients. Spanish-speaking staff.",
  a: "Hendersonville", ph: "828-692-4289", w: "brchs.com", h: "Call for hours and new patient openings", t: "Sliding scale", sp: "bi", sec: "III", needs: ["III:*", "III:3a"],
  note: "Bring proof of income and household size, any Medicaid card, and custody or guardianship papers if the adult is not the parent.", s: "Henderson County dental resources guide (revised Sep 2026)" });

/* from the Facebook digest, 1 Jan 2027 */
R({ id: "pack-library-free-haircuts", n: "Free haircuts at Pack Memorial Library (first Monday monthly)",
  d: "Free haircuts for all ages, first Monday of every month, noon to 3pm.", a: "Pack Memorial Library, 67 Haywood St, Asheville", w: "", h: "First Monday monthly, noon to 3pm",
  t: "Free, Walk-in", sec: "VIII", needs: ["VIII:*"], note: "From a Facebook post shared Jan 2027: confirm with the library (828-250-4700) before sending a family.", s: "Facebook post in Skylar Belt's digest, 1 Jan 2027" });

const D = load("resources.json");
for (const r of res) {
  if (D.file.resources.some((x) => x.id === r.id)) throw new Error("exists " + r.id);
  if (DASH.test(JSON.stringify(r))) throw new Error("dash " + r.id);
  D.file.resources.push(r);
}
D.file.meta.count = D.file.resources.length;
save(D);

/* events with 2027 dates the report confirmed, plus the digest workshops */
const ev = (id, date, end, time, what, where, detail, tags, rid, s, extra = {}) => ({ id, date, ...(end ? { end } : {}), time, kind: "event", what, where, detail, tags, ...(rid ? { rid } : {}), src: `${REP}; source: ${s}`, ...extra });
const add = [
  ev("pack-library-free-haircuts-2027-01-04", "2027-01-04", null, "12-3pm", "Free haircuts at Pack Memorial Library", "Pack Memorial Library, 67 Haywood St, Asheville", "Free haircuts for all ages.", ["Free"], "pack-library-free-haircuts", "Facebook post in Skylar Belt's digest, 1 Jan 2027"),
  ev("abtech-amerihealth-career-workshop-2027-01-05", "2027-01-05", null, "9am-12pm", "Free career workshop (A-B Tech and AmeriHealth)", "216 Asheland Ave, Asheville, or on Zoom", "A free career workshop from A-B Tech and AmeriHealth Caritas, in person or online.", ["Free", "Online"], null, "Facebook post in Skylar Belt's digest, 1 Jan 2027"),
  ev("ncworks-career-workshop-2027-01-07", "2027-01-07", null, "10am-12pm", "Free NCWorks career workshop, recruiters after", "216 Asheland Ave, Asheville", "A free NCWorks career workshop, with employer recruiters there from noon to 1pm.", ["Free"], null, "Facebook post in Skylar Belt's digest, 1 Jan 2027"),
  ev("chimney-rock-first-day-hike-2027-01-01", "2027-01-01", null, "8-10am", "First Day Hike at Chimney Rock State Park", "Temporary bridge, 355 Main St, Chimney Rock", "Walk, hike or bike the 3.2 mile park road with no cars. Free, no registration. Dress for cold.", ["Free", "Kids"], null, "greattrailsnc.com Chimney Rock First Day Hike"),
  ev("transylvania-library-winter-challenge-2027", "2027-01-01", "2027-01-30", "Library hours", "Winter reading challenge and take-and-make kits (Transylvania County Library)", "212 S Gaston St, Brevard", "Winter reading challenge sheets with prizes, and free take-home craft kits for kids, one per child per visit while supplies last.", ["Free", "Kids"], "transylvania-county-library-storytime", "Transylvania County Library winter take and makes listing"),
  ev("hendersonville-petite-rex-parade-2027-02-06", "2027-02-06", null, "2pm", "Mardi Gras Petite Rex Parade (Hendersonville)", "Main Street, Hendersonville (starts at the Welcome Center)", "A sidewalk parade of miniature Mardi Gras floats, free to watch.", ["Free", "Kids"], null, "hendersonvillenc.gov/events/hendersonville-mardi-gras-petite-rex-parade"),
  ev("greening-up-the-mountains-2027-04-24", "2027-04-24", null, "10am-4pm", "Greening Up the Mountains Festival (Sylva)", "Main Street and Bridge Park, downtown Sylva", "Spring street festival with heritage arts, music stages, vendors and children's activities. Free entry.", ["Free", "Kids"], null, "Town of Sylva resolution on the 2027 festival"),
  ev("white-squirrel-weekend-2027-05-28", "2027-05-28", "2027-05-30", "Fri 5-10pm, Sat 10am-10pm, Sun 10am-9pm", "White Squirrel Weekend (Brevard)", "Downtown Brevard", "Free street festival with live music, vendors and family activities. Times tentative.", ["Free", "Kids"], null, "brevardnc.org/event/white-squirrel-weekend-2"),
  ev("garden-jubilee-2027-05-29", "2027-05-29", "2027-05-30", "Daytime", "Garden Jubilee (Hendersonville)", "Main Street, downtown Hendersonville", "Garden festival and street fair with plant vendors and speakers. Free entry.", ["Free"], null, "hendersonvillenc.gov/events/garden-jubilee"),
  ev("marion-livermush-festival-2027-06-05", "2027-06-05", null, "5-9pm", "Livermush Festival (Marion)", "Main Street, Marion", "Street festival with a live band, free children's activities, craft vendors and food trucks.", ["Kids"], null, "marionlivermushfestival.com/activities.php", { note: "Admission not stated: confirm before sending a family." }),
  ev("nc-mountain-state-fair-2027", "2027-09-10", "2027-09-19", "Hours to be announced", "NC Mountain State Fair", "WNC Agricultural Center, 1301 Fanning Bridge Rd, Fletcher", "Rides, livestock, exhibits and entertainment, with discount days. Paid admission; watch for a canned-food free day like 2026's.", ["Kids"], null, "ncagr.gov press release, 21 Sep 2026"),
  ev("apple-harvest-festival-waynesville-2027-10-16", "2027-10-16", null, "10am-5pm", "Apple Harvest Festival (Waynesville)", "Main Street, downtown Waynesville", "Street festival with apples, crafts, food and entertainment, over 180 vendors. Free entry.", ["Free", "Kids"], null, "visithaywood.com/events/apple-festival"),
  ev("brevard-halloweenfest-2027-10-30", "2027-10-30", null, "10am-5pm", "Halloweenfest (Brevard)", "Main Street, downtown Brevard", "Costume parade and contest, trick or treating, bounce houses and family activities. Free.", ["Free", "Kids"], null, "brevardnc.org/event/halloweenfest"),
];
const E = load("events.json");
for (const e of add) {
  if (E.file.events.some((x) => x.id === e.id)) throw new Error("exists " + e.id);
  if (DASH.test(JSON.stringify(e))) throw new Error("dash " + e.id);
  E.file.events.push(e);
}
save(E);
const cl = load("changelog.json");
cl.file.groups.find((g) => g.id === "added").entries.unshift({ date: "Jan 1 2027",
  what: `${res.length} listings and ${add.length} events from the deep research on missing sources`,
  detail: "Library storytimes and kids' programs in Madison, Haywood, Yancey, Henderson, Transylvania, McDowell, Rutherford and Jackson; family support groups (Region A, HOPE, Parent to Parent, WNC Down Syndrome Alliance, Postpartum AVL, nurse home visiting in the Foothills and Cherokee, car seat checks, kinship legal clinics); concrete help outside Buncombe (baby supplies, utility help, food, free tax help, sliding scale dental); 2027 festival dates; and the free haircuts and career workshops from the Jan 1 digest. Only rows the research confirmed; anything unconfirmed says call first.",
  source: "scripts/apply-deep-research-2027-01-01.mjs" });
save(cl);
console.log("resources", res.length, "events", add.length);
