import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Github, FolderIcon } from "../../lib/icons.jsx";
import Container from "../layout/Container.jsx";
import SectionTitle from "../layout/SectionTitle.jsx";
import GlowCard from "../ui/GlowCard.jsx";
import ProjectShot from "./ProjectShot.jsx";
import { projects } from "../../data/portfolio.js";

const N = projects.length;
const STACK_MIN = 769; // below this width cards simply scroll (no sticky stacking)

/** Full-width card that sticks, then scales/dims as the next card slides over it. */
function StackCard({ p, i }) {
  const ref = useRef(null);
  const [m, setM] = useState({ s: 1, b: 1, py: 0 });
  useEffect(() => {
    let raf;
    const calc = () => {
      if (window.innerWidth < STACK_MIN) { setM({ s: 1, b: 1, py: 0 }); return; }
      const r = ref.current.getBoundingClientRect(), vh = window.innerHeight;
      const top = 110 + i * 22;
      const prog = Math.min(1, Math.max(0, (top - r.top) / r.height));
      const target = 1 - (N - 1 - i) * 0.035;
      setM({ s: 1 - prog * (1 - target), b: 1 - prog * 0.35, py: ((r.top + r.height / 2 - vh / 2) / vh) * -40 });
    };
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(calc); };
    calc();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, [i]);

  const ext = { target: "_blank", rel: "noopener noreferrer" };
  return (
    <div className="stack__item" ref={ref}>
      <GlowCard as="article" className="scardx" style={{ "--h": p.hue, "--top": `${110 + i * 22}px`, transform: `scale(${m.s})`, filter: `brightness(${m.b})` }}>
        <div className="scardx__info">
          <div className="scardx__top">
            <span className="scardx__num">{String(i + 1).padStart(2, "0")}</span>
            <span className="scardx__tag">{p.tag}</span>
            {p.url && <span className="livebadge"><i />Live</span>}
          </div>
          <h3>{p.name}</h3>
          <p>{p.desc}</p>
          {p.tech.length > 0 && <div className="scardx__tech">{p.tech.map((t) => <i key={t}>{t}</i>)}</div>}
          <div className="scardx__foot">
            {p.url
              ? <a className="scardx__btn" href={p.url} {...ext}>Live project <ArrowUpRight size={18} /></a>
              : <a className="scardx__btn" href="#contact">Request live demo <ArrowUpRight size={18} /></a>}
            {p.code && <a className="scardx__btn scardx__btn--ghost" href={p.code} {...ext}><Github size={18} /> Code</a>}
          </div>
        </div>
        <div className="scardx__media" style={{ "--py": `${m.py}px` }}><ProjectShot project={p} /></div>
      </GlowCard>
    </div>
  );
}

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <Container>
        <SectionTitle icon={FolderIcon} eyebrow="Selected work" sub="Scroll — each project stacks over the last">My Projects</SectionTitle>
        <div className="stack">{projects.map((p, i) => <StackCard key={p.name} p={p} i={i} />)}</div>
      </Container>
    </section>
  );
}
