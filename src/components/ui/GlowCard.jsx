import { useRef } from "react";

/** Card with a cursor-following glow and optional 3D tilt. */
export default function GlowCard({ as: Tag = "div", tilt = false, className = "", children, ...rest }) {
  const ref = useRef(null);
  const move = (e) => {
    const el = ref.current, b = el.getBoundingClientRect();
    const x = e.clientX - b.left, y = e.clientY - b.top;
    el.style.setProperty("--gx", x + "px"); el.style.setProperty("--gy", y + "px");
    if (tilt) { el.style.setProperty("--tx", (y / b.height - 0.5) * -9 + "deg"); el.style.setProperty("--ty", (x / b.width - 0.5) * 9 + "deg"); }
  };
  const leave = () => { ref.current.style.setProperty("--tx", "0deg"); ref.current.style.setProperty("--ty", "0deg"); };
  return <Tag ref={ref} className={`glow ${tilt ? "glow--tilt" : ""} ${className}`} onPointerMove={move} onPointerLeave={leave} {...rest}>{children}</Tag>;
}
