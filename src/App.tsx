import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { PROJECTS } from "./lib/project-data";

const folioStyles = `
.studio-site:has(.folio-home){--studio-bg:#f7f6ef;--studio-panel:#ecece4;--studio-paper:#e6e8e2;--studio-ink:#171915;--studio-muted:#55584e;--studio-accent:#193ef1;--studio-line:#17191540;color-scheme:light}
.folio-home{background:#f7f6ef;color:#171915}
.folio-home .studio-hero{grid-template-columns:1.05fr 1fr;align-items:center;padding-block:clamp(3rem,6vw,6rem);gap:3vw}
.folio-home .studio-hero h1{font:500 clamp(5rem,12vw,13rem)/.87 Arial,sans-serif;letter-spacing:-.09em}
.folio-home .hero-line{padding-block:.04em;overflow:visible;line-height:.87}
.folio-home .hero-line em{font:italic 400 1em/.87 Georgia,serif;letter-spacing:-.075em}
.folio-home .studio-intro{max-width:30ch;font-size:clamp(1.1rem,1.6vw,1.55rem);margin-top:1.7rem}
.folio-home .studio-hero-copy>.studio-link{background:#193ef1;border:0;border-radius:100px;padding:14px 24px;color:#fff;gap:2rem;transition:background .2s}
.folio-home .studio-hero-copy>.studio-link:hover{background:#171915}
.folio-drawing{margin:0;min-width:0;color:#193ef1}
.folio-drawing button{display:block;width:100%;cursor:pointer;background:transparent;border:0;padding:0;color:inherit}
.folio-drawing svg{display:block;width:100%;overflow:visible}
.folio-caption{display:flex;justify-content:space-between;margin:18px 3% 0;font:11px/1.5 ui-monospace,monospace;text-transform:uppercase;letter-spacing:.08em;color:#171915}
.folio-caption>span{color:#193ef1}
.folio-orbit{animation:folio-spin 90s linear infinite}
.folio-orbit ellipse{transition:ry .6s,transform .6s}
@keyframes folio-spin{to{transform:rotate(360deg)}}
.folio-grid{display:grid;grid-template-columns:1fr 1fr;gap:2rem}
.folio-project{display:flex;flex-direction:column;min-height:280px;padding:clamp(1.5rem,3vw,3rem);border:1px solid var(--studio-line);background:var(--studio-panel);transition:background .2s,transform .2s;color:var(--studio-ink)}
.folio-project:hover{background:#e1e4f3;transform:translateY(-4px)}
.folio-project small{font:11px/1.5 ui-monospace,monospace;color:#193ef1;text-transform:uppercase;letter-spacing:.06em}
.folio-project h3{font:500 clamp(1.8rem,3vw,3.4rem)/1.03 Arial,sans-serif;letter-spacing:-.055em;margin:1.5rem 0 1rem}
.folio-project p{max-width:48ch;color:var(--studio-muted);margin:0 0 2rem}
.folio-project>span{margin-top:auto;color:#193ef1}
.folio-home :is(a,button):focus-visible{outline:2px solid #193ef1;outline-offset:6px}
@media(max-width:740px){.folio-home .studio-hero{grid-template-columns:1fr;gap:2.5rem}.folio-home .studio-hero h1{font-size:clamp(5rem,23vw,9rem)}.folio-drawing{width:min(100%,460px);margin:auto}.folio-grid{grid-template-columns:1fr;gap:1rem}.folio-project{min-height:240px}}
@media(prefers-reduced-motion:reduce){.folio-orbit{animation:none}.folio-home *{transition:none!important}}
`;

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
    <section id="projects" data-reveal aria-labelledby="selected-heading" className="site-wrap studio-section">
      <div className="studio-section-head">
        <h2 id="selected-heading">Selected work</h2>
        <Link className="studio-link" to="/projects">All {PROJECTS.length} projects <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="folio-grid">
        {featured.map((project,index) => (
          <Link className="folio-project" key={project.slug} to={`/projects/${project.slug}`}>
            <small>0{index+1} / {project.category}</small>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <span>Read case study ↗</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function HomePage() {
  const [form, setForm] = useState(0);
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
      <section id="about" className="site-wrap studio-hero">
        <div className="studio-hero-copy">
          <p className="studio-kicker">Pune, India</p>
          <h1 aria-label="Aadi Gorasia"><span className="hero-line"><span>Aadi</span></span><span className="hero-line"><em>Gorasia</em></span></h1>
          <p className="studio-intro">I build games, study tools, and mechanical assemblies. I also write poetry.</p>
          <button type="button" className="studio-link" onClick={() => document.getElementById("projects")?.scrollIntoView()}>Explore selected work <span aria-hidden="true">↓</span></button>
        </div>
        <figure className="folio-drawing">
          <button type="button" aria-label="Change geometric drawing" onClick={() => setForm(value => (value + 1) % 3)}>
            <svg viewBox="-225 -225 450 450" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="M-219 -210h18m-9 -9v18M201 -210h18m-9 -9v18M201 210h18m-9 -9v18M-219 210h18m-9 -9v18" />
              <g className="folio-orbit">
                {Array.from({length:90}, (_,i) => <ellipse key={i} rx="142" ry={[57,90,32][form]} strokeWidth="1.1" transform={`rotate(${i*4}) rotate(${[34,80,8][form]+22*Math.sin(i*Math.PI/15)}) translate(60 0)`} />)}
              </g>
            </svg>
            <span className="folio-caption">Fig. 0{form+1} / {["Orbit","Bloom","Flux"][form]}<span>↻ Change form</span></span>
          </button>
        </figure>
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
      <style>{folioStyles}</style>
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
