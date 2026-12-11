import { profile } from "../../data/portfolio.js";

export default function TechStrip() {
  const items = [...profile.tech, ...profile.tech];
  return (
    <div className="strip" aria-hidden="true">
      <div className="strip__track">{items.map((t, i) => <span key={i}>{t}</span>)}</div>
    </div>
  );
}
