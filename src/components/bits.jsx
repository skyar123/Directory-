export function Chip({ children, dot, onClick, active, title }) {
  return (
    <button className={"chip" + (active ? " chip-on" : "")} onClick={onClick} title={title}
      aria-pressed={active ? "true" : "false"}>
      {dot && <span className="dot" style={{ background: dot }} />}
      {children}
    </button>
  );
}

/* "2026-08-01" as people say it: "Aug 2026" */
export const monthYear = (iso) => {
  const m = String(iso || "").match(/^(\d{4})-(\d{2})/);
  if (!m) return String(iso || "");
  return new Date(+m[1], +m[2] - 1, 1).toLocaleDateString("en-US", { month: "short", year: "numeric" });
};

export function VerifyBadge({ r }) {
  if (r.verified) return <span className="badge ok" title={"Checked " + r.verified}>Checked {monthYear(r.verified)}</span>;
  /* most rows are not checked yet, so this stays quiet; Checked is what stands out */
  return <span className="badge muted">Not checked yet</span>;
}

export function MissingBits({ r }) {
  const gaps = [];
  if (!r.phone) gaps.push("phone");
  if (!r.web) gaps.push("website");
  if (!r.address) gaps.push("address");
  if (!r.hours) gaps.push("hours");
  if (!r.point) gaps.push("point person");
  if (!gaps.length) return null;
  return <span className="badge gap">No {gaps.join(", ")}</span>;
}

export function Field({ label, value, onChange, area }) {
  return (
    <label className="field">
      <span>{label}</span>
      {area
        ? <textarea value={value} rows={4} onChange={(e) => onChange(e.target.value)} />
        : <input value={value} onChange={(e) => onChange(e.target.value)} />}
    </label>
  );
}
