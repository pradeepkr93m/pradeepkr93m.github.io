import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  animate,
  AnimatePresence,
} from "framer-motion";
import { profile, experience, projects, skills, awards, education, languages, type Role } from "./data/profile";

/* ---------- date helpers: everything auto-increases from today's date ---------- */
const toDate = (ym?: string) => (ym ? new Date(`${ym}-01T00:00:00`) : new Date());
const monthsBetween = (a: Date, b: Date) =>
  (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth()) + 1;
const yearsSince = (ym: string) => monthsBetween(toDate(ym), new Date()) / 12;
const yearsLabel = (ym: string) => (Math.floor(yearsSince(ym) * 10) / 10).toFixed(1);
const fmtMonth = (ym?: string) =>
  ym ? toDate(ym).toLocaleDateString("en-US", { month: "short", year: "numeric" }) : "Present";
const fmtDuration = (start: string, end?: string) => {
  const m = monthsBetween(toDate(start), toDate(end));
  const y = Math.floor(m / 12);
  const r = m % 12;
  return [y && `${y} yr${y > 1 ? "s" : ""}`, r && `${r} mo${r > 1 ? "s" : ""}`].filter(Boolean).join(" ");
};

/* ---------- small building blocks ---------- */
function Counter({ to, decimals = 0, prefix = "", suffix = "" }: { to: number; decimals?: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 2, ease: [0.16, 1, 0.3, 1], onUpdate: setVal });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {prefix}
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
}

function Reveal({ children, delay = 0, y = 32 }: { children: React.ReactNode; delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Section({ id, kicker, title, children }: { id: string; kicker: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="section">
      <Reveal>
        <p className="kicker">{kicker}</p>
        <h2 className="section-title">{title}</h2>
      </Reveal>
      {children}
    </section>
  );
}

function RotatingTitle() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % profile.rotatingTitles.length), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="rotator">
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="gradient-text"
        >
          {profile.rotatingTitles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 20 });
  return (
    <motion.div
      className={`card ${className}`}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- sections ---------- */
const NAV = ["about", "experience", "projects", "skills", "awards", "contact"];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <motion.nav
      className={`nav ${scrolled ? "nav--scrolled" : ""}`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <a href="#top" className="logo">
        PK<span className="dot">.</span>
      </a>
      <div className="nav-links">
        {NAV.map((n) => (
          <a key={n} href={`#${n}`}>
            {n}
          </a>
        ))}
      </div>
    </motion.nav>
  );
}

function Hero() {
  const items = [
    <p key="badge" className="badge">
      <span className="pulse" /> Currently Payment Lead at Datman · {profile.location}
    </p>,
    <h1 key="name">
      Hi, I'm <span className="gradient-text">{profile.name}</span>
    </h1>,
    <h3 key="title" className="hero-sub">
      <RotatingTitle />
    </h3>,
    <p key="copy" className="hero-copy">
      {yearsLabel(profile.careerStart)}+ years building enterprise web and mobile software, the last{" "}
      {yearsLabel(profile.paymentsStart)}+ in payments: gateways, checkout and PSP integrations that move real
      money reliably.
    </p>,
    <div key="cta" className="cta">
      <a className="btn btn-primary" href="#experience">
        View my work
      </a>
      <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
        Get in touch
      </a>
    </div>,
  ];
  return (
    <header id="top" className="hero">
      <div className="orbs" aria-hidden>
        <span className="orb orb-a" />
        <span className="orb orb-b" />
        <span className="orb orb-c" />
      </div>
      <div className="grid-bg" aria-hidden />
      <motion.div
        className="hero-inner"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } } }}
      >
        {items.map((el, i) => (
          <motion.div
            key={i}
            variants={{
              hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
              show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
            }}
          >
            {el}
          </motion.div>
        ))}
      </motion.div>
      <motion.a
        href="#about"
        className="scroll-hint"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
        aria-label="Scroll down"
      >
        ↓
      </motion.a>
    </header>
  );
}

function Stats() {
  const live: { value: number; prefix?: string; decimals: number; suffix: string; label: string }[] = [
    { value: yearsSince(profile.careerStart), decimals: 1, suffix: "+", label: "Years in software" },
    { value: yearsSince(profile.paymentsStart), decimals: 1, suffix: "+", label: "Years in payments" },
    { value: yearsSince(profile.leadershipStart), decimals: 1, suffix: "+", label: "Years leading teams" },
  ];
  const all = [...live, ...profile.staticStats.map((s) => ({ ...s, decimals: 0 }))];
  return (
    <div className="stats">
      {all.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.08}>
          <TiltCard className="stat">
            <div className="stat-value gradient-text">
              <Counter
                to={Math.floor(s.value * 10 ** s.decimals) / 10 ** s.decimals}
                decimals={s.decimals}
                prefix={s.prefix}
                suffix={s.suffix}
              />
            </div>
            <div className="stat-label">{s.label}</div>
          </TiltCard>
        </Reveal>
      ))}
    </div>
  );
}

