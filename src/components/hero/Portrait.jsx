import { useRef, useState } from "react";
import { SiReact, SiNodedotjs, SiMongodb } from "react-icons/si";
import { profile } from "../../data/portfolio.js";

export default function Portrait() {
  const ref = useRef(null);
  const [missing, setMissing] = useState(false);
  const tilt = (e) => {
    const b = ref.current.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
    ref.current.style.setProperty("--ry", `${x * 12}deg`);
    ref.current.style.setProperty("--rx", `${-y * 10}deg`);
  };
  const reset = () => { ref.current.style.setProperty("--ry", "0deg"); ref.current.style.setProperty("--rx", "0deg"); };

  return (
    <div className="portrait" onPointerMove={tilt} onPointerLeave={reset}>
      <div className="portrait__arch" ref={ref}>
        {missing
          ? <span className="portrait__mono">OM</span>
          : <img src="/onkar.webp" alt={profile.name} onError={() => setMissing(true)} />}
      </div>
      <span className="tbadge tb1" style={{ "--c": "#25c8e8" }}><SiReact /></span>
      <span className="tbadge tb2" style={{ "--c": "#2c9a45" }}><SiNodedotjs /></span>
      <span className="tbadge tb3" style={{ "--c": "#12a53a" }}><SiMongodb /></span>
      <div className="chip chip--a"><small>Currently</small>{profile.company}</div>
      <div className="chip chip--b"><small>Based in</small>{profile.location}</div>
    </div>
  );
}
