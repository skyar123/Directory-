import { useState } from "react";
import { SECBY, NEEDBY, FIELDS, telHref } from "../data.js";
import { VerifyBadge, MissingBits, Field } from "./bits.jsx";
import Icon from "./Icon.jsx";
import Flyer from "./Flyer.jsx";
import { localToday } from "../events.js";

/* What a family can be sent: only the public contact facts. Staff notes,
   details and sources stay out, because they are written for the team. */
export function familyText(r) {
  const facts = [
    r.name,
    r.phone && `Call: ${r.phone}`,
    r.address && `Where: ${r.address}`,
    r.hours && `When: ${r.hours}`,
    r.web && `Website: ${r.web}`,
    r.email && `Email: ${r.email}`,
    r.backup && `If that doesn't work: ${r.backup}`,
  ].filter(Boolean);
  return facts.join("\n") + "\n\nBefore you go, it helps to call and ask: are you open and taking people this week, "
    + "what should I bring, can my children come with me, is there an interpreter, and what is the easiest way to get there?";
}

/* a website as people say it: no https:// or www., and a long address cut to one line */
const shortWeb = (w) => {
  const s = String(w || "").replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");
  return s.length > 34 ? s.slice(0, 32) + "…" : s;
};

/* The workbook put short tags and a staff note in one field, split by "|"
   ("Free, Kids / 0-5 | Verified 8/2026. Applications open in January").
   Tags become chips; a note (a sentence) is shown as a sentence, not chopped
   into chips at every comma. */
const splitTags = (t) => {
  const chips = [], notes = [];
  String(t || "").split(/\s*\|\s*/).filter(Boolean).forEach((seg) => {
    if (seg.length > 30 && /[.:]\s|\.$/.test(seg)) notes.push(seg);
    else chips.push(...seg.split(/\s*,\s*/).filter(Boolean));
  });
  return { chips, notes };
};

/* Each number in a phone field, with what it is for: "828-398-6011
   (recorded message) / 828-442-7597 (coordinator)" is two numbers, so two
   call buttons, where one button used to dial only the first. */
const NUMBER = /(?:\+?1[\s.-]?)?(?:\(\d{3}\)|\d{3})[\s.-]?\d{3}[\s.-]?\d{4}|\b(?:211|311|911|988)\b/;
export function phoneParts(phone) {
  const pieces = [];
  let depth = 0, cur = "";
  for (const ch of String(phone || "")) {
    if (ch === "(") depth++;
    if (ch === ")") depth = Math.max(0, depth - 1);
    if (depth === 0 && /[/,;]/.test(ch)) { pieces.push(cur); cur = ""; } else cur += ch;
  }
  pieces.push(cur);
  return pieces.map((p) => {
    const m = p.match(NUMBER);
    if (!m) return null;
    const label = p.replace(m[0], "").replace(/[()]/g, " ").replace(/\s{2,}/g, " ").replace(/^[\s:,-]+|[\s:,-]+$/g, "");
    return { number: m[0].trim(), label, href: telHref(m[0]) };
  }).filter(Boolean).slice(0, 3);
}

/* A street address opens in the phone's map app for directions. Only a
   real street address does ("Mobile", "Several sites" and "Online" do not). */
export const mapHref = (address) => {
  const a = String(address || "").trim();
  if (!/^\d+\s+\S/.test(a)) return "";
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(/\bNC\b/.test(a) ? a : a + ", NC");
};

/* One line saying what the program is, from its write-up. Web addresses,
   phone numbers, emails and the workbook's cross-references ("see Part 16")
   are taken out first, a sentence is not split after "St." or "Dr.", and a
   line that is only hours, an address or a fragment is passed over. */
