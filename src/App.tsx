import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { PROJECTS } from "./lib/project-data";
import "./styles/story.css";
import ProjectDiagram from "./components/ProjectDiagram";
import BlueprintHome from "./components/BlueprintHome";
import "./styles/blueprint.css";

const BlogListing = lazy(() => import("./pages/BlogListing"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const Projects = lazy(() => import("./pages/Projects"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Now = lazy(() => import("./pages/Now"));
const LegalPage = lazy(() => import("./pages/LegalPage"));
const Contact = lazy(() => import("./components/Contact"));

const featured = ["jee-study-hub", "sox", "aerodeck", "shield-elasticity"].flatMap(
  (slug) => PROJECTS.filter((project) => project.slug === slug),
);

function SiteHeader({ blueprint, onSwitch }: { blueprint: boolean; onSwitch: () => void }) {
  const { pathname } = useLocation();
  const inSection = (path: string) => pathname === path || pathname.startsWith(path + "/");

  return (
    <header className="site-header">
      <nav aria-label="Main navigation" className="site-wrap site-nav">
        <Link className="site-wordmark" to="/">Aadi Gorasia<span aria-hidden="true">.</span></Link>
        <div className="site-nav-links">
          <NavLink to="/projects" className={inSection("/projects") ? "current" : ""}>Work</NavLink>
          <NavLink to="/blog" className={inSection("/blog") ? "current" : ""}>Writing</NavLink>
          <NavLink to="/now" className={inSection("/now") ? "current" : ""}>Now</NavLink>
        </div>
        <button className="view-switch" type="button" aria-pressed={blueprint} onClick={onSwitch}>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4h14v12H3zM3 8h14M8 8v8" fill="none" stroke="currentColor" strokeWidth="1.4"/></svg>
          {blueprint ? "Classic" : "Blueprint"}
        </button>
      </nav>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-wrap site-footer-inner">
        <Link className="site-wordmark" to="/">Aadi Gorasia<span aria-hidden="true">.</span></Link>
        <nav aria-label="Footer navigation">
          <Link to="/contact">Contact</Link>
          <a href="https://github.com/Aadi-Gorasia">GitHub ↗</a>
          <Link to="/privacy-policy">Privacy</Link>
          <Link to="/terms-and-conditions">Terms</Link>
        </nav>
      </div>
    </footer>
  );
}

function SelectedWork() {
  const [active, setActive] = useState(0);
  const project = featured[active];
  const move = (direction: number) => setActive((index) => (index + direction + featured.length) % featured.length);

  return (
    <section id="projects" data-reveal aria-labelledby="selected-heading" className="site-wrap studio-section">
      <div className="studio-section-head">
        <h2 id="selected-heading">Selected work</h2>
        <Link className="studio-link" to="/projects">All {PROJECTS.length} projects <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="studio-index">
        <div className="studio-project-list" aria-label="Select a featured project">
          {featured.map((item, index) => (
            <button key={item.slug} type="button" aria-pressed={index === active} onClick={() => setActive(index)}>
              <span className="studio-index-number">{String(index + 1).padStart(2, "0")}</span>
              <span>{item.title}</span>
              <span aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
        <article className="studio-project-panel" key={project.slug}>
          <div className="mobile-project-art" aria-hidden="true"><ProjectDiagram slug={project.slug} /></div>
          <div className="studio-preview-controls">
            <span className="studio-kicker">{project.category}</span>
            <div>
              <button type="button" onClick={() => move(-1)} aria-label="Previous project">←</button>
              <button type="button" onClick={() => move(1)} aria-label="Next project">→</button>
            </div>
          </div>
          <div aria-live="polite">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
          <Link className="studio-link" to={`/projects/${project.slug}`}>Read case study <span aria-hidden="true">↗</span></Link>
        </article>
      </div>
    </section>
  );
}

let hasPlayedOpening = false;

function HomePage() {
  const [opening, setOpening] = useState(() => !hasPlayedOpening && !matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => { hasPlayedOpening = true; }, []);
  const home = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = home.current;
    if (!root || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.18 });
    for (const section of root.querySelectorAll("[data-reveal]")) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <main ref={home} id="content" className={opening ? "studio-home studio-opening" : "studio-home"}>
      {opening && (
        <div className="opening-frame" aria-hidden="true" onAnimationEnd={(event) => {
          if (event.animationName === "opening-exit") setOpening(false);
        }}>
          <div className="opening-panel opening-panel-top" />
          <div className="opening-panel opening-panel-bottom" />
          <div className="opening-monogram"><span>A</span><span>G</span><i /></div>
        </div>
      )}
      <section id="about" className="site-wrap studio-hero">
        <div className="studio-hero-copy">
          <p className="studio-kicker">Pune, India</p>
          <h1 aria-label="Aadi Gorasia"><span className="hero-line"><span>Aadi</span></span><span className="hero-line"><span>Gorasia<span className="hero-period" aria-hidden="true">.</span></span></span></h1>
          <p className="studio-intro">I build games, study tools, and mechanical assemblies. I also write poetry.</p>
          <button type="button" className="studio-link" onClick={() => document.getElementById("projects")?.scrollIntoView()}>Explore selected work <span aria-hidden="true">↓</span></button>
        </div>
        <figure className="studio-portrait">
          <img src="/aboutPhoto.jpeg" alt="Aadi Gorasia" fetchPriority="high" decoding="async" />
          <svg className="portrait-instrument" viewBox="0 0 360 360" fill="none" aria-hidden="true">
            <circle cx="180" cy="180" r="133" stroke="currentColor" strokeWidth=".7" />
            <circle cx="180" cy="180" r="145" stroke="currentColor" strokeWidth="1.5" strokeDasharray="1 7" />
            <ellipse cx="180" cy="180" rx="165" ry="73" transform="rotate(-32 180 180)" stroke="currentColor" strokeWidth="1" />
            <g className="instrument-orbit"><circle cx="313" cy="180" r="3" fill="currentColor"/><path d="M180 27v12M180 321v12M27 180h12M321 180h12" stroke="currentColor"/></g>
          </svg>
          <span className="portrait-coordinate" aria-hidden="true">PUNE · 18° N</span>
          <span className="portrait-reticle" aria-hidden="true"/>
        </figure>
      </section>
      <section id="story" data-reveal className="site-wrap studio-section personal-story">
        <p className="studio-kicker">My story</p>
        <h2>From a question to a working system.</h2>
        <div className="story-text">
          <p>I’m Aadi Gorasia, a student in Pune, India. My interests sit between computer science, mechanical engineering, mathematics and literature. I like projects that begin with a practical question and give me a reason to learn something I could not do before.</p>
          <div className="story-chapters"><p>I started programming during lockdown. The pleasure of making a computer do something unexpected became a habit of taking ideas apart and building them back into tools. Over time, my projects grew from individual experiments into systems with different parts that had to work together.</p>
<p>At school, I played a version of Ultimate Tic-Tac-Toe with friends. I wanted to bring it online so two people could play in real time and examine the decisions behind each move. SOX took me into networking, game state and search algorithms. It also made me think about what happens when a player disconnects halfway through a match.</p>
<p>My study routine raised another question. Why should I spend time searching messages and textbook files before I can start practising? I first built JEEPrepAgent to assemble practice packets. As the workflow grew to include source indexing, verification, submissions and reporting, I archived that prototype and moved the work into JEE Study Hub. The hub makes uncertainty visible when a page cannot be interpreted confidently.</p>
<p>In AERODECK, I explored a quadcopter assembly in Fusion. Studying the movement of the landing gear and battery made the relationship between geometry and mechanical constraints tangible. I also write poetry, which gives me room to pay attention to small details and the ways people interpret an experience.</p></div>
        </div>
      </section>
      <SelectedWork />
      <section className="site-wrap studio-section personal-story project-notes" data-reveal>
        <p className="studio-kicker">Project notes</p>
        <h2>Inside the work</h2>
        <p className="notes-intro">Explore the decisions behind each project.</p>
        <div className="notes-list">
          {featured.map(project => <article className="project-chapter" key={project.slug}>
            <header className="chapter-heading">
              <p className="studio-kicker">{project.category} · {project.status}</p>
              <h3>{project.title}</h3>
              <ProjectDiagram slug={project.slug} />
              <Link className="studio-link" to={`/projects/${project.slug}`}>Full case study ↗</Link>
            </header>
            <div className="story-text chapter-prose">
              <p>{project.description}</p>
              <h4>The challenge</h4><p>{project.challenge}</p>
              <h4>The approach</h4><p>{project.solution}</p>
              {project.takeaway && <><h4>What I learned</h4><p>{project.takeaway}</p></>}
            </div>
          </article>)}
        </div>
      </section>
      <section id="work" data-reveal className="site-wrap studio-section">
        <div className="studio-feature">
          <div>
            <p className="studio-kicker">Local study automation</p>
            <h2>Inside<br />JEE Study Hub</h2>
            <p>From scattered coursework to one practice PDF. A real run produced 60 questions across three subjects in 16 pages.</p>
            <Link className="studio-link" to="/projects/jee-study-hub">Read the workflow <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="studio-steps">
            <div className="workflow-step"><h3>Collect coursework</h3><p>Bring assignments, timetable entries, and textbook sources into a local index.</p></div>
            <div className="workflow-step"><h3>Plan the session</h3><p>Rank work around classes, test topics, and available study time.</p></div>
            <div className="workflow-step"><h3>Build the packet</h3><p>Check question regions and source matches before producing an iPad-ready PDF.</p></div>
            <div className="workflow-step"><h3>Review the work</h3><p>Separate handwriting observation, solving, and verification. Uncertain work stays ungraded.</p></div>
          </div>
        </div>
      </section>
      <section className="site-wrap studio-section friend-letter" aria-labelledby="friend-heading">
        <div className="letter-heading">
          <p className="studio-kicker">Personal note</p>
          <h2 id="friend-heading">A friend’s perspective</h2>
        </div>
        <figure>
          <span className="letter-mark" aria-hidden="true">“</span>
          <blockquote><p>Aadi is incredibly calm and patient. He’s a phenomenal listener and gives amazing advice. He’s one of the smartest people I’ve ever met, and he can make even the most boring thing interesting. He’s fun, kind, and respectful, and his sarcastic comments make every conversation funny. He’s the kind of person you can talk to about anything, from the silliest things to really deep topics.</p></blockquote>
          <figcaption>— A friend</figcaption>
        </figure>
      </section>
      <section id="editorial" data-reveal className="site-wrap studio-section">
        <div className="studio-section-head">
          <h2>Build notes and poetry</h2>
          <div className="studio-editorial-links">
            <Link className="studio-link" to="/blog/gestureControlCar">A Soldering Attempt ↗</Link>
            <a className="studio-link" href="https://palerecrite.vercel.app/">Paler Ecrite ↗</a>
          </div>
        </div>
      </section>
    </main>
  );
}

function RouteScroll() {
  const { pathname, state } = useLocation();
  useEffect(() => {
    const target = state?.section;
    if (target && document.getElementById(target)) document.getElementById(target)?.scrollIntoView();
    else window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, state]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [blueprint, setBlueprint] = useState(() => {
    try { return localStorage.getItem("portfolio-view") === "blueprint"; } catch { return false; }
  });
  const switchView = () => {
    const next = !blueprint;
    setBlueprint(next);
    try { localStorage.setItem("portfolio-view", next ? "blueprint" : "classic"); } catch { /* Storage may be unavailable. */ }
    if (pathname !== "/") navigate("/");
    else window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <div className={blueprint ? "studio-site blueprint-selected" : "studio-site"}>
      <RouteScroll />
      <SiteHeader blueprint={blueprint} onSwitch={switchView} />
      <div className="studio-scroll-progress" aria-hidden="true" />
      <div className="studio-route" key={pathname}>
        <Suspense fallback={<div className="studio-loading" role="status">Loading…</div>}>
          <Routes>
            <Route path="/" element={blueprint ? <BlueprintHome /> : <HomePage />} />
            <Route path="/blog" element={<BlogListing />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/now" element={<Now />} />
            <Route path="/contact" element={<main><Contact /></main>} />
            <Route path="/privacy-policy" element={<LegalPage page="privacy" />} />
            <Route path="/terms-and-conditions" element={<LegalPage page="terms" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </div>
      <SiteFooter />
    </div>
  );
}
