import { profile } from "../../data/portfolio.js";

export default function Logo({ onClick }) {
  return (
    <a href="#home" className="logo" onClick={onClick} aria-label={`${profile.name} – home`}>
      <span className="logo__mark">OM<em>&lt;/&gt;</em></span>
      <span className="logo__text"><b>{profile.name}</b><small>Full Stack Developer</small></span>
    </a>
  );
}
