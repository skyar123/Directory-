/*
 * The app's events as iCalendar feeds, so Google Calendar (or Apple or
 * Outlook) can subscribe by URL and pick up every change on its own.
 *
 * Built on every `vite build` (see vite.config.js) into dist/calendar/:
 *   wnc-family-events.ics  everything on the Events tab
 *   wnc-team-picks.ics     only the team's own picks (data/events.json)
 * Events that ended more than 30 days ago are left out.
 *
 *   node scripts/ics.mjs [outDir]   builds them by hand (default dist/calendar)
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const read = (f) => JSON.parse(readFileSync(new URL(`../data/${f}`, import.meta.url), "utf8"));
const TZ = "America/New_York";
const SITE = "https://hilarious-bienenstitch-783e5e.netlify.app/";

/* "10am-4pm", "5-8pm", "noon-4pm", "From 9am", "6pm to 9:30pm": start and end
   as [hour, minute]; null when the text gives no clock time */
const CLOCK = /\b(noon|\d{1,2}(?::\d{2})?\s*(?:am|pm)?)\s*(?:-|to)\s*(noon|\d{1,2}(?::\d{2})?\s*(?:am|pm))|\b(noon|\d{1,2}(?::\d{2})?\s*(?:am|pm))/i;
const part = (s, fallback) => {
  s = s.trim().toLowerCase();
  if (s === "noon") return { h: 12, m: 0, ap: "pm" };
  const m = s.match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/);
  if (!m) return null;
  return { h: +m[1], m: +(m[2] || 0), ap: m[3] || fallback };
};
const to24 = ({ h, m, ap }) => [ap === "pm" && h !== 12 ? h + 12 : ap === "am" && h === 12 ? 0 : h, m];
export function parseTime(text) {
  const t = (text || "").match(CLOCK);
  if (!t) return null;
  if (t[3]) {
    const s = part(t[3]);
    if (!s || !s.ap) return null;
    const [h, m] = to24(s);
    return { start: [h, m], end: [Math.min(h + 1, 23), m] };
  }
  const e = part(t[2]);
  if (!e || !e.ap) return null;
  let s = part(t[1], e.ap);
  if (!s) return null;
  let start = to24(s);
  const end = to24(e);
  /* "11-1pm": the start was in the morning */
  if (!/am|pm|noon/i.test(t[1]) && start[0] * 60 + start[1] > end[0] * 60 + end[1]) start = to24({ ...s, ap: "am" });
  return { start, end };
}

const esc = (s) => String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
/* lines longer than 75 octets continue on the next line after a space */
const fold = (line) => {
  const bytes = Buffer.from(line, "utf8");
  if (bytes.length <= 75) return line;
  const out = [];
  let cur = "";
  for (const ch of line) {
    if (Buffer.byteLength(cur + ch, "utf8") > (out.length ? 74 : 75)) { out.push(cur); cur = ""; }
    cur += ch;
  }
  out.push(cur);
  return out.join("\r\n ");
};
const ymd = (iso) => iso.replace(/-/g, "");
const nextDay = (iso) => { const d = new Date(iso + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + 1); return d.toISOString().slice(0, 10); };
const hm = ([h, m]) => String(h).padStart(2, "0") + String(m).padStart(2, "0") + "00";
const link = (w) => (w ? (w.startsWith("http") ? w : "https://" + w) : "");

function vevent(e, stamp) {
  const t = e.end ? null : parseTime(e.time);
  const lines = ["BEGIN:VEVENT", `UID:${e.id}@wnc-family-directory`, `DTSTAMP:${stamp}`];
  if (t) {
    lines.push(`DTSTART;TZID=${TZ}:${ymd(e.date)}T${hm(t.start)}`, `DTEND;TZID=${TZ}:${ymd(e.date)}T${hm(t.end)}`);
  } else {
    lines.push(`DTSTART;VALUE=DATE:${ymd(e.date)}`, `DTEND;VALUE=DATE:${ymd(nextDay(e.end || e.date))}`);
  }
  lines.push(`SUMMARY:${esc(e.what)}`);
  if (e.where) lines.push(`LOCATION:${esc(e.where)}`);
  const url = link(e.w);
  const desc = [
    e.time && `When: ${e.time}`,
    e.detail,
    e.note,
    e.cost && `Cost: ${e.cost}`,
    e.ph && `Phone: ${e.ph}`,
    url && `More: ${url}`,
    e.org && `From: ${e.org}`,
    "Dates and places change: call or check the listing before going. From the WNC Family Resource Directory.",
  ].filter(Boolean).join("\n\n");
  lines.push(`DESCRIPTION:${esc(desc)}`);
  if (url) lines.push(`URL:${url}`);
  lines.push("END:VEVENT");
  return lines;
}

const VTIMEZONE = [
  "BEGIN:VTIMEZONE", `TZID:${TZ}`,
  "BEGIN:DAYLIGHT", "TZOFFSETFROM:-0500", "TZOFFSETTO:-0400", "TZNAME:EDT", "DTSTART:19700308T020000", "RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU", "END:DAYLIGHT",
  "BEGIN:STANDARD", "TZOFFSETFROM:-0400", "TZOFFSETTO:-0500", "TZNAME:EST", "DTSTART:19701101T020000", "RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU", "END:STANDARD",
  "END:VTIMEZONE",
];

export function calendar(name, desc, events, now = new Date()) {
  const stamp = now.toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
  const cutoff = new Date(now.getTime() - 30 * 864e5).toISOString().slice(0, 10);
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//WNC Family Resource Directory//Events//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    `X-WR-CALNAME:${esc(name)}`, `X-WR-CALDESC:${esc(desc)}`, `X-WR-TIMEZONE:${TZ}`,
    "REFRESH-INTERVAL;VALUE=DURATION:PT6H", "X-PUBLISHED-TTL:PT6H",
    ...VTIMEZONE,
  ];
  for (const e of events) if ((e.end || e.date) >= cutoff) lines.push(...vevent(e, stamp));
  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}

export function buildFeeds(outDir, now = new Date()) {
  const picks = read("events.json").events;
  const cal = read("calendar.json").events.map((e) => ({ ...e, tags: e.tags || [] }));
  mkdirSync(outDir, { recursive: true });
  const all = calendar("WNC family events", `Free and low-cost family events, deadlines and sign-ups in Western North Carolina, from the WNC Family Resource Directory (${SITE}). Updates on its own.`, picks.concat(cal), now);
  const team = calendar("WNC family events: team picks", `The team's own picks: giveaways, markets, holiday help and deadlines, from the WNC Family Resource Directory (${SITE}). Updates on its own.`, picks, now);
  writeFileSync(`${outDir}/wnc-family-events.ics`, all);
  writeFileSync(`${outDir}/wnc-team-picks.ics`, team);
  return { all: (all.match(/BEGIN:VEVENT/g) || []).length, team: (team.match(/BEGIN:VEVENT/g) || []).length };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const out = process.argv[2] || fileURLToPath(new URL("../dist/calendar", import.meta.url));
  console.log(buildFeeds(out));
}
