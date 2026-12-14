import { lazy, Suspense, useEffect, useRef } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { PROJECTS } from "./lib/project-data";

const sharedStyles = `
html,body{background:#141615}
.studio-site{--studio-bg:#141615;--studio-panel:#1b1e1c;--studio-paper:#232824;--studio-ink:#f0f1e9;--studio-muted:#b0b8ae;--studio-accent:#c2d0b4;--studio-line:#d5dfce26;color-scheme:dark;min-height:100svh;font-family:system-ui,sans-serif}
.studio-site .site-wrap{width:min(100% - 3rem,75rem)}
.studio-site :is(h1,h2,h3,h4){font-family:system-ui,sans-serif;letter-spacing:-.055em;font-weight:600}
.studio-site .studio-route h1{font-size:clamp(3rem,7vw,6rem);line-height:1.02;letter-spacing:-.065em}
.studio-site .studio-section h2{font-size:clamp(2rem,4vw,3.5rem);line-height:1.08;letter-spacing:-.05em}
.studio-site .site-nav{min-height:88px}
.studio-site .site-wordmark{font-size:18px;letter-spacing:-.045em}
.studio-site .site-nav-links a{font-size:14px;border-bottom:1px solid transparent}
.studio-site .site-nav-links a.current{border-color:var(--studio-accent)}
.studio-site .studio-home{background:var(--studio-bg);color:var(--studio-ink)}
.studio-site .studio-hero{grid-template-columns:1.2fr .8fr;gap:clamp(2rem,6vw,6rem);align-items:center;padding-block:clamp(3rem,6vw,6rem)}
.studio-site .studio-hero h1{font-size:clamp(4.5rem,9.5vw,8.5rem);line-height:.98;font-weight:550;margin:1.2rem 0 1.6rem;letter-spacing:-.065em}
.studio-site .studio-hero .hero-line{line-height:.98;overflow:visible;padding:0}
.studio-site .studio-hero h1 span{color:var(--studio-ink)}
.studio-site .studio-hero h1 .hero-line:last-child span{color:var(--studio-accent)}
.studio-site .studio-hero-copy{animation:none}
.studio-site .studio-intro{font-size:clamp(1rem,1.65vw,1.25rem);line-height:1.7;max-width:34ch}
.studio-site .studio-portrait{aspect-ratio:1;max-width:440px;width:100%;justify-self:end;margin:0;border:1px solid var(--studio-line)}
.studio-site .studio-portrait img{object-position:72% center;filter:grayscale(.8);animation:none}
.studio-site .studio-portrait::after{display:none}
.studio-site .studio-link{color:var(--studio-accent);border-bottom:1px solid var(--studio-line);font-size:14px;gap:1.5rem;transition:color .18s,border-color .18s}
.studio-site .studio-link:hover{color:var(--studio-ink);border-color:var(--studio-ink)}
.studio-site .studio-hero .studio-link{margin-top:1.2rem;padding-block:8px}
.studio-site .studio-section{padding-block:clamp(3rem,6vw,5rem)}
.studio-site .studio-section-head{margin-bottom:2rem}
.studio-site .folio-grid{display:grid;grid-template-columns:1fr 1fr;gap:1.25rem}
.studio-site .folio-project{display:flex;flex-direction:column;min-height:300px;padding:clamp(1.5rem,3vw,2.5rem);background:var(--studio-panel);border:1px solid var(--studio-line);color:var(--studio-ink);transition:border-color .18s,background .18s}
.studio-site .folio-project:hover{background:#242a25;border-color:#c2d0b480}
.studio-site .folio-project small{font:11px/1.5 ui-monospace,monospace;text-transform:uppercase;letter-spacing:.06em;color:var(--studio-accent)}
.studio-site .folio-project h3{font-size:clamp(1.7rem,2.5vw,2.5rem);line-height:1.12;margin:1.5rem 0 1rem}
.studio-site .folio-project p{font-size:16px;line-height:1.7;color:var(--studio-muted);max-width:48ch;margin:0 0 2rem}
.studio-site .folio-project>span{margin-top:auto;font-size:14px;color:var(--studio-accent)}
.studio-site .studio-feature{gap:clamp(2rem,6vw,6rem)}
.studio-site .studio-feature p:not(.studio-kicker){font-size:16px;line-height:1.7}
.studio-site .studio-steps summary{font-size:16px;font-weight:500;padding-block:1.2rem}
.studio-site .site-footer-inner{min-height:120px;padding-block:1.5rem}
.studio-site .writing-masthead,.studio-site .writing-article-header{padding-bottom:2.5rem;gap:3rem}
.studio-site .writing-entry-text h2{font-size:clamp(2rem,4vw,3.5rem);line-height:1.1}
.studio-site .writing-article-body{line-height:1.85}
.studio-site .writing-article-body h2{font-size:clamp(1.4rem,2.5vw,2rem);letter-spacing:-.025em}
.studio-site .studio-route [class~="text-white"]{color:var(--studio-ink)}
.studio-site .studio-route [class~="bg-black"]{background:var(--studio-bg)}
@media(max-width:740px){.studio-site .site-wrap{width:calc(100% - 2.5rem)}.studio-site .site-nav{min-height:72px;gap:.5rem}.studio-site .studio-hero{grid-template-columns:1fr;gap:2.5rem}.studio-site .studio-hero h1{font-size:clamp(4rem,17vw,7rem)}.studio-site .studio-portrait{max-width:none;aspect-ratio:4/3}.studio-site .folio-grid{grid-template-columns:1fr}.studio-site .folio-project{min-height:260px}.studio-site .site-footer-inner{gap:1.2rem}.studio-site .writing-masthead,.studio-site .writing-article-header{grid-template-columns:1fr;gap:1.5rem}.studio-site .studio-feature{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.studio-site *{animation:none!important;transition:none!important}}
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
          <h1 aria-label="Aadi Gorasia"><span className="hero-line"><span>Aadi</span></span><span className="hero-line"><span>Gorasia</span></span></h1>
          <p className="studio-intro">I build games, study tools, and mechanical assemblies. I also write poetry.</p>
          <button type="button" className="studio-link" onClick={() => document.getElementById("projects")?.scrollIntoView()}>Explore selected work <span aria-hidden="true">↓</span></button>
        </div>
        <figure className="studio-portrait">
          <img src="/aboutPhoto.jpeg" alt="Aadi Gorasia" fetchPriority="high" decoding="async" />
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
      <style>{sharedStyles}</style>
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
