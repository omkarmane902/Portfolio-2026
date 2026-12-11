import { useEffect, useRef, useState } from "react";

/** For a tall section with a sticky child: 0 → 1 across the whole scroll distance. */
export default function useStickyProgress() {
  const ref = useRef(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf;
    const calc = () => {
      const r = ref.current.getBoundingClientRect();
      const range = r.height - window.innerHeight;
      setP(Math.min(1, Math.max(0, -r.top / range)));
    };
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(calc); };
    calc();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);
  return [ref, p];
}
