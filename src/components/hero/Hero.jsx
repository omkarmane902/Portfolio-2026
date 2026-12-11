import { useEffect, useRef } from "react";
import { ArrowRight } from "../../lib/icons.jsx";
import Container from "../layout/Container.jsx";
import Button from "../ui/Button.jsx";
import NotebookCard from "./NotebookCard.jsx";
import Portrait from "./Portrait.jsx";
import TechStrip from "./TechStrip.jsx";
import useRotatingWord from "../../hooks/useRotatingWord.js";
import { socialIcons } from "../../lib/socialIcons.js";
import { profile } from "../../data/portfolio.js";

export default function Hero() {
  const { word, tick } = useRotatingWord(profile.words);
  const sec = useRef(null);
  useEffect(() => {   // scroll parallax: exposes --sy on the hero
    let raf;
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { if (sec.current && window.scrollY < 1400) sec.current.style.setProperty("--sy", window.scrollY); }); };
    window.addEventListener("scroll", on, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); };
  }, []);
  return (
    <section className="hero" id="home" ref={sec}>
      <div className="hero__glow" />

      {/* Row 1 – giant heading across the full width */}
      <Container className="hero__top">
        <p className="hero__role">{profile.role}</p>
        <h1 className="hero__title">
          <span className="line"><span style={{ "--d": ".1s" }}>Hi, I’m {profile.name.split(" ")[0]}.</span></span>
        </h1>
      </Container>

      {/* Row 2 – copy | portrait | stats  (no empty gap) */}
      <Container className="hero__grid">
        <div className="hero__copy">
          <p className="hero__build"><span className="line line--muted"><span style={{ "--d": ".35s" }}>I build</span></span></p>
          <NotebookCard word={word} tick={tick} />
          <p className="hero__lead">{profile.lead}</p>
          <div className="hero__cta">
            <Button variant="solid" href="#contact" icon={<ArrowRight size={18} />}>Start a project</Button>
            <Button href="#projects">See my work</Button>
          </div>
        </div>

        <Portrait />

        <aside className="hero__side">
          {profile.stats.map((s, i) => (
            <div className="hero__stat" key={s.label} style={{ "--i": i }}><strong>{s.value}</strong><span>{s.label}</span></div>
          ))}
          <ul className="hero__social">
            {profile.social.map(({ name, href }) => {
              const Icon = socialIcons[name];
              return <li key={name}><a href={href} target="_blank" rel="noopener noreferrer" aria-label={name}><Icon size={20} /></a></li>;
            })}
          </ul>
        </aside>
      </Container>

      <TechStrip />
    </section>
  );
}
