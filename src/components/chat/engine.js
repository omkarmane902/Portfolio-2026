import { profile, about, contact, skills, projects, journey, services, githubUser } from "../../data/portfolio.js";

/** Tiny rule-based assistant: answers only from the data in portfolio.js. */
const first = profile.name.split(" ")[0];
const norm = (s) => ` ${s.toLowerCase().replace(/[^a-z0-9+#.]+/g, " ").replace(/\s+/g, " ")} `;
const hit = (t, w) => t.includes(` ${w} `) || (w.length >= 5 && t.includes(w));
const any = (t, words) => words.filter((w) => hit(t, w)).length;
const bullets = (a) => a.map((x) => `• ${x}`).join("\n");
const cats = ["Frontend", "Backend", "Tools", "DevOps"];
const byCat = (c) => skills.filter((s) => s.cat === c).map((s) => s.name).join(", ");

export const quickChips = ["Skills", "Projects", "Experience", "Education", "Contact", "Resume"];
const chips = ["Skills", "Projects", "Experience", "Contact"];

const aliases = {
  "React.js": ["react"], "Node.js": ["node", "nodejs"], "Express.js": ["express"], MongoDB: ["mongo", "mongodb"], JavaScript: ["javascript"], "Tailwind CSS": ["tailwind"],
  PostgreSQL: ["postgres", "postgresql"], "Next.js": ["next", "nextjs"], "Vue.js": ["vue"], TypeScript: ["typescript"], WordPress: ["wordpress"], SQL: ["sql", "mysql"],
};
const projectKeys = {
  "E-Commerce Platform": ["e commerce", "ecommerce", "shop", "cart"], "Portfolio Website": ["portfolio"], "URL Shortener": ["url", "shortener"],
  "Task Management App": ["task"], "Weather Dashboard": ["weather"], "Blog Platform": ["blog"], "Chat Application": ["chat app", "chat application"],
};
const unknownTech = ["python", "java", "php", "angular", "flutter", "kotlin", "swift", "django", "laravel", "c++", "golang", "rust"];

const links = {
  email: { label: "Email me", href: `mailto:${contact.email}` },
  wa: { label: "WhatsApp", href: contact.whatsapp },
  form: { label: "Open contact form", href: "#contact" },
  resume: { label: "Download resume", href: "/Resume.pdf", download: true },
  projects: { label: "See projects", href: "#projects" },
};

