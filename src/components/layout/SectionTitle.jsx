import useInView from "../../hooks/useInView.js";

/** Eyebrow chip (Material icon + label) → big masked heading → subtitle. */
export default function SectionTitle({ children, sub, dark, icon: Icon, eyebrow }) {
  const [ref, seen] = useInView();
  return (
    <div className="stitle" ref={ref}>
      {eyebrow && <span className={`eyebrow ${dark ? "eyebrow--dark" : ""} ${seen ? "is-in" : ""}`}>{Icon && <Icon size={16} />}{eyebrow}</span>}
      <h2 className={`stitle__h ${seen ? "is-in" : ""} ${dark ? "stitle__h--light" : ""}`}>
        {String(children).split(" ").map((w, i) => <span className="mask" key={i}><span style={{ "--d": `${i * 0.15}s` }}>{w}</span></span>)}
      </h2>
      {sub && <p className={`stitle__sub ${seen ? "is-in" : ""}`}>{sub}</p>}
    </div>
  );
}
