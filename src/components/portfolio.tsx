"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Check, Command,
  Github, Globe2, Mail, Menu, Moon, Send, Sparkles, Sun, X, Terminal,
  Code2, Smartphone, BrainCircuit, Layers3, Clock3, Copy, ExternalLink
} from "lucide-react";
import { projects, skillGroups, socials } from "@/lib/data";

const filters = ["All", "Full-stack", "AI / ML", "Android", "Creative coding"];

function localTime() {
  return new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());
}

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [activeProject, setActiveProject] = useState<(typeof projects)[number] | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [light, setLight] = useState(false);
  const [time, setTime] = useState("--:--");
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [formState, setFormState] = useState<"idle" | "error" | "ready">("idle");

  const visibleProjects = useMemo(
    () => projects.filter((project) => filter === "All" || project.category === filter),
    [filter]
  );

  useEffect(() => {
    setTime(localTime());
    const timer = window.setInterval(() => setTime(localTime()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((value) => !value);
      }
      if (event.key === "Escape") {
        setCommandOpen(false);
        setActiveProject(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("light-theme", light);
    return () => document.body.classList.remove("light-theme");
  }, [light]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
    setCommandOpen(false);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("hello@gyanam.dev");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = "mailto:hello@gyanam.dev";
    }
  };

  const submitContact = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || !form.message.trim()) {
      setFormState("error");
      return;
    }
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:hello@gyanam.dev?subject=${subject}&body=${body}`;
    setFormState("ready");
  };

  const nav = [
    ["About", "about"], ["Work", "work"], ["Stack", "stack"], ["Contact", "contact"]
  ];

  return (
    <main className={light ? "site light" : "site"}>
      <div className="grain" aria-hidden="true" />
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Gyanam home">
          <span className="brand-mark">G.</span><span className="brand-name">GYANAM<span className="brand-dot">.</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map(([label, id]) => <button key={id} onClick={() => scrollTo(id)}>{label}</button>)}
        </nav>
        <div className="top-actions">
          <button className="icon-button command-hint" onClick={() => setCommandOpen(true)} aria-label="Open command menu"><Command size={15} /><span> K</span></button>
          <button className="icon-button" onClick={() => setLight(!light)} aria-label="Toggle theme">{light ? <Moon size={16} /> : <Sun size={16} />}</button>
          <a className="availability" href="#contact"><span className="pulse-dot" /> Open to opportunities</a>
          <button className="icon-button mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && <motion.div className="mobile-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
          {nav.map(([label, id]) => <button key={id} onClick={() => scrollTo(id)}>{label}<ArrowUpRight size={16} /></button>)}
          <button onClick={() => setCommandOpen(true)}>Command menu <Command size={16} /></button>
        </motion.div>}
      </AnimatePresence>

      <section className="hero section-shell" id="home">
        <div className="hero-topline"><span><span className="tiny-square" /> INDEPENDENT DEVELOPER / INDIA</span><span className="mono"><Clock3 size={13} /> {time} IST</span></div>
        <div className="hero-grid">
          <div className="hero-copy">
            <motion.p className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 }}>DIGITAL CRAFT · CODE · CURIOSITY</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, ease: [.2, .7, .2, 1] }}>
              Building<br /><span className="outlined">things that</span><br /><span className="lime-text">move us.</span>
            </motion.h1>
            <motion.div className="hero-bottom" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .45 }}>
              <p>I&apos;m <strong>Gyanam</strong> — a full-stack developer exploring the space between thoughtful interfaces, useful software, mobile experiences, and AI.</p>
              <div className="hero-actions"><button className="button button-primary" onClick={() => scrollTo("work")}>Explore my work <ArrowUpRight size={16} /></button><button className="text-link" onClick={() => scrollTo("contact")}>Let&apos;s talk <ArrowDownRight size={16} /></button></div>
            </motion.div>
          </div>
          <motion.div className="hero-art" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .9, delay: .2 }}>
            <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-core"><span>G</span><i /></div>
            <div className="art-label label-top"><span className="label-line" /> ALWAYS BUILDING</div>
            <div className="art-label label-bottom">WEB <b>×</b> MOBILE <b>×</b> AI</div>
            <div className="art-coordinate mono">26°N / 92°E<br />ASSAM, IN</div>
            <div className="art-cross cross-a">+</div><div className="art-cross cross-b">+</div>
          </motion.div>
        </div>
        <div className="hero-footer"><span>SCROLL TO EXPLORE <ArrowDown size={13} /></span><span className="mono">PORTFOLIO — 2026</span></div>
      </section>

      <section className="ticker" aria-label="Areas of interest"><div className="ticker-track">{Array.from({ length: 2 }).flatMap((_, i) => ["FULL-STACK DEVELOPMENT", "ANDROID ENGINEERING", "AI / ML EXPLORATION", "CREATIVE CODING", "PRODUCT THINKING"].map((item, j) => <span key={`${i}-${j}`}>{item}<i>✳</i></span>))}</div></section>

      <section className="about section-shell section-pad" id="about">
        <div className="section-kicker"><span>01 / ABOUT</span><span>THE PERSON BEHIND THE PIXELS</span></div>
        <div className="about-grid">
          <h2>Curiosity<br />is my <em>compass.</em></h2>
          <div className="about-copy"><p className="lead">I like understanding how things work — then building something useful with what I learn.</p><p>I work across the web and Android, with a growing interest in AI/ML and security. My approach is hands-on: explore an idea, build a working version, learn from the rough edges, and make it better.</p><p>This portfolio is a snapshot of that process — the products, experiments, and technologies I&apos;m spending time with.</p><div className="about-meta"><div><span>FOCUS</span><strong>Web · Android · AI</strong></div><div><span>BASED IN</span><strong>Assam, India</strong></div><div><span>MINDSET</span><strong>Learn by building</strong></div></div></div>
        </div>
      </section>

      <section className="work section-shell section-pad" id="work">
        <div className="section-kicker"><span>02 / SELECTED WORK</span><span>IDEAS MADE TANGIBLE</span></div>
        <div className="work-heading"><h2>Selected<br /><em>projects.</em></h2><p>A mix of products, prototypes, and creative experiments. Each one is a step forward.</p></div>
        <div className="filter-row" role="group" aria-label="Filter projects">{filters.map((item) => <button key={item} className={filter === item ? "filter active" : "filter"} onClick={() => setFilter(item)}>{item}<span>{item === "All" ? projects.length : projects.filter(p => p.category === item).length}</span></button>)}</div>
        <div className="project-grid">
          {visibleProjects.map((project) => <motion.button layout key={project.number} className={`project-card visual-${project.visual}`} onClick={() => setActiveProject(project)} whileHover={{ y: -5 }} transition={{ duration: .2 }}>
            <div className="project-visual"><ProjectVisual kind={project.visual} /><span className="project-index">{project.number} / 0{projects.length}</span><span className="project-open"><ArrowUpRight size={19} /></span></div>
            <div className="project-info"><div><span className="project-type">{project.type}</span><h3>{project.name}</h3></div><span className="project-arrow"><ArrowUpRight size={18} /></span></div>
            <p>{project.description}</p><div className="tag-row">{project.stack.slice(0, 4).map(tag => <span key={tag}>{tag}</span>)}</div>
          </motion.button>)}
        </div>
      </section>

      <section className="stack section-shell section-pad" id="stack">
        <div className="section-kicker"><span>03 / TOOLKIT</span><span>TOOLS ARE ONLY THE START</span></div>
        <div className="stack-heading"><h2>My technical<br /><em>playground.</em></h2><p>Technologies I use, learn, and experiment with. The list evolves as I do.</p></div>
        <div className="stack-grid">
          {skillGroups.map((group, index) => <motion.div className="stack-card" key={group.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: index * .08 }}><span className="stack-number">0{index + 1}</span><h3>{group.title}</h3><div className="stack-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></motion.div>)}
        </div>
        <div className="learning-note"><Sparkles size={17} /><span><strong>Currently curious about</strong> — local LLMs, AI security, and building better mobile-first experiences.</span></div>
      </section>

      <section className="principles section-shell section-pad">
        <div className="section-kicker"><span>04 / HOW I THINK</span><span>PROCESS OVER PRETENCE</span></div>
        <div className="principle-grid"><h2>Good work<br />starts with<br /><em>good questions.</em></h2><div className="principle-list"><div><span>01</span><p><strong>Stay curious.</strong> Learn the why, not just the syntax.</p></div><div><span>02</span><p><strong>Make it useful.</strong> Build for real needs and real people.</p></div><div><span>03</span><p><strong>Keep refining.</strong> Ship, reflect, improve, repeat.</p></div></div></div>
      </section>

      <section className="contact section-shell section-pad" id="contact">
        <div className="section-kicker"><span>05 / GET IN TOUCH</span><span>GOOD THINGS START WITH A HELLO</span></div>
        <div className="contact-grid"><div><p className="eyebrow">HAVE AN IDEA IN MIND?</p><h2>Let&apos;s make<br /><em>it happen.</em></h2><p className="contact-intro">Have a project, an opportunity, or just want to exchange ideas? My inbox is open.</p><button className="email-copy" onClick={copyEmail}><Mail size={17} /><span>contact@gyanam.dev</span>{copied ? <Check size={16} /> : <Copy size={15} />}</button><div className="social-links"><a href={socials.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={13} /></a><a href="https://www.instagram.com/_imnine9_/" target="_blank" rel="noreferrer"><Globe2 size={16} /> Instagram <ArrowUpRight size={13} /></a></div></div>
          <form className="contact-form" onSubmit={submitContact}><label>Your name<input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="What should I call you?" required /></label><label>Email address<input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" required /></label><label>Your message<textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell me a little about it..." rows={4} required /></label><button className="button button-primary submit-button" type="submit">Prepare message <Send size={15} /></button>{formState === "error" && <p className="form-feedback error">Please complete all fields with a valid email address.</p>}{formState === "ready" && <p className="form-feedback">Your email app should open with the message ready to send.</p>}<p className="form-note">This form opens your email app — no message is stored on this website.</p></form>
        </div>
      </section>

      <footer className="footer section-shell"><a className="brand" href="#home"><span className="brand-mark">G.</span><span className="brand-name">GYANAM<span className="brand-dot">.</span></span></a><span>DESIGNED WITH INTENTION. BUILT WITH CURIOSITY.</span><button onClick={() => scrollTo("home")}>BACK TO TOP <ArrowUpRight size={13} /></button><span className="mono">© {new Date().getFullYear()} GYANAM</span></footer>

      <AnimatePresence>
        {activeProject && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => { if (e.target === e.currentTarget) setActiveProject(null); }}>
          <motion.div className="project-modal" role="dialog" aria-modal="true" aria-label={`${activeProject.name} project details`} initial={{ opacity: 0, y: 24, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18 }}><button className="modal-close" onClick={() => setActiveProject(null)} aria-label="Close project"><X /></button><div className={`modal-visual visual-${activeProject.visual}`}><ProjectVisual kind={activeProject.visual} /></div><span className="project-type">{activeProject.type} · {activeProject.status}</span><h2>{activeProject.name}</h2><p>{activeProject.details}</p><div className="tag-row">{activeProject.stack.map(tag => <span key={tag}>{tag}</span>)}</div><div className="modal-links">{activeProject.links.live && <a href={activeProject.links.live} target="_blank" rel="noreferrer">Live project <ExternalLink size={14} /></a>}{activeProject.links.github && <a href={activeProject.links.github} target="_blank" rel="noreferrer">Source / GitHub <Github size={14} /></a>}</div><p className="modal-caveat">Project descriptions reflect the current portfolio record. Add verified outcomes, screenshots, and links as each project is published.</p></motion.div>
        </motion.div>}
        {commandOpen && <motion.div className="command-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={e => { if (e.target === e.currentTarget) setCommandOpen(false); }}><motion.div className="command-panel" initial={{ y: -12, opacity: 0 }} animate={{ y: 0, opacity: 1 }}><div className="command-title"><Terminal size={16} /> QUICK NAVIGATION <button onClick={() => setCommandOpen(false)}><X size={16} /></button></div>{[["Home", "home"], ["About", "about"], ["Projects", "work"], ["Toolkit", "stack"], ["Contact", "contact"]].map(([label, id]) => <button className="command-item" key={id} onClick={() => scrollTo(id)}><span>{label}</span><ArrowUpRight size={15} /></button>)}<div className="command-hint-bottom">ESC TO CLOSE <span>↵ SELECT</span></div></motion.div></motion.div>}
      </AnimatePresence>
    </main>
  );
}

function ProjectVisual({ kind }: { kind: string }) {
  if (kind === "cart") return <div className="mock-dashboard"><div className="mock-top"><b>dailycart.</b><span>● ● ●</span></div><div className="mock-body"><div className="mock-side" /><div className="mock-content"><i /><i /><div className="mock-products"><b /><b /><b /></div></div></div><span className="mock-caption">GROCERY / DELIVERY</span></div>;
  if (kind === "civic") return <div className="civic-art"><div className="civic-orbit" /><div className="civic-center"><BrainCircuit size={44} /></div><span>INFORMATION, MADE CLEAR.</span><b>AI × PEOPLE</b></div>;
  if (kind === "study") return <div className="study-art"><div className="study-window"><span>✳ STUDY SPACE</span><div /><div /><div /><b>Understand more.</b></div><span className="study-star">✳</span></div>;
  if (kind === "particles") return <div className="particle-art">{Array.from({ length: 64 }, (_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, top: `${(i * 61) % 100}%`, opacity: .25 + ((i * 13) % 70) / 100 }} />)}<span>PIXELS IN MOTION</span></div>;
  return <div className="android-art"><Smartphone size={70} /><span>ANDROID / KOTLIN</span><div /></div>;
}
