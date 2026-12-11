import { Briefcase, GraduationCap, MapPin, Code2, Download, ArrowUpRight, Mail, User } from "../../lib/icons.jsx";
import Container from "../layout/Container.jsx";
import SectionTitle from "../layout/SectionTitle.jsx";
import Button from "../ui/Button.jsx";
import Reveal from "../ui/Reveal.jsx";
import GlowCard from "../ui/GlowCard.jsx";
import RevealText from "./RevealText.jsx";
import CountUp from "./CountUp.jsx";
import ProfileCard from "./ProfileCard.jsx";
import { about } from "../../data/portfolio.js";

const icons = { work: Briefcase, edu: GraduationCap, pin: MapPin, code: Code2 };

export default function About() {
  return (
    <section className="about" id="about">
      <Container>
        <SectionTitle icon={User} eyebrow="Who I am">About me</SectionTitle>
        <div className="about__grid">
          <ProfileCard />
          <div className="about__text">
            {about.paragraphs.map((t) => <RevealText key={t} text={t} />)}
            <Reveal variant="up" className="about__cta">
              <Button variant="solid" href="/Resume.pdf" download="Resume.pdf" icon={<Download size={18} />}>Download Resume</Button>
              <Button href="#contact" icon={<Mail size={18} />}>Contact me</Button>
            </Reveal>
          </div>
        </div>

        <div className="about__counters">
          {about.counters.map((c, i) => (
            <Reveal key={c.label} variant="zoom" delay={i * 0.12}>
              <GlowCard tilt className="stat"><CountUp to={c.to} suffix={c.suffix} /><span>{c.label}</span></GlowCard>
            </Reveal>
          ))}
        </div>

        <ul className="about__facts">
          {about.facts.map((f, i) => {
            const Icon = icons[f.icon];
            return (
              <Reveal as="li" key={f.label} variant={i % 2 ? "right" : "left"} delay={i * 0.1}>
                <GlowCard className="fact">
                  <span className="fact__icon"><Icon size={26} /></span>
                  <div><small>{f.label}</small><p>{f.value}</p></div>
                  <ArrowUpRight className="fact__arrow" size={22} />
                </GlowCard>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