function About() {
  return (
    <Section id="about" kicker="01 · About" title="Engineer who ships payments">
      <div className="about">
        <Reveal>
          <p className="lead">{profile.about}</p>
          <p className="muted">
            I use <strong>Claude Code</strong> daily. I maintain my team's Claude Code setup (CLAUDE.md, agents, commands and
            skills), write my own skills and hooks, and review AI-generated code both manually and with AI review agents.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="edu card">
            <p className="kicker">Education</p>
            <h4>{education.degree}</h4>
            <p className="muted">
              {education.school} · {education.period}
            </p>
            <p className="kicker edu-next">Languages</p>
            <p className="edu-lang">{languages}</p>
          </div>
        </Reveal>
      </div>
      <Stats />
    </Section>
  );
}

function TimelineItem({ role, index }: { role: Role; index: number }) {
  const [open, setOpen] = useState(index < 2);
  return (
    <motion.li
      className="tl-item"
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className={`tl-dot ${!role.end ? "tl-dot--live" : ""}`} />
      <TiltCard className="tl-card">
        <button className="tl-head" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          <div>
            <h3>{role.title}</h3>
            <p className="company">
              {role.company} · {role.location}
            </p>
          </div>
          <div className="tl-meta">
            <span>
              {fmtMonth(role.start)} – {fmtMonth(role.end)}
            </span>
            <span className="pill">{fmtDuration(role.start, role.end)}</span>
          </div>
        </button>
        {role.summary && <p className="muted tl-summary">{role.summary}</p>}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              style={{ overflow: "hidden" }}
            >
              <ul className="bullets">
                {role.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
        <p className="toggle-hint">{open ? "Show less ↑" : "Show details ↓"}</p>
        {role.tech && (
          <div className="chips">
            {role.tech.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
        )}
      </TiltCard>
    </motion.li>
  );
}

function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <Section
      id="experience"
      kicker="02 · Experience"
      title={`${yearsLabel(profile.careerStart)}+ years across Datman, Honeywell & Infosys`}
    >
      <ol className="timeline" ref={ref}>
        <motion.span className="tl-line" style={{ scaleY }} />
        {experience.map((r, i) => (
          <TimelineItem key={r.title + r.start} role={r} index={i} />
        ))}
      </ol>
    </Section>
  );
}

function Projects() {
  return (
    <Section id="projects" kicker="03 · Projects" title="Side projects, built in public">
      <Reveal>
        <p className="muted projects-intro">
          Personal projects, built from scratch with <strong>Claude Code</strong> using test modes and synthetic data. Every repo
          has tests and CI.
        </p>
      </Reveal>
      <div className="project-grid">
        {projects.map((p, i) => (
          <div key={p.repo} className={p.wide ? "project-cell project-cell--wide" : "project-cell"}>
            <Reveal delay={(i % 3) * 0.08}>
              <a className="project-link" href={`${profile.github}/${p.repo}`} target="_blank" rel="noreferrer">
                <TiltCard className="project-card">
                  <h3>
                    {p.name} <span aria-hidden>↗</span>
                  </h3>
                  <p className="muted">{p.blurb}</p>
                  <p className="project-proof">{p.proof}</p>
                  <div className="chips">
                    {p.tech.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              </a>
            </Reveal>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Skills() {
  const flat = skills.flatMap((s) => s.items);
  return (
    <Section id="skills" kicker="04 · Skills" title="What I work with">
      <div className="marquee" aria-hidden>
        <div className="marquee-track">
          {[...flat, ...flat].map((s, i) => (
            <span key={i} className="marquee-item">
              {s}
            </span>
          ))}
        </div>
      </div>
      <div className="skill-grid">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={(i % 3) * 0.08}>
            <TiltCard className="skill-card">
              <h4>{g.group}</h4>
              <motion.div
                className="chips"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={{ show: { transition: { staggerChildren: 0.04 } } }}
              >
                {g.items.map((s) => (
                  <motion.span
                    key={s}
                    className="chip chip--lg"
                    variants={{ hidden: { opacity: 0, scale: 0.6 }, show: { opacity: 1, scale: 1 } }}
                    whileHover={{ scale: 1.08, y: -2 }}
                  >
                    {s}
                  </motion.span>
                ))}
              </motion.div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Awards() {
  return (
    <Section id="awards" kicker="05 · Recognition" title="Awards">
      <div className="awards">
        {awards.map((a, i) => (
          <Reveal key={a.title} delay={i * 0.07}>
            <TiltCard className="award">
              <span className="trophy" aria-hidden>
                ★
              </span>
              <div>
                <h4>{a.title}</h4>
                <p className="muted">
                  {a.org}
                  {a.year && ` · ${a.year}`}
                </p>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" kicker="06 · Contact" title="Let's build something reliable">
      <Reveal>
        <div className="contact card">
          <p className="lead">
            Open to conversations about payments, fintech and engineering leadership roles. The fastest way to reach me is
            email or LinkedIn.
          </p>
          <div className="cta">
            <a className="btn btn-primary" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

export default function App() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  return (
    <>
      <motion.div className="progress" style={{ scaleX: progress }} />
      <Nav />
      <Hero />
      <main>
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Awards />
        <Contact />
      </main>
      <footer className="footer">
        © {new Date().getFullYear()} {profile.name} · Built with React, TypeScript &amp; Framer Motion
      </footer>
    </>
  );
}
