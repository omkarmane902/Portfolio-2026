import { useLayoutEffect, useRef, useState } from "react";

/** Spiral notebook; the word flips like a calendar page and always auto-shrinks to fit inside the page. */
export default function NotebookCard({ word, tick }) {
  const date = new Date().toLocaleDateString("en", { day: "2-digit", month: "short", year: "numeric" });
  const box = useRef(null), txt = useRef(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const fit = () => {
      if (!box.current || !txt.current) return;
      const avail = box.current.clientWidth, need = txt.current.offsetWidth;
      setScale(need > avail ? avail / need : 1);
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [word]);

  return (
    <div className="note">
      <div className="note__rings">{Array.from({ length: 12 }, (_, i) => <i key={i} />)}</div>
      <time className="note__date">{date}</time>
      <div className="note__flip" ref={box}>
        <b key={tick}><span ref={txt} style={{ transform: `scale(${scale})` }}>{word}</span></b>
      </div>
      <div className="note__tear" key={`t${tick}`} />
    </div>
  );
}
