import useScrollProgress from "../../hooks/useScrollProgress.js";

const A = ["React.js", "Node.js", "Express", "MongoDB", "Tailwind", "JavaScript", "Full Stack"];
const B = ["Build", "Ship", "Scale", "Repeat", "Clean code", "Fast UI", "Smooth UX"];

/** Two text rows that slide in opposite directions as you scroll. */
export default function ScrollMarquee() {
  const [ref, p] = useScrollProgress(1, 0);
  const row = (a, dir) => (
    <div className="mq__row" style={{ transform: `translateX(${dir * (p - 0.5) * 900 - 400}px)` }}>
      {[...a, ...a, ...a].map((t, i) => <span key={i}>{t}</span>)}
    </div>
  );
  return <div className="mq" ref={ref} aria-hidden="true">{row(A, -1)}{row(B, 1)}</div>;
}
