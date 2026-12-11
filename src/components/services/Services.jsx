import Container from "../layout/Container.jsx";
import SectionTitle from "../layout/SectionTitle.jsx";
import Reveal from "../ui/Reveal.jsx";
import { ArrowUpRight, LayersIcon, DnsIcon, WebIcon, BrushIcon, MonitorIcon, BoltIcon } from "../../lib/icons.jsx";
import { services } from "../../data/portfolio.js";

const icons = { monitor: MonitorIcon, layers: LayersIcon, dns: DnsIcon, web: WebIcon, brush: BrushIcon };

export default function Services() {
  return (
    <section className="services" id="services">
      <Container>
        <SectionTitle sub="What I can build for you" icon={BoltIcon} eyebrow="What I do">Services</SectionTitle>
        <ul className="svc">
          {services.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <Reveal as="li" key={s.title} variant={i % 2 ? "right" : "left"} delay={i * 0.08}>
                <a className="svc__row" href="#contact">
                  <span className="svc__num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="svc__ico"><Icon size={28} /></span>
                  <span className="svc__text"><h3>{s.title}</h3><p>{s.desc}</p></span>
                  <span className="svc__go"><ArrowUpRight size={26} /></span>
                </a>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
