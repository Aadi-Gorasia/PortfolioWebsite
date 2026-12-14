import { lazy, Suspense, useEffect } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { PROJECTS } from "./lib/project-data";

const galleryStyles = `

html,body{background:#161716;scrollbar-color:#686b62 #161716}
.studio-site{--studio-bg:#161716;--studio-panel:#20221f;--studio-paper:#292c26;--studio-ink:#f0eee7;--studio-muted:#b8bcb2;--studio-accent:#eea878;--studio-line:#e5e8dc30;--ease:cubic-bezier(.23,1,.32,1);font-family:'DM Sans',sans-serif;color-scheme:dark;min-height:100svh}
.studio-site :is(h1,h2,h3,h4){font-family:'Instrument Sans',sans-serif;font-weight:500;letter-spacing:-.035em;text-wrap:balance}
.studio-site .site-wrap{width:min(100% - 5rem,80rem)}
.studio-site .site-nav{min-height:80px;gap:1rem}
.studio-site .site-wordmark{font-family:'Instrument Sans',sans-serif;font-size:18px;font-weight:600;letter-spacing:-.03em}
.studio-site .site-nav-links a{font-size:14px;border-bottom:1px solid transparent}
.studio-site .site-nav-links a.current{border-color:var(--studio-accent)}
.studio-site .studio-route h1{font-size:clamp(3rem,7vw,6rem);line-height:1.04;letter-spacing:-.035em}
.studio-site .studio-link{min-height:44px;font-size:14px;color:var(--studio-ink);border-bottom:1px solid var(--studio-line);text-underline-offset:5px;transition:border-color 180ms var(--ease),color 180ms var(--ease)}
.studio-site .studio-link svg{width:20px;height:20px;flex-shrink:0}
.studio-site .studio-link:hover{color:var(--studio-accent);border-color:var(--studio-accent)}
.studio-site :is(button,input,textarea){font-family:inherit}
.studio-site button:active{transform:scale(.97)}
.studio-site :is(input,textarea){color:var(--studio-ink)}
.studio-site :is(input,textarea)::placeholder{color:var(--studio-muted);opacity:1}
.studio-site :focus-visible{outline:2px solid var(--studio-accent);outline-offset:5px}
.studio-site .studio-scroll-progress{display:none}
.studio-site ::selection{background:var(--studio-accent);color:var(--studio-bg)}
.gallery-home{background:var(--studio-bg);color:var(--studio-ink)}
.gallery-hero{min-height:calc(100svh - 80px);display:flex;flex-direction:column;padding-top:clamp(2rem,4vw,4rem);padding-bottom:2.5rem;gap:2.5rem}
.gallery-heading{display:grid;grid-template-columns:1.6fr 1fr;align-items:end;gap:3rem}
.studio-site .gallery-heading h1{font-size:clamp(3.8rem,7.2vw,6rem);line-height:1;white-space:nowrap;margin:0}
.gallery-heading p{margin:0;color:var(--studio-muted);font-size:clamp(16px,1.3vw,19px);line-height:1.6;max-width:35ch}
.gallery-hero-media{position:relative;flex:1;display:block;min-height:340px;overflow:hidden;background:#deded6}
.gallery-hero-media>img{position:absolute;width:100%;height:100%;object-fit:cover;object-position:center 45%;transition:transform 700ms var(--ease)}
.gallery-hero-media::after{content:'';position:absolute;inset:45% 0 0;background:linear-gradient(transparent,#080b08c9);pointer-events:none}
.gallery-overlay{position:absolute;z-index:1;bottom:2rem;left:2rem;right:2rem;display:flex;align-items:end;justify-content:space-between;color:white}
.gallery-overlay strong{font-family:'Instrument Sans',sans-serif;font-size:clamp(24px,3vw,40px);font-weight:500;letter-spacing:-.03em}
.gallery-overlay svg{width:32px;height:32px}
.gallery-section{padding-block:clamp(4rem,8vw,8rem);border-top:1px solid var(--studio-line)}
.gallery-section-head{display:flex;justify-content:space-between;align-items:end;gap:2rem;margin-bottom:clamp(2rem,5vw,4rem)}
.gallery-section h2{font-size:clamp(2.5rem,4.5vw,4.8rem);line-height:1.08;margin:0}
.gallery-work{display:grid;grid-template-columns:1fr 1fr;gap:4rem;padding:2.5rem 0;border-bottom:1px solid var(--studio-line);color:var(--studio-ink);transition:color 180ms var(--ease)}
.gallery-work-title{display:flex;align-items:center;gap:1rem}
.gallery-work h3{font-size:clamp(1.8rem,3vw,3rem);line-height:1.15;margin:0}
.gallery-work svg{width:24px;height:24px;flex-shrink:0;transition:transform 220ms var(--ease)}
.gallery-work p{font-size:16px;line-height:1.7;max-width:48ch;color:var(--studio-muted);margin:0}
.gallery-work .gallery-tech{margin-top:1rem;font-size:13px;color:var(--studio-accent)}
.gallery-feature{display:grid;grid-template-columns:1.3fr 1fr;gap:clamp(2rem,6vw,6rem);align-items:center}
.gallery-feature img{display:block;width:100%;height:auto}
.gallery-feature figure{margin:0;overflow:hidden;background:var(--studio-panel)}
.gallery-feature p{font-size:18px;line-height:1.7;color:var(--studio-muted);margin:1.5rem 0}
.gallery-feature h2{font-size:clamp(2.5rem,4vw,4rem)}
.gallery-writing{display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:end}
.gallery-writing h2{font-size:clamp(3rem,6vw,6rem)}
.gallery-writing nav{display:grid}
.gallery-writing a{display:flex;min-height:72px;justify-content:space-between;align-items:center;border-bottom:1px solid var(--studio-line);font-size:18px}
.gallery-writing svg{width:24px;height:24px}
.studio-site .site-footer-inner{min-height:120px;padding-block:2rem}
.studio-site .writing-masthead,.studio-site .writing-article-header{gap:3rem;padding-bottom:3rem}
.studio-site .writing-entry-text h2{font-size:clamp(2rem,4vw,4rem);line-height:1.1}
.studio-site .writing-article-body{line-height:1.85}
.studio-site .writing-article-body h2{font-size:clamp(1.5rem,2.5vw,2rem);letter-spacing:-.025em}
.studio-site #contact{padding-block:4rem}
.studio-site #contact>div{align-items:start}
.studio-site .studio-route [class~='text-white']{color:var(--studio-ink)}
.studio-site .studio-route [class~='bg-black']{background:var(--studio-bg)}
@media(hover:hover) and (pointer:fine){.gallery-hero-media:hover>img{transform:scale(1.025)}.gallery-work:hover{color:var(--studio-accent)}.gallery-work:hover svg{transform:translate(3px,-3px)}.gallery-feature a:hover img{transform:scale(1.02)}}
@media(prefers-reduced-motion:no-preference){.gallery-heading{animation:gallery-arrive 600ms var(--ease) both}.gallery-hero-media{animation:gallery-arrive 750ms 90ms var(--ease) both}.gallery-feature img{transition:transform 500ms var(--ease)}}
@keyframes gallery-arrive{from{opacity:.3;transform:translateY(14px)}to{opacity:1;transform:none}}
@media(max-width:800px){.studio-site .site-wrap{width:calc(100% - 2.5rem)}.studio-site .site-nav{min-height:72px}.gallery-hero{min-height:calc(100svh - 72px);gap:2rem;padding-top:2rem}.gallery-heading{grid-template-columns:1fr;gap:1.25rem}.studio-site .gallery-heading h1{font-size:clamp(2.7rem,9vw,4.5rem)}.gallery-heading p{max-width:38ch;font-size:16px}.gallery-hero-media{min-height:320px}.gallery-overlay{left:1.25rem;right:1.25rem;bottom:1.25rem}.gallery-work{grid-template-columns:1fr;gap:1rem;padding:2rem 0}.gallery-feature,.gallery-writing,.gallery-home .studio-feature{grid-template-columns:1fr;gap:2rem}.gallery-section-head{align-items:start;flex-direction:column;gap:1rem}.gallery-section{padding-block:3.5rem}.studio-site .writing-masthead,.studio-site .writing-article-header{grid-template-columns:1fr;gap:2rem}.studio-site .site-footer-inner{gap:1rem}.site-footer nav{gap:.25rem 1.5rem}}
@media(max-width:360px){.studio-site .site-nav{gap:.25rem}.studio-site .site-wordmark{font-size:15px}.studio-site .site-nav-links{gap:12px}.studio-site .site-nav-links a{font-size:13px}}
@media(prefers-reduced-motion:reduce){.studio-site *{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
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

function Arrow() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" /></svg>;
}

function HomePage() {
  const pathfinding = PROJECTS.find(project => project.slug === "a-star-path-finding");
  return (
    <main id="content" className="studio-home gallery-home">
      <section className="site-wrap gallery-hero">
        <div className="gallery-heading">
          <h1>Aadi Gorasia.</h1>
          <p>I build games, study tools, and mechanical assemblies. I also write poetry.</p>
        </div>
        <Link className="gallery-hero-media" to="/projects/gesture-control-car" aria-label="Explore the Gesture Control Car project">
          <img src="/gesturecontrolcar.png" alt="The gesture-controlled car and its hand controller, assembled with exposed electronics" fetchPriority="high" />
          <div className="gallery-overlay"><strong>Gesture Control Car</strong><Arrow /></div>
        </Link>
      </section>
      <section id="projects" className="site-wrap gallery-section">
        <div className="gallery-section-head">
          <h2>Selected work</h2>
          <Link className="studio-link" to="/projects">Explore all {PROJECTS.length} projects <Arrow /></Link>
        </div>
        {featured.map(project => (
          <Link className="gallery-work" key={project.slug} to={`/projects/${project.slug}`}>
            <div className="gallery-work-title"><h3>{project.title}</h3><Arrow /></div>
            <div><p>{project.description}</p><p className="gallery-tech">{project.tech?.join(" / ") || project.category}</p></div>
          </Link>
        ))}
      </section>
      {pathfinding && <section className="site-wrap gallery-section gallery-feature">
        <Link to={`/projects/${pathfinding.slug}`} aria-label="Explore the A-star pathfinding visualizer"><figure><img src={pathfinding.coverImage} alt="A-star pathfinding visualizer showing a route through a maze" loading="lazy" /></figure></Link>
        <div><h2>{pathfinding.title}</h2><p>{pathfinding.description}</p><Link className="studio-link" to={`/projects/${pathfinding.slug}`}>Explore the algorithm <Arrow /></Link></div>
      </section>}
      <section id="work" className="site-wrap gallery-section">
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
      <section className="site-wrap gallery-section gallery-writing">
        <h2>Build notes<br />and poetry.</h2>
        <nav aria-label="Selected writing"><Link to="/blog/gestureControlCar">A Soldering Attempt <Arrow /></Link><a href="https://palerecrite.vercel.app/">Pale Recrite <Arrow /></a><Link to="/blog">Explore all writing <Arrow /></Link></nav>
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
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&amp;family=Instrument+Sans:wght@400;500;600&amp;display=swap" />
      <style>{galleryStyles}</style>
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
