import { useEffect, useMemo, useState } from "react";
import { Github } from "../../lib/icons.jsx";
import Container from "../layout/Container.jsx";
import SectionTitle from "../layout/SectionTitle.jsx";
import Reveal from "../ui/Reveal.jsx";
import CountUp from "../about/CountUp.jsx";
import useInView from "../../hooks/useInView.js";
import { githubUser } from "../../data/portfolio.js";

const blank = Array.from({ length: 53 }, () => Array(7).fill(null));

function toWeeks(days) {
  const weeks = [];
  days.forEach((d) => {
    const dow = new Date(d.date + "T00:00:00").getDay();
    if (!weeks.length || dow === 0) weeks.push(Array(7).fill(null));
    weeks[weeks.length - 1][dow] = d;
  });
  return weeks;
}
function calc(days) {
  let best = 0, run = 0, active = 0, max = 0, cur = 0;
  days.forEach((d) => { if (d.count > 0) { run++; active++; best = Math.max(best, run); max = Math.max(max, d.count); } else run = 0; });
  for (let i = days.length - 1; i >= 0; i--) { if (days[i].count > 0) cur++; else if (i === days.length - 1) continue; else break; }
  return { best, active, max, cur };
}

export default function GitHubSection() {
  const [ref, seen] = useInView();
  const [weeks, setWeeks] = useState(blank);
  const [days, setDays] = useState([]);
  const [total, setTotal] = useState(null);
  const [live, setLive] = useState(true);

  useEffect(() => {
    fetch(`https://github-contributions-api.jogruber.de/v4/${githubUser}?y=last`)
      .then((r) => r.json())
      .then((d) => { setDays(d.contributions); setWeeks(toWeeks(d.contributions)); setTotal(Object.values(d.total)[0]); })
      .catch(() => setLive(false));
  }, []);

  const st = useMemo(() => calc(days), [days]);
  const months = weeks.map((w, x) => {
    const d = w.find(Boolean); if (!d) return "";
    const m = new Date(d.date + "T00:00:00").toLocaleString("en", { month: "short" });
    const pd = x > 0 && weeks[x - 1].find(Boolean);
    return !pd || new Date(pd.date + "T00:00:00").toLocaleString("en", { month: "short" }) !== m ? m : "";
  });

  return (
    <section className="gh" id="github">
      <Container>
        <SectionTitle icon={Github} eyebrow="Open-source activity" sub="Code I push, week after week">GitHub</SectionTitle>
        <Reveal variant="zoom">
          <div className={`gh__card ${seen ? "is-in" : ""}`} ref={ref}>
            <div className="gh__head">
              <h3><Github size={30} /> <CountUp to={total ?? 0} duration={2200} /> contributions in the last year</h3>
              <a className="btn btn--solid" href={`https://github.com/${githubUser}`} target="_blank" rel="noopener noreferrer">@{githubUser}</a>
            </div>
            <div className="gh__stats">
              <div><b><CountUp to={st.active} /></b><span>active days</span></div>
              <div><b><CountUp to={st.best} /></b><span>longest streak</span></div>
              <div><b><CountUp to={st.cur} /></b><span>current streak</span></div>
              <div><b><CountUp to={st.max} /></b><span>best day</span></div>
            </div>
            <div className="gh__scroll">
              <div className="gh__frame">
                <div className="gh__months">{months.map((m, x) => <span key={x}>{m}</span>)}</div>
                <div className="gh__body">
                  <div className="gh__days"><span /><span>Mon</span><span /><span>Wed</span><span /><span>Fri</span><span /></div>
                  <div className="gh__grid">
                    {weeks.map((w, x) => (
                      <div key={x}>{w.map((d, y) => <i key={y} data-l={d?.level ?? 0} title={d ? `${d.count} contributions on ${d.date}` : ""} style={{ "--d": `${x * 16 + y * 6}ms` }} />)}</div>
                    ))}
                    <span className="gh__scan" />
                  </div>
                </div>
              </div>
            </div>
            {!live && <p className="gh__note">Live graph couldn’t load right now — open my GitHub profile to see it.</p>}
            <div className="gh__legend">Less <i data-l="0" /><i data-l="1" /><i data-l="2" /><i data-l="3" /><i data-l="4" /> More</div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
