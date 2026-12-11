import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, ForumIcon } from "../../lib/icons.jsx";
import Container from "../layout/Container.jsx";
import SectionTitle from "../layout/SectionTitle.jsx";
import { testimonials } from "../../data/portfolio.js";

const MS = 6500;

export default function Testimonials() {
  const [s, setS] = useState(0);
  const [dir, setDir] = useState(1);
  const [hover, setHover] = useState(false);
  const [tick, setTick] = useState(0);
  const n = testimonials.length;
  const go = (to, d) => { setDir(d); setS((to + n) % n); setTick((t) => t + 1); };

  useEffect(() => {
    if (hover) return;
    const id = setTimeout(() => go(s + 1, 1), MS);
    return () => clearTimeout(id);
  }, [s, tick, hover]); // eslint-disable-line

  return (
    <section className="testi" id="testimonials">
      <div className="blob blob--a" /><div className="blob blob--b" />
      <Container>
        <SectionTitle icon={ForumIcon} eyebrow="Kind words" sub="What people say about working with me">Testimonials</SectionTitle>
        <div className="testi__stage" onMouseEnter={() => setHover(true)} onMouseLeave={() => { setHover(false); setTick((t) => t + 1); }}>
          <div className="testi__slide" key={s} data-dir={dir}>
            {testimonials[s].map((t, k) => (
              <figure className="tcard" key={t.name + t.role} style={{ "--k": k }}>
                <Quote className="tcard__q" size={56} />
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  <span className="tcard__av">{t.name[0]}</span>
                  <div><b>{t.name}</b><span>{t.role}</span></div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
        <div className="testi__ctrl">
          <button onClick={() => go(s - 1, -1)} aria-label="Previous"><ChevronLeft /></button>
          <div className="testi__dots">
            {testimonials.map((_, k) => (
              <button key={k} className={k === s ? "on" : ""} onClick={() => go(k, k > s ? 1 : -1)} aria-label={`Slide ${k + 1}`}>
                {k === s && <i key={`${s}-${tick}`} style={{ animationDuration: `${MS}ms`, animationPlayState: hover ? "paused" : "running" }} />}
              </button>
            ))}
          </div>
          <button onClick={() => go(s + 1, 1)} aria-label="Next"><ChevronRight /></button>
        </div>
      </Container>
    </section>
  );
}