export function answer(input) {
  const t = norm(input);

  if (any(t, ["hi", "hello", "hey", "hii", "namaste", "good morning", "good evening", "good afternoon"]) && t.trim().split(" ").length <= 4)
    return { text: `Hi! 👋 I’m ${first}’s portfolio assistant. Ask me about his skills, projects, experience, education or how to contact him.`, chips: quickChips };
  if (any(t, ["thanks", "thank you", "thx", "great", "awesome"]))
    return { text: "You’re welcome! Anything else you’d like to know about Onkar?", chips };
  if (any(t, ["bye", "goodbye", "see you"])) return { text: `Bye! Feel free to reach ${first} any time at ${contact.email}.`, links: [links.email] };

  for (const [name, keys] of Object.entries(projectKeys)) {
    if (keys.some((k) => hit(t, k))) {
      const p = projects.find((x) => x.name === name);
      return {
        text: `${p.name} (${p.tag})\n${p.desc}${p.tech.length ? `\nTech: ${p.tech.join(", ")}` : ""}`,
        links: [...(p.url ? [{ label: "Open live project", href: p.url }] : [{ label: "Request live demo", href: "#contact" }]), ...(p.code ? [{ label: "View code", href: p.code }] : [])], chips: ["Projects", "Skills", "Contact"],
      };
    }
  }

  const bad = unknownTech.find((w) => hit(t, w));
  if (bad) return { text: `${bad[0].toUpperCase() + bad.slice(1)} isn’t in ${first}’s listed skills. His core stack is React, Node.js, Express and MongoDB (MERN).`, chips: ["Skills", "Projects"] };

  const sk = skills.find((s) => (aliases[s.name] || [s.name.toLowerCase()]).some((a) => hit(t, a)));
  if (sk && !any(t, ["project", "projects", "experience"])) return { text: `${sk.name}: ${sk.desc}\nIt’s part of ${first}’s ${sk.cat.toLowerCase()} toolkit.`, chips: ["Skills", "Projects", "Contact"] };

  const scores = [
    ["skills", any(t, ["skill", "skills", "tech", "stack", "technologies", "tools", "know", "language", "languages", "frontend", "backend", "devops", "mern"])],
    ["projects", any(t, ["project", "projects", "work samples", "built", "build", "portfolio", "apps", "applications"])],
    ["experience", any(t, ["experience", "job", "company", "career", "intern", "internship", "working", "work", "employer", "walstar", "q spiders", "qspiders", "years"])],
    ["education", any(t, ["education", "college", "degree", "study", "studied", "university", "graduate", "b.e", "engineering", "school", "qualification"])],
    ["contact", any(t, ["contact", "email", "mail", "phone", "number", "call", "whatsapp", "reach", "hire", "hiring", "message", "talk", "address", "location", "where", "city", "based", "live"])],
    ["resume", any(t, ["resume", "cv", "curriculum"])],
    ["social", any(t, ["github", "linkedin", "instagram", "twitter", "social", "x", "profile", "profiles"])],
    ["about", any(t, ["who", "yourself", "introduce", "intro", "bio", "about onkar", "about you", "about him", "who is"])],
    ["services", any(t, ["service", "services", "offer", "provide", "what do you do", "what can you do", "help me with", "can you build"])],
    ["avail", any(t, ["available", "availability", "freelance", "open to", "price", "pricing", "cost", "rate", "budget", "quote"])],
  ].sort((a, b) => b[1] - a[1]);
  const top = scores[0][1] > 0 ? scores[0][0] : "none";

  switch (top) {
    case "skills":
      return { text: `${first}’s skills:\n${cats.map((c) => `• ${c}: ${byCat(c)}`).join("\n")}\n\nAsk about any one of them for details.`, chips: ["Projects", "Experience", "Contact"] };
    case "projects":
      return { text: `${first} has built ${projects.length} projects:\n${bullets(projects.map((p) => `${p.name} (${p.tag})`))}\n\nAsk about any of them, e.g. “tell me about the URL shortener”.`, links: [links.projects], chips: ["Skills", "Experience", "Contact"] };
    case "experience": {
      const w = journey.filter((j) => j.type === "Work");
      return { text: `${about.counters[0].to}+ years of experience, ${about.counters[1].to}+ projects delivered.\n\n${w.slice().reverse().map((j) => `${j.title} @ ${j.org} (${j.years}), ${j.place}\n${bullets(j.points.slice(0, 2))}`).join("\n\n")}`, chips: ["Education", "Skills", "Contact"] };
    }
    case "education": {
      const e = journey.find((j) => j.type === "Education");
      return { text: `${e.title}, ${e.field}\n${e.org}, ${e.place} (${e.years})\n${bullets(e.points)}`, links: [{ label: "College website", href: e.url }], chips: ["Experience", "Skills", "Contact"] };
    }
    case "contact":
      return { text: `You can reach ${first} here:\n• Email: ${contact.email}\n• Phone / WhatsApp: ${contact.phone}\n• Location: ${contact.location}`, links: [links.email, links.wa, links.form], chips: ["Resume", "Projects"] };
    case "resume":
      return { text: `Here’s ${first}’s resume. You can also use the Resume button in the header.`, links: [links.resume], chips: ["Contact", "Skills"] };
    case "social":
      return { text: `${first} on the web:\n${bullets(profile.social.map((s) => s.name))}`, links: profile.social.map((s) => ({ label: s.name, href: s.href })), chips: ["Projects", "Contact"] };
    case "services":
      return { text: `${first} can help with:\n${bullets(services.map((x) => `${x.title}: ${x.desc}`))}`, links: [links.form], chips: ["Projects", "Skills", "Contact"] };
    case "avail":
      return { text: `${first} is open to new projects. I don’t have pricing details, so please message him directly with your idea and he’ll reply.`, links: [links.form, links.email], chips: ["Projects", "Contact"] };
    case "about":
      return { text: `${profile.name} is a ${profile.role.toLowerCase()} based in ${profile.location}. ${about.paragraphs[0].replace(/^Hello, I’m Onkar Mane, a/, "He is a")}\n\nCurrently: ${profile.company}.`, chips: ["Skills", "Projects", "Experience", "Contact"] };
    default:
      return { text: "I can only answer questions about Onkar. Try one of these:", chips: quickChips };
  }
}
