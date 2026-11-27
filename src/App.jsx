import { useEffect, useRef, useState } from "react";
import { profile, stats, about, skills, projects, education } from "./data.js";

/* Fade-in on scroll */
function Reveal({ children, className = "", as: Tag = "div" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`reveal ${shown ? "in" : ""} ${className}`}>{children}</Tag>;
}

/* Card with a light that follows the cursor */
function Spot({ children, className = "", as: Tag = "div" }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return <Tag className={`spot ${className}`} onMouseMove={onMove}>{children}</Tag>;
}

function Progress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const f = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setP(h > 0 ? window.scrollY / h : 0);
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return <div className="progress" style={{ transform: `scaleX(${p})` }} />;
}

function Nav() {
  return (
    <header className="nav">
      <a href="#top" className="nav__logo">{profile.initials}</a>
      <nav aria-label="Main">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
      </nav>
      <a href="#contact" className="nav__cta">Contact</a>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero container" id="top">
      <div className="hero__copy">
        <p className="badge"><span className="dot" /> Open to internships and entry-level roles</p>
        <h1>{profile.name}</h1>
        <p className="hero__role">{profile.role}</p>
        <p className="hero__headline">{profile.headline}</p>
        <p className="hero__summary">{profile.summary}</p>
        <div className="hero__actions">
          <a className="btn btn--gold" href={profile.resume} target="_blank" rel="noreferrer">View resume</a>
          <a className="btn btn--ghost" href="#projects">Explore projects</a>
        </div>
        <div className="social">
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.leetcode} target="_blank" rel="noreferrer">LeetCode</a>
        </div>
      </div>

      <aside className="card-id" aria-label="Profile card">
        <div className="card-id__ring">
          <div className="card-id__photo">
            {profile.photo ? <img src={profile.photo} alt={profile.name} /> : <span>{profile.initials}</span>}
          </div>
        </div>
        <h2>{profile.name}</h2>
        <p>{profile.role}</p>
        <ul>
          <li><span>Education</span>B.Tech CSE, 3rd year</li>
          <li><span>College</span>ACET Aligarh</li>
          <li><span>Location</span>{profile.location}</li>
          <li><span>Focus</span>Java, Spring Boot, React</li>
        </ul>
      </aside>
    </section>
  );
}

function Stats() {
  return (
    <Reveal className="container stats">
      {stats.map((s) => (
        <div key={s.label}>
          <strong>{s.value}</strong>
          <span>{s.label}</span>
        </div>
      ))}
    </Reveal>
  );
}

function Heading({ title, sub }) {
  return (
    <div className="heading">
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </div>
  );
}

function About() {
  return (
    <section className="section container" id="about">
      <Reveal>
        <Heading title="About me" />
        <div className="about">
          {about.map((p) => <p key={p}>{p}</p>)}
        </div>
      </Reveal>
    </section>
  );
}

function Skills() {
  return (
    <section className="section container" id="skills">
      <Reveal>
        <Heading title="Technical skills" sub="The tools I use to design, build and ship software." />
        <div className="skills">
          {skills.map((g) => (
            <Spot className="panel" key={g.group}>
              <h3>{g.group}</h3>
              <ul className="chips">{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </Spot>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function Projects() {
  return (
    <section className="section container" id="projects">
      <Reveal>
        <Heading title="Selected projects" sub="Full-stack applications I designed, built and deployed." />
      </Reveal>
      <div className="projects">
        {projects.map((p) => (
          <Reveal key={p.title}>
            <Spot as="article" className="project">
              <div className="project__main">
                <p className="project__type">{p.type}</p>
                <h3>{p.title}</h3>
                <p className="project__desc">{p.desc}</p>
                <ul className="project__points">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
              <div className="project__side">
                <p className="label">Built with</p>
                <ul className="chips">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                <div className="project__links">
                  <a className="btn btn--gold" href={p.live} target="_blank" rel="noreferrer">Live demo</a>
                  <a className="btn btn--ghost" href={p.code} target="_blank" rel="noreferrer">Source code</a>
                </div>
              </div>
            </Spot>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section container" id="education">
      <Reveal>
        <Heading title="Education" />
        <Spot className="panel edu">
          <h3>{education.degree}</h3>
          <p>{education.school}</p>
          <p className="muted">{education.detail}</p>
        </Spot>
      </Reveal>
    </section>
  );
}

function Contact() {
  return (
    <section className="section container" id="contact">
      <Reveal>
        <div className="contact">
          <h2>Looking for a software engineering opportunity?</h2>
          <p>
            I am looking for an entry-level role where I can apply my Java and backend
            skills to real business problems. Let us talk.
          </p>
          <a className="btn btn--gold btn--lg" href={`mailto:${profile.email}`}>{profile.email}</a>
          <div className="social social--center">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={profile.leetcode} target="_blank" rel="noreferrer">LeetCode</a>
            <a href={profile.resume} target="_blank" rel="noreferrer">Resume</a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Progress />
      <Nav />
      <main>
        <Hero />
        <Stats />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <footer className="footer">© {new Date().getFullYear()} {profile.name}. Designed and built with React.</footer>
    </>
  );
}
