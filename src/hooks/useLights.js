import { useEffect, useState } from "react";

/** Lights on/off + a spotlight that follows the cursor when lights are off. */
export default function useLights(onOff) {
  const [off, setOff] = useState(false);
  useEffect(() => {
    let raf;
    const move = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const s = document.documentElement.style;
        s.setProperty("--mx", e.clientX + "px");
        s.setProperty("--my", e.clientY + "px");
      });
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  const toggle = () =>
    setOff((v) => {
      if (!v) onOff?.();
      return !v;
    });
  return { off, toggle };
}
