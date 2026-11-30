import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Icon from "./Icon.jsx";
import { openOverlay, closeOverlay, dropOverlay } from "../overlay.js";

/* flyers live in public/flyers and are published with the site */
const BASE = import.meta.env.BASE_URL;
export const flyerSrc = (f) => BASE + f;

/* phones that can hand a picture to Messages or WhatsApp; a computer gets a
   download link instead */
const canSendFiles = () => {
  try {
    return !!(navigator.canShare && navigator.canShare({ files: [new File([""], "flyer.jpg", { type: "image/jpeg" })] }));
  } catch (err) {
    return false;
  }
};

/*
 * An event's flyer, as a post in a feed would show it: the picture on the
 * card (English or Spanish when there are both), and a tap opens it full
 * size with a button to send it to a family.
 */
export default function Flyer({ img, title, text }) {
  const [pick, setPick] = useState(0);
  const [big, setBig] = useState(false);
  const [file, setFile] = useState(null);
  const closeRef = useRef(null);
  const cur = img[Math.min(pick, img.length - 1)];
  const src = flyerSrc(cur.f);
  const name = cur.f.split("/").pop();
  const alt = "Flyer: " + title + (cur.label ? " (" + cur.label + ")" : "");
  const sendable = canSendFiles();

  const show = () => {
    const close = () => setBig(false);
    closeRef.current = close;
    setBig(true);
    openOverlay(close);
  };
  useEffect(() => () => { if (closeRef.current) dropOverlay(closeRef.current); }, []);

  useEffect(() => {
    if (!big) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (ev) => { if (ev.key === "Escape") closeOverlay(); };
    window.addEventListener("keydown", onKey);
    /* fetched as soon as it opens, so the share sheet comes straight from
       the tap: Safari refuses a share that has to wait for a download */
    let live = true;
    setFile(null);
    if (sendable) {
      fetch(src).then((r) => r.blob())
        .then((b) => { if (live) setFile(new File([b], name, { type: b.type || "image/jpeg" })); })
        .catch(() => {});
    }
    return () => {
      live = false;
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [big, src]); // eslint-disable-line react-hooks/exhaustive-deps

  const send = async () => {
    try { await navigator.share({ files: [file], text }); } catch (err) { /* closed without sending */ }
  };

  /* on the body, outside the app: "Larger text" zooms the app, and a zoomed
     full-screen view would run off the bottom of the phone */
  const host = typeof document !== "undefined" ? document.body : null;

  return (
    <div className="flyer">
      <button className="flyer-open" onClick={show} aria-label={"See the flyer full size: " + title}>
        <img src={src} alt={alt} width={cur.w} height={cur.h} loading="lazy" decoding="async" />
        <span className="flyer-hint">Tap to see the whole flyer</span>
      </button>
      {img.length > 1 && (
        <div className="flyer-langs" role="group" aria-label="Which flyer">
          {img.map((x, k) => (
            <button key={x.f} className={"chip" + (k === pick ? " chip-on" : "")}
              aria-pressed={k === pick ? "true" : "false"} onClick={() => setPick(k)}>
              {x.label || "English"}
            </button>
          ))}
        </div>
      )}

      {big && host && createPortal(
        <div className="flyer-view" role="dialog" aria-modal="true" aria-label={alt}>
          <div className="flyer-view-bar">
            <strong>{title}</strong>
            <button className="btn" onClick={closeOverlay} autoFocus>Close</button>
          </div>
          <div className="flyer-view-pic" onClick={(ev) => { if (ev.target === ev.currentTarget) closeOverlay(); }}>
            <img src={src} alt={alt} />
          </div>
          <div className="flyer-view-bar actions">
            {sendable
              ? (
                <button className="btn primary" onClick={send} disabled={!file}>
                  <Icon name="send" size={16} />{file ? "Send to a family" : "Getting it ready…"}
                </button>
              )
              : (
                <a className="btn primary" href={src} download={name}>Save the flyer</a>
              )}
            <a className="btn" href={src} target="_blank" rel="noreferrer">Open by itself to zoom</a>
          </div>
        </div>,
        host,
      )}
    </div>
  );
}