const ABBR = /\b(st|ave|rd|dr|blvd|hwy|mt|ste|inc|jr|sr|dept|no|vs|approx|etc|ln|pkwy|ct|ft|e\.g|i\.e|[nsew])\.$/i;
const TIMEISH = /^(\d.*|am|pm|((mon|tue|wed|thu|fri|sat|sun)\w*)([-–](mon|tue|wed|thu|fri|sat|sun)\w*)?|daily|weekdays?|weekends?|noon|midnight|by|appointment|only|and|to|hours?)$/i;
/* "610 Haywood Rd." ends a sentence; "St. Paul's" does not */
const STREET_END = /\d+\s+(\S+\s+){0,3}(st|ave|rd|dr|blvd|hwy|ln|pkwy|ct)\.$/i;
/* notes written for the team, not about the program */
const STAFF_NOTE = /\b(skylar|web search|online listing|source|verified|checked|workbook|conflict|local contacts|before referring)\b/i;
const sentenceIn = (text) => {
  const cleaned = String(text || "")
    .replace(/^\([^)]*\):?\s*/, "")
    .replace(/\(\s*see [^)]*\)/gi, "")
    .replace(/\bhttps?:\/\/\S+/g, "")
    .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, "")
    .replace(/\b[\w-]+(\.[\w-]+)*\.(org|com|net|gov|edu|coop|us|info|io)(\/[^\s,;)]*)?/gi, "")
    .replace(/(?:\+?1[\s.-]?)?(?:\(\d{3}\)|\d{3})[\s.-]\d{3}[\s.-]\d{4}(\s*(ext\.?|x)\s*\d+)?/gi, "")
    .replace(/\(\s*[,;/]?\s*\)/g, "")
    .replace(/\s+([,;.)])/g, "$1")
    .replace(/([,;:])(\s*[,;:.])+/g, "$1")
    .replace(/\s{2,}/g, " ")
    .trim();
  const raw = cleaned.split(/(?<=[.!?])\s+/);
  const sentences = [];
  for (const piece of raw) {
    const prev = sentences[sentences.length - 1];
    if (prev && ((ABBR.test(prev) && !STREET_END.test(prev)) || !/^[A-Z0-9"“$]/.test(piece))) {
      sentences[sentences.length - 1] += " " + piece;
    } else sentences.push(piece);
  }
  for (const s0 of sentences) {
    let s = s0.replace(/^[\s"'“”(),;:./-]+/, "").replace(/^(and|or|also|plus)\s+/i, "").replace(/[\s,;:]+$/, "").trim();
    if (!s.includes("(")) s = s.replace(/\)/g, "");
    if (STAFF_NOTE.test(s)) continue;
    const wordsIn = s.split(/[\s,;:/()]+/).filter(Boolean);
    const real = wordsIn.filter((w) => /^[a-z]{3,}/i.test(w) && !TIMEISH.test(w));
    if (real.length < 4) continue;
    if (/^\d+\s+\w+\s+(st|ave|rd|dr|blvd|hwy|ln|way|pl|ct|circle|road|street)\b/i.test(s) && real.length < 7) continue;
    const cap = s.charAt(0).toUpperCase() + s.slice(1);
    return cap.length > 120 ? cap.slice(0, 117).replace(/\s+\S*$/, "").replace(/[,;:]$/, "") + "…" : cap;
  }
  return "";
};
export const summaryOf = (r) => sentenceIn(r.detail) || sentenceIn(r.note);

export default function ResourceCard({ r, open, onToggle, onEdit, onVerify, onCopy, inPlan, onPlan, showGaps,
  today, starred, onStar, onPage, page }) {
  const s = SECBY[r.sec] || SECBY.X;
  const [editing, setEditing] = useState(false);
  const phones = phoneParts(r.phone);
  const url = r.web ? (r.web.startsWith("http") ? r.web : "https://" + r.web) : "";
  const map = mapHref(r.address);
  const answers = r.needs.filter((k) => NEEDBY[k]);
  const { chips: tagChips, notes: tagNotes } = splitTags(r.tags);
  const sum = summaryOf(r);
  /* closed: name, one line, call; open (or on its own page): everything */
  const full = open || page;
  /* a time-limited listing (a holiday meal) reached by an old link */
  const ended = r.until && r.until < localToday()
    ? new Date(r.until + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : "";

  /* the phone's own share menu (a text message, an email), or a copy on a
     computer, with the family-safe facts only */
  const share = async () => {
    const text = familyText(r);
    if (typeof navigator !== "undefined" && navigator.share && window.matchMedia?.("(pointer: coarse)").matches) {
      try { await navigator.share({ title: r.name, text }); return; } catch (e) { if (e && e.name === "AbortError") return; }
    }
    onCopy(text, "Copied for a family. Paste it into a text message or an email.");
  };

  return (
    <article className={"card" + (full ? "" : " compact")} data-open={full ? "true" : "false"} style={{ "--sec": s.deep }}>
      <button className="card-head" onClick={onToggle} aria-expanded={full ? "true" : "false"}>
        <span className="card-title">
          <strong>{r.name}</strong>
          {sum && !full && <span className="card-sum">{sum}</span>}
          {full && s.id !== "X" && (
            <span className="card-sub">
              <span className="dot" style={{ background: s.deep }} />
              {s.name}
            </span>
          )}
        </span>
        {!page && <span className="card-caret">{open ? "Close" : "Details"}<Icon name={open ? "minus" : "plus"} size={14} /></span>}
      </button>

      <div className="card-badges">
        {today && <span className="badge today-b">Open today</span>}
        {r.startHere && <span className="badge start">Start here</span>}
        {r.readFirst && <span className="badge warn">Read the note first</span>}
        {r.isNew && <span className="badge new">New</span>}
        {(full || r.verified) && <VerifyBadge r={r} />}
        {/* "Not listed - ask" is the default and says nothing, so only real language access shows */}
        {r.spanish && !/^⚪/u.test(r.spanish) && <span className="badge sp">{r.spanish.replace(/^[^\w]+/, "")}</span>}
        {showGaps && <MissingBits r={r} />}
      </div>

      <div className="card-actions">
        {/* the first number is the main line; any others are listed
            smaller below, so a second program's number never looks like
            this program's main line */}
        {phones.slice(0, 1).map((p) => (
          <a key={p.href + p.label} className="act call" href={p.href} aria-label={`Call ${r.name}${p.label ? ", " + p.label : ""}: ${p.number}`}>
            <Icon name="phone" size={14} />
            <span className="call-txt">{p.number}{p.label && <small>{p.label}</small>}</span>
          </a>
        ))}
        {full && map && (
          <a className="act link" href={map} target="_blank" rel="noreferrer">
            <Icon name="pin" size={14} />Directions
          </a>
        )}
        {full && url && (
          <a className="act link" href={url} target="_blank" rel="noreferrer">
            <Icon name="link" size={14} /><span className="act-label">{shortWeb(r.web)}</span>
          </a>
        )}
        {full && r.email && (
          <a className="act link" href={"mailto:" + r.email}>
            <Icon name="mail" size={14} />{r.email}
          </a>
        )}
        {full && r.address && <span className="act loc"><Icon name="pin" size={14} />{r.address}</span>}
        {full && r.hours && <span className="act loc"><Icon name="clock" size={14} />{r.hours}</span>}
      </div>
      {full && phones.length > 1 && (
        <p className="other-numbers">
          <span>Other numbers:</span>
          {phones.slice(1).map((p) => (
            <a key={p.href + p.label} href={p.href} aria-label={`Call ${p.label || "the other number"}: ${p.number}`}>
              <Icon name="phone" size={12} />{p.number}{p.label ? ` (${p.label})` : ""}
            </a>
          ))}
        </p>
      )}

      {full && (
        <div className="card-body">
          {ended && <p className="callout ended">This was for a set time and ended on {ended}. It stays here for the record.</p>}
          {r.note && <p className="callout">{r.note}</p>}
          {r.detail && <p className="detail">{r.detail}</p>}
          {!!r.img?.length && (
            <Flyer img={r.img} title={r.name}
              text={[r.name, r.phone, r.address, r.web].filter(Boolean).join("\n")} />
          )}
          {r.backup && (
            <p className="backup"><strong>If this doesn't work:</strong> {r.backup}</p>
          )}
          {!!tagNotes.length && tagNotes.map((t, i) => <p key={i} className="tiny tag-note">{t}</p>)}
          {!!tagChips.length && (
            <p className="tags">{tagChips.map((t, i) => <span key={i}>{t}</span>)}</p>
          )}
          {r.spanishDetail && <p className="tiny"><strong>Spanish:</strong> {r.spanishDetail}</p>}
          {r.point && <p className="tiny"><strong>Point person:</strong> {r.point}</p>}

          <div className="row-btns main-btns">
            {onCopy && (
              <button className="btn primary" onClick={share}>
                <Icon name="send" size={15} />Send to a family
              </button>
            )}
            {onPlan && (
              <button className={"btn" + (inPlan ? " in-plan" : "")} onClick={onPlan} aria-pressed={inPlan ? "true" : "false"}>
                {inPlan ? "✓ In the visit plan" : "Add to visit plan"}
              </button>
            )}
            {onStar && (
              <button className={"btn" + (starred ? " in-plan" : "")} onClick={onStar} aria-pressed={starred ? "true" : "false"}>
                {starred ? "★ Saved" : "☆ Save"}
              </button>
            )}
            {onPage && !page && <button className="btn" onClick={onPage}>Open full page</button>}
          </div>

          <details className="staff-tools">
            <summary>Staff tools: edit, mark checked, source</summary>
            <div className="row-btns">
              <button className="btn" onClick={() => setEditing((v) => !v)}>
                {editing ? "Close editor" : "Edit this listing"}
              </button>
              <button className="btn" onClick={onVerify}>Mark checked today</button>
            </div>
            {!!answers.length && (
              <p className="tiny">
                <strong>SNIFF questions:</strong>{" "}
                {answers.map((k) => NEEDBY[k].section + " " + NEEDBY[k].code + " " + NEEDBY[k].label).join(" · ")}
              </p>
            )}
            {r.origSection && <p className="tiny"><strong>Workbook section:</strong> {r.origSection}</p>}
            <p className="tiny src">
              Source: {r.source}{r.verifiedBy ? " · checked by " + r.verifiedBy : ""}
            </p>
            {editing && (
              <div className="editor">
                {FIELDS.map(([key, label]) => (
                  <Field key={key} label={label} value={r[key] || ""} area={key === "detail"}
                    onChange={(v) => onEdit(key, v)} />
                ))}
                <p className="tiny">Edits are saved in this browser. Export from the Data tab to keep them.</p>
              </div>
            )}
          </details>
        </div>
      )}
    </article>
  );
}
