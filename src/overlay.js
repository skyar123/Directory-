/*
 * A picture opened over the page takes a step in the browser history, as the
 * crisis panel does, so a phone's Back button closes it instead of leaving
 * the page. App's popstate handler calls popOverlay first; when it returns
 * true the pop was only that step, and nothing else changes.
 */
let closer = null;

export function openOverlay(close) {
  closer = close;
  window.history.pushState({ ...(window.history.state || {}), overlay: 1 }, "", window.location.hash || "#/find");
}

/* the Close button goes back the step the picture took; that pop closes it */
export function closeOverlay() {
  if (closer) window.history.back();
}

export function popOverlay() {
  if (!closer) return false;
  const close = closer;
  closer = null;
  close();
  return true;
}

/* a card that leaves the page while its picture is open */
export function dropOverlay(close) {
  if (closer === close) closer = null;
}
