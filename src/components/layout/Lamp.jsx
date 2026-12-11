import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const BASE = 44;

/**
 * Realistic hanging lamp. The empty <span> slot lives in the header; the lamp itself is
 * portalled to <body> (so it stays above the "lights out" overlay) and aligned to the slot.
 * The pull-chain is a ball chain with spring physics: it stretches while dragged,
 * overshoots, swings and settles when released.
 */
export default function Lamp({ lights }) {
  const slot = useRef(null), bulb = useRef(null), line = useRef(null), rope = useRef(null);
  const [pos, setPos] = useState(null);
  const [swinging, setSwinging] = useState(false);
  const ph = useRef({ ext: 0, v: 0, ang: 0, av: 0, drag: false, sx: 0, sy: 0, moved: 0, raf: 0 });

  const measure = useCallback(() => {
    if (!slot.current) return;
    const r = slot.current.getBoundingClientRect();
    const b = bulb.current?.getBoundingClientRect();
    setPos({ x: r.left + r.width / 2, y: b ? b.bottom : 80 });
  }, []);
  useLayoutEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(slot.current); ro.observe(document.body);
    window.addEventListener("resize", measure);
    const t = setTimeout(measure, 900); // after header intro animation
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); clearTimeout(t); };
  }, [measure]);

  const paint = () => {
    const p = ph.current;
    if (line.current) line.current.style.height = `${BASE + p.ext}px`;
    if (rope.current) rope.current.style.transform = `rotate(${p.ang}deg)`;
  };
  const loop = () => {
    const p = ph.current;
    if (!p.drag) { p.v += -p.ext * 0.12; p.v *= 0.82; p.ext += p.v; p.av += -p.ang * 0.07; p.av *= 0.9; p.ang += p.av; }
    paint();
    const live = p.drag || Math.abs(p.ext) > 0.05 || Math.abs(p.v) > 0.05 || Math.abs(p.ang) > 0.02 || Math.abs(p.av) > 0.02;
    if (live) p.raf = requestAnimationFrame(loop); else { p.ext = p.ang = 0; paint(); p.raf = 0; }
  };
  const kick = () => { if (!ph.current.raf) ph.current.raf = requestAnimationFrame(loop); };
  useEffect(() => () => cancelAnimationFrame(ph.current.raf), []);

  const fire = () => {
    setSwinging(false);
    requestAnimationFrame(() => setSwinging(true));
    setTimeout(() => setSwinging(false), 1900);
    lights.toggle();
  };
  const down = (e) => { const p = ph.current; p.drag = true; p.sx = e.clientX; p.sy = e.clientY; p.moved = 0; e.currentTarget.setPointerCapture(e.pointerId); kick(); };
  const move = (e) => {
    const p = ph.current; if (!p.drag) return;
    const dy = Math.max(0, e.clientY - p.sy), dx = e.clientX - p.sx;
    p.ext = dy > 60 ? 60 + (dy - 60) * 0.35 : dy;           // rubber-band resistance
    p.ang = Math.max(-22, Math.min(22, -dx * 0.28));
    p.moved = Math.max(p.moved, Math.abs(dx), dy);
  };
  const up = () => {
    const p = ph.current; if (!p.drag) return;
    p.drag = false;
    if (p.ext > 34 || p.moved < 4) fire();
    kick();
  };

  const off = lights.off;
  const cone = pos && createPortal(
    <div className={`lightcone ${off ? "is-off" : ""}`} aria-hidden="true"><i style={{ left: pos.x, top: pos.y - 8 }} /></div>, document.body);
  const lamp = pos && createPortal(
    <div className={`lamp ${off ? "is-off" : ""} ${swinging ? "is-swinging" : ""}`} style={{ left: pos.x - 27 }}>
      <div className="lamp__wire" />
      <svg className="lamp__shade" viewBox="0 0 100 60" aria-hidden="true">
        <defs>
          <linearGradient id="shadeG" x1="0" x2="1"><stop offset="0" stopColor="#23262e" /><stop offset=".42" stopColor="#7b8191" /><stop offset=".58" stopColor="#d2d7e2" /><stop offset="1" stopColor="#1d2026" /></linearGradient>
        </defs>
        <rect x="45" y="2" width="10" height="10" rx="2" fill="#3a3e49" />
        <path d="M8 52 C8 26 30 10 50 10 C70 10 92 26 92 52 Z" fill="url(#shadeG)" />
        <ellipse cx="50" cy="52" rx="42" ry="5" fill="#101216" />
        <ellipse cx="50" cy="52" rx="42" ry="5" fill="none" stroke="#a7aebf" strokeWidth=".8" opacity=".6" />
      </svg>
      <div className="lamp__glow" />
      <div className="lamp__bulb" ref={bulb} />
      <div className="lamp__chain">
        <div className="lamp__rope" ref={rope}>
          <div className="lamp__line" ref={line} style={{ height: BASE }} />
          <button className="lamp__pull" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && fire()} aria-label="Pull the chain to switch the lights" title="Pull to switch the lights" />
        </div>
      </div>
    </div>, document.body);

  return <><span className="lamp-slot" ref={slot} aria-hidden="true" />{cone}{lamp}</>;
}
