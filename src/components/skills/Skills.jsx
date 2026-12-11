import { useEffect, useState } from "react";
import { KeyboardIcon } from "../../lib/icons.jsx";
import Container from "../layout/Container.jsx";
import SectionTitle from "../layout/SectionTitle.jsx";
import GlowCard from "../ui/GlowCard.jsx";
import useInView from "../../hooks/useInView.js";
import icons from "./skillIcons.js";
import { skills } from "../../data/portfolio.js";

const CATS = ["All", "Frontend", "Backend", "Tools", "DevOps"];

/** Glossy 3D keycaps. Animations: (1) keys drop in, lift, glow, ripple  (2) info card tilts + spinning border  (3) aurora, rings, stars */
export default function Skills() {
  const [active, setActive] = useState(12);
  const [pressed, setPressed] = useState(null);
  const [cat, setCat] = useState("All");
  const [boardRef, seen] = useInView("-5% 0px");

  const press = (i) => { setActive(i); setPressed({ i, t: Date.now() }); setTimeout(() => setPressed(null), 520); };
  useEffect(() => {
    const on = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || /input|textarea/i.test(e.target.tagName)) return;
      const i = skills.findIndex((s) => s.key === e.key.toLowerCase());
      if (i >= 0) press(i);
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);

  const s = skills[active];
  const related = skills.filter((k) => k.cat === s.cat);

  return (
    <section className="skills" id="skills">
      <div className="aurora aurora--a" /><div className="aurora aurora--b" /><div className="stars" />
      <Container>
        <SectionTitle dark icon={KeyboardIcon} eyebrow="My toolkit" sub="(hint: press a key on your keyboard)">Skills</SectionTitle>
        <div className="skills__cats">
          {CATS.map((c) => <button key={c} className={c === cat ? "on" : ""} onClick={() => setCat(c)}>{c}</button>)}
        </div>
        <div className="skills__grid">
          <GlowCard tilt className="scard" style={{ "--c": s.color }}>
            <span className="scard__ring" />
            <div className="scard__in" key={s.name}>
              <small className="scard__cat">{s.cat}</small>
              <h3>{s.name}</h3>
              <p>{s.desc}</p>
              <div className="scard__rel">{related.map((k) => (
                <button key={k.name} className={k.name === s.name ? "on" : ""} style={{ "--c": k.color }} onClick={() => press(skills.indexOf(k))}>{k.name}</button>
              ))}</div>
              <small className="scard__key">Key <kbd>{s.key.toUpperCase()}</kbd></small>
            </div>
          </GlowCard>

          <div className="board-wrap" ref={boardRef}>
            <div className="rings"><i /><i /><i /></div>
            <div className={`board ${seen ? "is-in" : ""}`}>
              {skills.map((k, i) => {
                const Icon = icons[k.icon];
                const dim = cat !== "All" && k.cat !== cat;
                return (
                  <button key={k.name} className={`key ${active === i ? "is-active" : ""} ${pressed?.i === i ? "is-down" : ""} ${dim ? "is-dim" : ""}`}
                    style={{ "--c": k.color, "--i": i }} onClick={() => press(i)} onMouseEnter={() => setActive(i)} aria-label={k.name}>
                    <Icon aria-hidden="true" /><em>{k.key}</em>
                    {pressed?.i === i && <b className="ripple" key={pressed.t} />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
