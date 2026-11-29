import { LINES } from "./NeedStart.jsx";
import { phoneParts } from "./ResourceCard.jsx";

/* The crisis lines, one tap from every screen (the red button in the header),
   instead of filling the top of the home screen. Each number sits on its own
   line under the name, so a long one does not squeeze the name. */
export default function CrisisSheet({ open, onClose, resById }) {
  if (!open) return null;
  const lines = LINES.map(([id, short, sub]) => [resById.get(id), short, sub]).filter(([r]) => r && r.phone);
  return (
    <div className="sheet" role="dialog" aria-label="Crisis lines">
      <button className="sheet-backdrop" aria-label="Close" onClick={onClose} />
      <div className="sheet-panel crisis-panel">
        <div className="sheet-head">
          <h2>Help right now</h2>
          <button className="linkish" onClick={onClose}>Close</button>
        </div>
        <a className="crisis-911" href="tel:911">In danger right now? <strong>Call 911</strong></a>
        <ul className="crisis-list">
          {lines.map(([r, short, sub]) => {
            const p = phoneParts(r.phone)[0];
            if (!p) return null;
            return (
              <li key={r.id}>
                <a href={p.href}>
                  <strong>{short}</strong>
                  <span>{sub}</span>
                  <em>Call {p.number}{p.label ? ` (${p.label})` : ""}</em>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
