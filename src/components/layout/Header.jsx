import { useEffect, useState } from "react";
import { Download, Menu, Moon, Sun, X, User, BoltIcon, KeyboardIcon, FolderIcon, TimelineIcon, ForumIcon, Github, ContactIcon } from "../../lib/icons.jsx";

const navIcons = { about: User, services: BoltIcon, skills: KeyboardIcon, projects: FolderIcon, journey: TimelineIcon, testimonials: ForumIcon, github: Github, contact: ContactIcon };
import Lamp from "./Lamp.jsx";
import Logo from "./Logo.jsx";
import useActiveSection from "../../hooks/useActiveSection.js";
import { profile } from "../../data/portfolio.js";

export default function Header({ theme, onToggleTheme, lights }) {
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const active = useActiveSection(profile.nav.map((n) => n.id));

  useEffect(() => {
    const on = () => setStuck(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`hdr ${stuck ? "is-stuck" : ""}`}>
      <div className="hdr__bar">
        <Logo onClick={() => setOpen(false)} />
        <nav className={`hdr__nav ${open ? "is-open" : ""}`} aria-label="Main">
          {profile.nav.map((n) => { const Icon = navIcons[n.id]; return (
            <a key={n.id} href={`#${n.id}`} className={`hdr__link ${active === n.id ? "is-active" : ""}`} onClick={() => setOpen(false)}><Icon size={20} />{n.label}</a>
          ); })}
        </nav>
        <Lamp lights={lights} />
        <div className="hdr__actions">
          <button className="hdr__icon" onClick={onToggleTheme} aria-label="Change theme">{theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</button>
          <a className="hdr__cta" href="/Resume.pdf" download="Resume.pdf"><Download size={16} /> Resume</a>
          <button className="hdr__icon hdr__burger" onClick={() => setOpen((v) => !v)} aria-label="Menu">{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
    </header>
  );
}
