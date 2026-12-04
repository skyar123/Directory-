import Icon from "./Icon.jsx";
import { CATEGORIES } from "../mapCategories.js";

/* Every listing with a street address as a Google My Maps import. The files
   are rebuilt with every update of the site (scripts/map.mjs), so a fresh
   download always matches the directory. */
const fileUrl = (f) => new URL("map/" + f, window.location.href.split("#")[0]).href;

export default function MapExport() {
  return (
    <details className="cal-sub map-sub">
      <summary><Icon name="pin" size={16} />Map of every resource (Google My Maps)</summary>
      <p className="tiny">About 270 places with a street address, color-coded by what they help with. Tap a pin for the phone, hours, Spanish access, website and a link back here. Phone-only, mobile and confidential services are not on the map.</p>
      <div className="cal-sub-btns">
        <a className="btn primary" href={fileUrl("wnc-resources.kml")} download>Download map file (KML)</a>
        <a className="btn" href={fileUrl("wnc-resources.csv")} download>Download spreadsheet (CSV)</a>
        <a className="btn" href="https://www.google.com/maps/d/" target="_blank" rel="noreferrer">Open Google My Maps</a>
      </div>
      <ol className="map-steps tiny">
        <li>Download the map file above.</li>
        <li>In Google My Maps, tap <strong>Create a new map</strong>, then <strong>Import</strong> under the first layer, and choose the file.</li>
        <li>Pins arrive colored by category, one folder each. Share the map from My Maps to give the team the link.</li>
        <li>To update it later, delete the layer and import a fresh download.</li>
      </ol>
      <ul className="map-legend">
        {CATEGORIES.map((c) => (
          <li key={c.id}><span className="map-dot" style={{ background: "#" + c.rgb }} aria-hidden="true">{c.emoji}</span>{c.label}</li>
        ))}
      </ul>
    </details>
  );
}
