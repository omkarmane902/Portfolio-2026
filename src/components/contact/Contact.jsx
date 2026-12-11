import { useState } from "react";
import { Mail, Phone, MapPin, Send, Check, ContactIcon } from "../../lib/icons.jsx";
import { FaWhatsapp } from "react-icons/fa6";
import Container from "../layout/Container.jsx";
import SectionTitle from "../layout/SectionTitle.jsx";
import Reveal from "../ui/Reveal.jsx";
import { socialIcons } from "../../lib/socialIcons.js";
import { contact, profile } from "../../data/portfolio.js";

const TYPES = ["Website", "Web app", "E-commerce", "Other"];

/** Messages are delivered to contact.email through FormSubmit (no backend needed). */
export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [type, setType] = useState("Website");

  const submit = async (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const data = Object.fromEntries(new FormData(f));
    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${contact.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, project_type: type, _subject: `Portfolio message from ${data.name} (${type})`, _captcha: "false", _template: "table" }),
      });
      const out = await res.json();
      if (!res.ok || out.success === "false") throw new Error();
      setStatus("sent"); f.reset();
      setTimeout(() => setStatus("idle"), 6000);
    } catch { setStatus("error"); }
  };

  const rows = [
    [Mail, "Email", contact.email, `mailto:${contact.email}`],
    [Phone, "Phone", contact.phone, `tel:${contact.phone.replace(/\s/g, "")}`],
    [FaWhatsapp, "WhatsApp", "Chat with me", contact.whatsapp],
    [MapPin, "Location", contact.location, null],
  ];

  return (
    <section className="contact" id="contact">
      <Container>
        <SectionTitle icon={ContactIcon} eyebrow="Get in touch" sub="Have a project in mind? Send me a message.">Contact</SectionTitle>
        <Reveal variant="zoom">
          <div className="cbox">
            <aside className="cbox__left">
              <span className="cbox__blob cbox__blob--a" /><span className="cbox__blob cbox__blob--b" /><span className="cbox__blob cbox__blob--c" />
              <svg className="cbox__badge" viewBox="0 0 200 200" aria-hidden="true">
                <defs><path id="circ" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" /></defs>
                <text><textPath href="#circ" textLength="496" lengthAdjust="spacing">AVAILABLE FOR WORK • LET’S TALK • </textPath></text>
              </svg>
              <div className="cbox__intro">
                <span className="cbox__live"><i />Available for new projects</span>
                <h3>Let’s talk about your project</h3>
                <p>Tell me what you’re building and I’ll get back to you by email.</p>
              </div>
              <ul className="cbox__rows">
                {rows.map(([Icon, l, v, h], i) => (
                  <li key={l} style={{ "--i": i }}>
                    <span><Icon size={20} /></span>
                    <div><small>{l}</small>{h ? <a href={h} {...(h.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{v}</a> : <p>{v}</p>}</div>
                  </li>
                ))}
              </ul>
              <ul className="cbox__social">
                {profile.social.map(({ name, href }) => { const Icon = socialIcons[name]; return <li key={name}><a href={href} target="_blank" rel="noopener noreferrer" aria-label={name}><Icon size={18} /></a></li>; })}
              </ul>
            </aside>

            <form className={`form ${status === "sending" ? "is-sending" : ""}`} onSubmit={submit}>
              <input type="text" name="_honey" tabIndex="-1" autoComplete="off" style={{ display: "none" }} />
              <div className="form__types" role="radiogroup" aria-label="Project type">
                <small>I need a…</small>
                {TYPES.map((t) => <button type="button" key={t} role="radio" aria-checked={type === t} className={type === t ? "on" : ""} onClick={() => setType(t)}>{t}</button>)}
              </div>
              <div className="form__two">
                <div className="field"><input id="f-name" name="name" required placeholder=" " /><label htmlFor="f-name">Your name</label><i /></div>
                <div className="field"><input id="f-mail" name="email" type="email" required placeholder=" " /><label htmlFor="f-mail">Your email</label><i /></div>
              </div>
              <div className="field"><textarea id="f-msg" name="message" rows="6" required placeholder=" " /><label htmlFor="f-msg">Tell me about your project</label><i /></div>
              <button className="btn btn--solid form__btn" disabled={status === "sending"}>
                <span>{status === "sending" ? "Sending…" : "Send message"}</span><Send size={18} />
              </button>
              <p className={`form__msg form__msg--${status}`} role="status">
                {status === "sent" && <><Check size={18} /> Thanks! Your message was sent — I’ll reply soon.</>}
                {status === "error" && `Couldn’t send. Please email me at ${contact.email}.`}
              </p>
            </form>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
