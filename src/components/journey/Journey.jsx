import { Briefcase, GraduationCap, ArrowUpRight, ExternalLink, TimelineIcon } from "../../lib/icons.jsx";
import Container from "../layout/Container.jsx";
import SectionTitle from "../layout/SectionTitle.jsx";
import GlowCard from "../ui/GlowCard.jsx";
import useInView from "../../hooks/useInView.js";
import useScrollProgress from "../../hooks/useScrollProgress.js";
import { journey } from "../../data/portfolio.js";

function Item({ j, i }) {
  const [ref, seen] = useInView("-12% 0px");
  const Icon = j.type === "Education" ? GraduationCap : Briefcase;
  const ext = { href: j.url, target: "_blank", rel: "noopener noreferrer" };
  return (
    <li ref={ref} className={`jitem ${i % 2 ? "jitem--r" : ""} ${seen ? "is-in" : ""}`}>
      <span className="jitem__dot"><Icon size={20} /></span>
      <GlowCard className="jitem__card">
        <div className="jitem__head">
          <a className="jitem__logo" {...ext} aria-label={`Open ${j.org}`}>{j.org[0]}</a>
          <div>
            <small>{j.type} · {j.years}</small>
            <h3><a {...ext}>{j.title}<ArrowUpRight size={22} /></a></h3>
            {j.field && <p className="jitem__field">{j.field}</p>}
            <a className="jitem__org" {...ext}>{j.org}<ExternalLink size={15} /></a>
            <span className="jitem__place">{j.place}</span>
          </div>
        </div>
        <ul>{j.points.map((t, k) => <li key={t} style={{ "--k": k }}>{t}</li>)}</ul>
        <a className="jitem__visit" {...ext}>Visit website <ArrowUpRight size={18} /></a>
      </GlowCard>
    </li>
  );
}

export default function Journey() {
  const [ref, p] = useScrollProgress(0.75, 0.3);
  return (
    <section className="journey" id="journey">
      <Container>
        <SectionTitle icon={TimelineIcon} eyebrow="Education & career" sub="My journey from education to professional career">My Journey</SectionTitle>
        <ol className="timeline" ref={ref}>
          <div className="timeline__line"><i style={{ transform: `scaleY(${p})` }} /><b style={{ top: `${p * 100}%` }} /></div>
          {journey.map((j, i) => <Item key={j.title} j={j} i={i} />)}
        </ol>
      </Container>
    </section>
  );
}
