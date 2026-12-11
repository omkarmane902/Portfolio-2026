import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X, Bot } from "../../lib/icons.jsx";
import { answer, quickChips } from "./engine.js";
import { profile } from "../../data/portfolio.js";

const first = profile.name.split(" ")[0];

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [tip, setTip] = useState(false);
  const [typing, setTyping] = useState(false);
  const [text, setText] = useState("");
  const [msgs, setMsgs] = useState([{ from: "bot", text: `Hi! 👋 I’m ${first}’s assistant. Ask me anything about his skills, projects, experience, education or contact details.`, chips: quickChips }]);
  const end = useRef(null);

  useEffect(() => { const t = setTimeout(() => setTip(true), 3500); const h = setTimeout(() => setTip(false), 12000); return () => { clearTimeout(t); clearTimeout(h); }; }, []);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [msgs, typing, open]);

  const send = (q) => {
    const v = (q ?? text).trim();
    if (!v || typing) return;
    setText("");
    setMsgs((m) => [...m, { from: "user", text: v }]);
    setTyping(true);
    setTimeout(() => { setMsgs((m) => [...m, { from: "bot", ...answer(v) }]); setTyping(false); }, 650 + Math.random() * 350);
  };

  return (
    <div className="chat">
      {!open && tip && <button className="chat__tip" onClick={() => { setOpen(true); setTip(false); }}>Ask me about {first} 👋</button>}
      <section className={`chat__panel ${open ? "is-open" : ""}`} aria-label="Chat assistant" aria-hidden={!open}>
        <header className="chat__head">
          <span className="chat__av"><Bot size={22} /><i /></span>
          <div><b>{first}’s Assistant</b><small>Online · answers from the portfolio</small></div>
          <button onClick={() => setOpen(false)} aria-label="Close chat"><X size={20} /></button>
        </header>
        <div className="chat__body">
          {msgs.map((m, i) => (
            <div key={i} className={`msg msg--${m.from}`}>
              <p>{m.text}</p>
              {m.links && <div className="msg__links">{m.links.map((l) => <a key={l.label} href={l.href} {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...(l.download ? { download: "Resume.pdf" } : {})}>{l.label}</a>)}</div>}
              {m.chips && i === msgs.length - 1 && <div className="msg__chips">{m.chips.map((c) => <button key={c} onClick={() => send(c)}>{c}</button>)}</div>}
            </div>
          ))}
          {typing && <div className="msg msg--bot"><p className="typing"><i /><i /><i /></p></div>}
          <div ref={end} />
        </div>
        <form className="chat__form" onSubmit={(e) => { e.preventDefault(); send(); }}>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask about skills, projects, contact…" aria-label="Your question" />
          <button aria-label="Send"><Send size={18} /></button>
        </form>
      </section>
      <button className={`chat__fab ${open ? "is-open" : ""}`} onClick={() => { setOpen((v) => !v); setTip(false); }} aria-label={open ? "Close chat" : "Open chat"}>
        <MessageCircle size={28} className="i-chat" /><X size={28} className="i-x" />
      </button>
    </div>
  );
}
