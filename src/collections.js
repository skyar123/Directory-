/*
 * Two compiled collections Skylar asked for (23 Nov 2026), built from the
 * SNIFF needs each program is filed under, plus programs whose own name
 * says what they are, so a new listing joins its collection without a
 * separate list to keep up.
 */
export const COLLECTIONS = {
  autism: {
    title: "Autism resources",
    sub: "Where to start, evaluations, therapies and ABA, school rights, respite and funding, sensory-friendly places, everyday life",
    icon: "sprout",
    tone: 4,
    needs: ["IX:1a", "IX:2a", "IX:3a", "IX:4a", "IX:5a", "IX:6a", "IX:7a", "IX:8a", "IX:9a", "IX:10a", "IX:11a"],
    alsoSection: "IX",
    alsoName: /autis|neurodiver|\bABA\b|sensory/i,
    otherLabel: "More autism and neurodivergence resources",
  },
  development: {
    title: "Evaluations and developmental concerns",
    sub: "Developmental screening, early intervention, speech, OT and feeding therapy, autism and developmental evaluations",
    icon: "compass",
    tone: 5,
    needs: ["IX:1a", "I:1a", "I:2a", "IX:4a", "I:5a", "IX:2a", "I:3a", "IX:3a", "I:6a", "II:1a", "II:2a"],
    /* no name word list: matching names like "evaluation" or "pediatric
       therapy" pulled in listings that did not belong (an orthopedic clinic),
       so membership comes only from checked SNIFF tags and service tags */
    alsoSvc: ["speech", "ot", "feeding"],
    otherLabel: "Speech, OT and feeding therapy",
  },
  /* Speech and OT have their own folders (Skylar, 30 Nov 2026). Membership is
     the hand-checked `svc` tag on each provider, never a word in the name. */
  speech: {
    title: "Speech therapy",
    sub: "Speech and language therapists, feeding and swallowing therapy, AAC",
    icon: "chat",
    tone: 2,
    svc: ["speech", "feeding"],
    groups: [["speech", "Speech and language therapy"], ["feeding", "Feeding and swallowing"]],
  },
  ot: {
    title: "Occupational therapy (OT)",
    sub: "Pediatric OTs: sensory processing, fine motor and everyday skills",
    icon: "blocks",
    tone: 3,
    svc: ["ot"],
    groups: [["ot", "Occupational therapists"]],
  },
};

/* clinics and practices with a number first, then by name */
const byReach = (a, b) => (b.phone ? 1 : 0) - (a.phone ? 1 : 0) || a.name.localeCompare(b.name);
const open = (r) => !/\bclosed\b/i.test(r.name);

/* the collection's programs, grouped by need (or by service), each program once */
export function collect(c, resources, needBy) {
  const taken = new Set();
  if (c.svc) {
    return c.groups.map(([s, label]) => {
      const items = resources.filter((r) => !taken.has(r.id) && open(r) && (r.svc || []).includes(s)).sort(byReach);
      items.forEach((r) => taken.add(r.id));
      return { key: s, label, items };
    }).filter((g) => g.items.length);
  }
  const groups = c.needs.map((k) => {
    const items = resources.filter((r) => !taken.has(r.id) && r.needs.includes(k));
    items.forEach((r) => taken.add(r.id));
    return { key: k, label: needBy[k] ? needBy[k].label : k, items };
  }).filter((g) => g.items.length);
  const more = resources.filter((r) => !taken.has(r.id) && open(r)
    && ((c.alsoSection && (r.sec === c.alsoSection || (r.secs || []).includes(c.alsoSection)))
      || (c.alsoName && c.alsoName.test(r.name))
      || (c.alsoSvc && (r.svc || []).some((s) => c.alsoSvc.includes(s))))).sort(byReach);
  if (more.length) groups.push({ key: "more", label: c.otherLabel, items: more });
  return groups;
}
