import { useEffect } from "react";
import ScrollProgress from "./components/layout/ScrollProgress.jsx";
import Header from "./components/layout/Header.jsx";
import Hero from "./components/hero/Hero.jsx";
import About from "./components/about/About.jsx";
import ScrollMarquee from "./components/ui/ScrollMarquee.jsx";
import Skills from "./components/skills/Skills.jsx";
import Projects from "./components/projects/Projects.jsx";
import Journey from "./components/journey/Journey.jsx";
import Testimonials from "./components/testimonials/Testimonials.jsx";
import GitHubSection from "./components/github/GitHubSection.jsx";
import Contact from "./components/contact/Contact.jsx";
import Services from "./components/services/Services.jsx";
import Preloader from "./components/layout/Preloader.jsx";
import CursorFollower from "./components/ui/CursorFollower.jsx";
import Footer from "./components/layout/Footer.jsx";
import ChatBot from "./components/chat/ChatBot.jsx";
import useTheme from "./hooks/useTheme.js";
import useLights from "./hooks/useLights.js";
import { initSmoothScroll } from "./lib/smoothScroll.js";

export default function App() {
  const { theme, setTheme, toggle } = useTheme();
  const lights = useLights(() => setTheme("dark"));

  useEffect(() => initSmoothScroll(), []);
  useEffect(() => {   // magnetic buttons (mouse only), using the independent `translate` property
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let el = null;
    const reset = () => { if (el) { el.style.translate = ""; el = null; } };
    const move = (e) => {
      const t = e.target.closest?.(".btn, .hdr__cta, .foot__mail, .foot__bottom button");
      if (!t) return reset();
      if (el && el !== t) reset();
      el = t;
      const b = t.getBoundingClientRect();
      t.style.translate = `${(e.clientX - b.left - b.width / 2) * 0.22}px ${(e.clientY - b.top - b.height / 2) * 0.3}px`;
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  useEffect(() => { document.body.classList.toggle("lights-off", lights.off); }, [lights.off]);

  return (
    <>
      <Preloader />
      <CursorFollower />
      <ScrollProgress />
      <Header theme={theme} onToggleTheme={toggle} lights={lights} />
      <div className="spotlight" />
      <main>
        <Hero />
        <About />
        <ScrollMarquee />
        <Services />
        <Skills />
        <Projects />
        <Journey />
        <Testimonials />
        <GitHubSection />
        <Contact />
      </main>
      <Footer />
      <ChatBot />
    </>
  );
}
