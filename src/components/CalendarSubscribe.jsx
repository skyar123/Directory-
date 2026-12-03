import Icon from "./Icon.jsx";

/* The Events tab as a calendar anyone can subscribe to. The feeds are
   rebuilt with every update of the site (scripts/ics.mjs), and Google,
   Apple and Outlook re-read a subscribed feed on their own, so new events
   show up without anyone copying them over. */
const FEEDS = [
  ["wnc-family-events.ics", "Everything", "All the events here, library story times included"],
  ["wnc-team-picks.ics", "Team picks only", "Giveaways, markets, holiday help and deadlines"],
];
const feedUrl = (file) => new URL("calendar/" + file, window.location.href.split("#")[0]).href;
const googleUrl = (file) => "https://calendar.google.com/calendar/r?cid=" + encodeURIComponent(feedUrl(file).replace(/^https?:/, "webcal:"));

export default function CalendarSubscribe({ onCopy }) {
  return (
    <details className="cal-sub">
      <summary><Icon name="calendar" size={16} />Get these events in Google Calendar</summary>
      <p className="tiny">Subscribing keeps the calendar up to date on its own: new and changed events show up within a day. Anyone can subscribe, so it can be shared with families too.</p>
      {FEEDS.map(([file, label, sub]) => (
        <div key={file} className="cal-sub-row">
          <span><strong>{label}</strong><small>{sub}</small></span>
          <span className="cal-sub-btns">
            <a className="btn primary" href={googleUrl(file)} target="_blank" rel="noreferrer">Add to Google Calendar</a>
            <button className="btn" onClick={() => onCopy(feedUrl(file), "Calendar link copied. In Apple or Outlook, add a calendar by URL and paste it.")}>
              Copy link (Apple, Outlook)
            </button>
          </span>
        </div>
      ))}
    </details>
  );
}
