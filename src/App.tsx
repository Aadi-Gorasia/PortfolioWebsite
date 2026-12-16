import { lazy, Suspense, useEffect, useRef } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { PROJECTS } from "./lib/project-data";

import "./styles/edition.css";


const BlogListing = lazy(() => import("./pages/BlogListing"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const Projects = lazy(() => import("./pages/Projects"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Now = lazy(() => import("./pages/Now"));
const LegalPage = lazy(() => import("./pages/LegalPage"));
const Contact = lazy(() => import("./components/Contact"));

const featured = ["jee-prep-agent", "sox", "aerodeck", "shield-elasticity"].flatMap(
  (slug) => PROJECTS.filter((project) => project.slug === slug),
);

function SiteHeader() {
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
  return (
    <section id="projects" aria-label="Selected projects" className="planetary-work">
      <div className="planetary-intro">
        <span>FIELD NOTES · PUNE / EARTH</span>
        <h2>Four things<br/><em>made from curiosity.</em></h2>
        <span className="scroll-cue">SCROLL TO EXPLORE ↓</span>
      </div>
      {featured.map((project, index) => (
        <article className={`project-world world-${index + 1}`} key={project.slug}>
          <div className="world-art" aria-hidden="true">
            {project.coverImage ? <img src={project.coverImage} alt="" loading="lazy"/> : <div className="world-object"><span>{String(index + 1).padStart(2,"0")}</span><i/></div>}
          </div>
          <div className="world-copy">
            <span className="world-index">0{index + 1} / {project.category}</span>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <Link to={`/projects/${project.slug}`}>Enter project <span aria-hidden="true">↗</span></Link>
          </div>
          <span className="world-coordinates">EXHIBIT 0{index + 1} · AADI GORASIA</span>
        </article>
      ))}
      <div className="all-projects"><Link to="/projects">Explore all {PROJECTS.length} projects ↗</Link></div>
    </section>
  );
}

function HomePage() {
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
    <main ref={home} id="content" className="studio-home folio-home">
      <section id="about" className="arrival-world">
        <div className="arrival-image" aria-hidden="true"/>
        <div className="arrival-grain" aria-hidden="true"/>
        <div className="arrival-copy">
          <span className="arrival-label">AADI GORASIA · PUNE, INDIA</span>
          <h1 aria-label="Aadi Gorasia"><span>Aadi</span><em>Gorasia</em></h1>
          <p>Building small worlds at the edge of engineering and imagination.</p>
          <a href="#projects">Begin the descent <span>↓</span></a>
        </div>
        <span className="arrival-coordinate">EXOPLANET 18.04° N / 73.85° E</span>
      </section>
      <SelectedWork />
      <section id="work" data-reveal className="site-wrap studio-section">
        <div className="studio-feature">
          <div>
            <p className="studio-kicker">Local study automation</p>
            <h2>Inside<br />JEEPrepAgent</h2>
            <p>From scattered coursework to one practice PDF. A real run produced 60 questions across three subjects in 16 pages.</p>
            <Link className="studio-link" to="/projects/jee-prep-agent">Read the workflow <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="studio-steps">
            <details><summary>Collect coursework</summary><p>Bring assignments, timetable entries, and textbook sources into a local index.</p></details>
            <details><summary>Plan the session</summary><p>Rank work around classes, test topics, and available study time.</p></details>
            <details><summary>Build the packet</summary><p>Check question regions and source matches before producing an iPad-ready PDF.</p></details>
            <details><summary>Review the work</summary><p>Separate handwriting observation, solving, and verification. Uncertain work stays ungraded.</p></details>
          </div>
        </div>
      </section>
      <section id="editorial" data-reveal className="site-wrap studio-section">
        <div className="studio-section-head">
          <h2>Build notes and poetry</h2>
          <div className="studio-editorial-links">
            <Link className="studio-link" to="/blog/gestureControlCar">A Soldering Attempt ↗</Link>
            <a className="studio-link" href="https://palerecrite.vercel.app/">Pale Recrite ↗</a>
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

  return (
    <div className="studio-site">
      
      <RouteScroll />
      <SiteHeader />
      <div className="studio-scroll-progress" aria-hidden="true" />
      <div className="studio-route" key={pathname}>
        <Suspense fallback={<div className="studio-loading" role="status">Loading…</div>}>
          <Routes>
            <Route path="/" element={<HomePage />} />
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
