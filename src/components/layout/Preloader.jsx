import { useEffect, useState } from "react";
import { profile } from "../../data/portfolio.js";

const MIN = 1900;

/** Site loading animation: logo + ring + progress, then a two-panel curtain reveal. */
export default function Preloader() {
  const [p, setP] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("is-loading");
    let raf, ready = document.readyState === "complete", finished = false;
    const start = performance.now();
    const onLoad = () => { ready = true; };
    if (!ready) window.addEventListener("load", onLoad, { once: true });
    document.fonts?.ready.then(() => { if (document.readyState !== "loading") ready = true; });

    const finish = () => {
      if (finished) return; finished = true;
      setP(100); setLeaving(true);
      setTimeout(() => root.classList.remove("is-loading"), 350);   // hero animations start as the curtain opens
      setTimeout(() => setGone(true), 1300);
    };
    const tick = (t) => {
      const e = t - start, x = Math.min(e / MIN, 1);
      const v = Math.min(1 - Math.pow(1 - x, 3), ready ? 1 : 0.9) * 100;
      setP(v);
      if ((ready && e >= MIN) || e > 6000) finish(); else raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("load", onLoad); root.classList.remove("is-loading"); };
  }, []);

  if (gone) return null;
  return (
    <div className={`loader ${leaving ? "is-leaving" : ""}`} role="status" aria-label="Loading portfolio">
      <i className="loader__panel loader__panel--t" /><i className="loader__panel loader__panel--b" />
      <div className="loader__center">
        <div className="loader__mark">
          <svg viewBox="0 0 120 120" aria-hidden="true"><circle className="loader__track" cx="60" cy="60" r="54" /><circle className="loader__arc" cx="60" cy="60" r="54" style={{ strokeDashoffset: 339 - 339 * (p / 100) }} /></svg>
          <span>OM</span>
        </div>
        <p className="loader__name" aria-hidden="true">{[...profile.name].map((c, i) => <b key={i} style={{ "--i": i }}>{c === " " ? "\u00A0" : c}</b>)}</p>
        <div className="loader__bar"><i style={{ transform: `scaleX(${p / 100})` }} /></div>
        <div className="loader__meta"><span>Loading portfolio</span><strong>{Math.round(p)}%</strong></div>
      </div>
    </div>
  );
}
