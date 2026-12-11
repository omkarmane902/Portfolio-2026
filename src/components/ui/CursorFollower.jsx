import { useEffect, useRef, useState } from "react";

/** Soft cursor ring that trails the pointer and grows over links/buttons (desktop mouse only). */
export default function CursorFollower() {
  const [on] = useState(() => window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  const dot = useRef(null), ring = useRef(null);
  useEffect(() => {
    if (!on) return;
    let x = -100, y = -100, rx = -100, ry = -100, raf;
    const move = (e) => {
      x = e.clientX; y = e.clientY;
      dot.current.style.transform = `translate3d(${x}px,${y}px,0)`;
      ring.current.classList.toggle("is-hover", !!e.target.closest?.("a, button, input, textarea, [role='button']"));
    };
    const loop = () => { rx += (x - rx) * 0.16; ry += (y - ry) * 0.16; ring.current.style.transform = `translate3d(${rx}px,${ry}px,0)`; raf = requestAnimationFrame(loop); };
    window.addEventListener("pointermove", move);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", move); };
  }, [on]);
  if (!on) return null;
  return <><div className="cursor-ring" ref={ring} aria-hidden="true" /><div className="cursor-dot" ref={dot} aria-hidden="true" /></>;
}
