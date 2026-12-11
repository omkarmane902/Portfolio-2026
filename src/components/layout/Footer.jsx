import { ArrowUp, ArrowUpRight, Mail, Phone, MapPin } from "../../lib/icons.jsx";
import Container from "./Container.jsx";
import Logo from "./Logo.jsx";
import Reveal from "../ui/Reveal.jsx";
import { socialIcons } from "../../lib/socialIcons.js";
import { scrollToId } from "../../lib/smoothScroll.js";
import { profile, contact } from "../../data/portfolio.js";

export default function Footer() {
  return (
    <footer className="foot">
      <Container>
        <Reveal variant="up" className="foot__cta">
          <h2>Have an idea?<br /><span>Let’s build it together.</span></h2>
          <a className="foot__mail" href={`mailto:${contact.email}`}>{contact.email}<ArrowUpRight size={26} /></a>
        </Reveal>

        <div className="foot__grid">
          <Reveal variant="up" className="foot__brand">
            <Logo />
            <p>{profile.lead}</p>
            <ul className="foot__social">
              {profile.social.map(({ name, href }) => { const Icon = socialIcons[name]; return <li key={name}><a href={href} target="_blank" rel="noopener noreferrer" aria-label={name}><Icon size={18} /></a></li>; })}
            </ul>
          </Reveal>
          <Reveal variant="up" delay={0.1}>
            <h4>Navigate</h4>
            <ul className="foot__links">{profile.nav.map((n) => <li key={n.id}><a href={`#${n.id}`}>{n.label}</a></li>)}</ul>
          </Reveal>
          <Reveal variant="up" delay={0.2}>
            <h4>Contact</h4>
            <ul className="foot__links foot__contact">
              <li><Mail size={16} /><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li><Phone size={16} /><a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a></li>
              <li><MapPin size={16} /><span>{contact.location}</span></li>
            </ul>
          </Reveal>
        </div>

        <div className="foot__bottom">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p>Designed &amp; built with React</p>
          <button onClick={() => scrollToId("home")} aria-label="Back to top">Back to top <ArrowUp size={18} /></button>
        </div>
      </Container>
    </footer>
  );
}
