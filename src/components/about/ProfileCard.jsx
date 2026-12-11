import { useEffect, useRef, useState } from "react";
import useInView from "../../hooks/useInView.js";
import { profile } from "../../data/portfolio.js";

/**
 * Hanging ID card with pendulum physics.
 * - drag it and let go: it swings
 * - scroll the page: the scroll speed pushes the card
 */
export default function ProfileCard() {
  const stage = useRef(null), rig = useRef(null);
  const s = useRef({ a: 0, v: 0, drag: false });
  const [missing, setMissing] = useState(false);
  const [viewRef, visible] = useInView("-10% 0px");

  useEffect(() => { if (visible) { s.current.a = -34; s.current.v = 0; } }, [visible]);

  useEffect(() => {
    let raf, lastY = window.scrollY;
    const onScroll = () => {
      const dy = window.scrollY - lastY; lastY = window.scrollY;
      if (!s.current.drag) s.current.v += Math.max(-60, Math.min(60, dy)) * 0.03;
    };
    const tick = () => {
      const o = s.current;
      if (!o.drag) { o.v += -0.018 * o.a; o.v *= 0.985; o.a += o.v; }
      if (rig.current) rig.current.style.transform = `rotate(${o.a}deg)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); };
  }, []);

  const down = (e) => { s.current.drag = true; e.currentTarget.setPointerCapture(e.pointerId); };
  const move = (e) => {
    const o = s.current; if (!o.drag) return;
    const b = stage.current.getBoundingClientRect();
    let deg = (Math.atan2(e.clientX - (b.left + b.width / 2), Math.max(60, e.clientY - b.top)) * 180) / Math.PI;
    deg = Math.max(-65, Math.min(65, deg));
    o.v = deg - o.a; o.a = deg;
  };
  const up = () => { s.current.drag = false; };

  return (
    <div className="lan-stage" ref={(n) => { stage.current = n; viewRef.current = n; }}>
      <div className="lan" ref={rig}>
        <div className="lan__strap" />
        <div className="pcard" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
          <div className="pcard__clip" />
          <div className="pcard__photo">
            {missing ? <span>OM</span> : <img src="/card.webp" alt={profile.name} onError={() => setMissing(true)} draggable="false" />}
          </div>
          <h3>{profile.name}</h3>
          <p>Full Stack Developer</p>
          <div className="pcard__meta"><span>ID · OM-2026</span><span>Kolhapur, IN</span></div>
          <i className="pcard__shine" />
        </div>
      </div>
      <span className="lan__hint">Drag me · scroll to swing</span>
    </div>
  );
}
