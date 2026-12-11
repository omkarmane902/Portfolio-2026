import { useEffect, useRef, useState } from "react";

/** 0 → 1 while the element travels through the viewport (start = bottom*0.8, end = top*0.2). */
export default function useScrollProgress(startAt = 0.8, endAt = 0.2) {
  const ref = useRef(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf;
    const calc = () => {
      const b = ref.current.getBoundingClientRect(), h = window.innerHeight;
      const start = h * startAt, end = h * endAt;
      setP(Math.min(1, Math.max(0, (start - b.top) / (b.height + start - end))));
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(calc); };
    calc();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, [startAt, endAt]);
  return [ref, p];
}
