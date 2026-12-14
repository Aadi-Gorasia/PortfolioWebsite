import { lazy, Suspense, useEffect, useRef } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { PROJECTS } from "./lib/project-data";

const paperStyles = `
html,body{background:#302c26;scroll-padding-top:100px;scrollbar-color:#a68c72 #302c26}
.studio-site{--studio-bg:#eee5d4;--studio-panel:#e3d5bc;--studio-paper:#f5ecd9;--studio-ink:#302a24;--studio-muted:#665d50;--studio-accent:#9b3f2d;--studio-line:#63513c40;background:#302c26;color:var(--studio-ink);font-family:'DM Sans',sans-serif;min-height:100svh;color-scheme:light;--ease:cubic-bezier(.23,1,.32,1)}
.studio-site :is(h1,h2,h3,h4){font-family:'Fraunces',Georgia,serif;font-weight:500;letter-spacing:-.035em;text-wrap:balance}
.studio-site .studio-route h1{font-size:clamp(3rem,7vw,6rem);line-height:1.05}
.studio-site .site-wrap{width:min(100% - 5rem,76rem)}
.studio-site .site-header{position:sticky;top:0;z-index:100;background:#302c26;color:#f1e6d0;border-color:#ffffff26}
.studio-site .site-nav{min-height:80px;gap:1rem}
.studio-site .site-wordmark{font-family:'Fraunces',Georgia,serif;font-size:22px;font-weight:500;letter-spacing:-.025em}
.studio-site .site-wordmark span{color:#d99c78}
.studio-site .site-nav-links a{min-height:44px;font-size:14px}
.studio-site .site-nav-links a.current,.studio-site .site-nav-links a:hover{color:#e8b594;text-decoration:underline;text-underline-offset:6px}
.studio-site .site-footer{position:relative;z-index:20;color:#f1e6d0;border-color:#ffffff26;background:#302c26}
.studio-site .site-footer-inner{min-height:120px;padding-block:2rem;gap:1rem}
.studio-site .site-footer nav a:hover{color:#e8b594}
.studio-site .studio-scroll-progress{display:none}
.studio-site .studio-route{animation:none}
.studio-site .studio-link{display:inline-flex;align-items:center;gap:1rem;min-height:44px;border-bottom:1px solid var(--studio-ink);color:var(--studio-ink);font-size:15px;transition:color 180ms var(--ease),border-color 180ms var(--ease)}
.studio-site .studio-link:hover{color:var(--studio-accent);border-color:var(--studio-accent)}
.studio-site svg{flex-shrink:0}.studio-site .studio-link svg{width:21px;height:21px}
.studio-site button{cursor:pointer}.studio-site button:active{transform:scale(.97)}
.studio-site :focus-visible{outline:2px solid var(--studio-accent);outline-offset:6px}
.studio-site :is(input,textarea){color:var(--studio-ink);caret-color:var(--studio-accent)}
.studio-site :is(input,textarea)::placeholder{color:var(--studio-muted);opacity:1}
.studio-site ::selection{background:#9b3f2d;color:#fff5df}
.studio-site .studio-route [class~='text-white']{color:var(--studio-ink)}
.studio-site .studio-route [class~='bg-black']{background:var(--studio-bg)}
.studio-site .studio-route button[aria-pressed='true']{background:var(--studio-ink);color:var(--studio-paper)}
.studio-site .paper-route{position:relative;width:min(100% - 3rem,84rem);margin:24px auto 48px;background:var(--studio-bg);box-shadow:0 12px 35px #0003;padding-block:1rem}
.paper-route::after{content:'';position:absolute;left:0;right:0;bottom:-13px;height:16px;background:var(--studio-bg);clip-path:polygon(0 0,100% 0,100% 75%,97% 40%,94% 90%,90% 46%,87% 80%,83% 30%,80% 85%,76% 45%,73% 95%,69% 47%,65% 75%,62% 40%,58% 90%,54% 50%,50% 85%,46% 35%,42% 75%,38% 45%,34% 95%,30% 50%,26% 80%,22% 35%,18% 75%,14% 45%,10% 95%,6% 45%,3% 85%,0 60%)}
.studio-site .paper-home{background:transparent;color:var(--studio-ink);padding:30px 0 70px;overflow:visible}
.paper-stack{width:min(100% - 5rem,76rem);margin:auto;position:relative}
.paper-panel{position:sticky;top:100px;margin-bottom:65vh;scroll-margin-top:100px;filter:drop-shadow(0 12px 13px #0005)}
.paper-panel:last-child{margin-bottom:0}
.page-surface{position:relative;isolation:isolate;min-height:calc(100svh - 128px);padding:clamp(2rem,4vw,4rem);background:var(--sheet,#eee5d4);transform-origin:50% 5%;clip-path:polygon(0 1%,2% .4%,5% .9%,8% .2%,11% .7%,14% .35%,18% .8%,21% .2%,25% .75%,28% .3%,32% .85%,35% .25%,39% .65%,43% .15%,47% .8%,51% .35%,55% .75%,59% .25%,63% .85%,67% .4%,71% .75%,75% .3%,79% .8%,83% .25%,87% .65%,91% .3%,95% .85%,98% .35%,100% .9%,100% 99%,97% 99.6%,94% 99.1%,90% 99.8%,86% 99.3%,82% 99.8%,78% 99.2%,74% 99.7%,70% 99.1%,66% 99.6%,62% 99.2%,58% 99.8%,54% 99.1%,50% 99.7%,46% 99.25%,42% 99.85%,38% 99.3%,34% 99.7%,30% 99.15%,26% 99.7%,22% 99.2%,18% 99.8%,14% 99.3%,10% 99.7%,6% 99.1%,3% 99.7%,0 99%);will-change:transform}
.page-surface::after{content:'';position:absolute;z-index:-1;inset:0;pointer-events:none;opacity:.15;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath fill='%23604e33' opacity='.35' filter='url(%23n)' d='M0 0h160v160H0z'/%3E%3C/svg%3E")}
.paper-cover{display:grid;grid-template-columns:1.3fr 1fr;gap:3rem;align-items:center;--sheet:#e9dec7}
.studio-site .paper-cover h1{font-size:clamp(4.5rem,7.5vw,6.5rem);line-height:.96;letter-spacing:-.045em;margin:0 0 1.8rem}
.paper-cover h1 span{display:block}.paper-cover h1 span:last-child{color:#9b3f2d}
.paper-cover p{font-size:clamp(16px,1.7vw,21px);line-height:1.7;max-width:30ch}
.paper-turn{display:inline-flex;align-items:center;gap:1rem;margin-top:1.5rem;padding:10px 0;border-bottom:1px solid #302a24;font-size:14px;background:transparent}
.paper-turn svg{width:21px;height:21px;transform:rotate(45deg)}
.polaroid{position:relative;background:#fbf5e9;padding:12px 12px 30px;box-shadow:1px 8px 14px #3428172b;transform:rotate(5deg);margin:0}
.polaroid::before{content:'';position:absolute;z-index:2;width:100px;height:34px;left:calc(50% - 50px);top:-17px;background:#ceb886a8;transform:rotate(-5deg);clip-path:polygon(2% 0,97% 4%,100% 90%,95% 97%,4% 100%,0 12%);box-shadow:0 1px 2px #0001}
.polaroid img{display:block;width:100%;height:100%;object-fit:cover}
.cover-photo{max-width:340px;width:100%;justify-self:center}
.cover-photo img{aspect-ratio:4/4.5;object-position:72% center;filter:sepia(.18)}
.cover-photo figcaption{font-family:'Fraunces',Georgia,serif;font-style:italic;text-align:center;font-size:20px;padding-top:14px}
.paper-mark{position:absolute;right:42px;bottom:32px;font-family:Georgia,serif;font-size:15px;font-style:italic;color:#74614a}
.paper-heading{display:flex;align-items:end;justify-content:space-between;gap:2rem;border-bottom:1px solid #63513c50;padding-bottom:1.5rem;margin-bottom:1rem}
.paper-heading h2,.paper-page-title{font-size:clamp(2.6rem,4.5vw,4.3rem);line-height:1.1;margin:0}
.paper-index{--sheet:#f3ebdc}
.paper-project{display:grid;grid-template-columns:1fr 1.2fr;gap:2rem;padding:1.35rem 0;border-bottom:1px solid #63513c40;align-items:start}
.paper-project h3{font-size:clamp(1.4rem,2.2vw,2rem);line-height:1.15;margin:0;display:flex;gap:.75rem;align-items:center}
.paper-project svg{width:20px;height:20px;transition:transform 200ms var(--ease)}
.paper-project p{font-size:14px;line-height:1.65;color:#665d50;max-width:52ch;margin:0}
.paper-project:hover h3{color:#9b3f2d}.paper-project:hover svg{transform:translate(3px,-3px)}
.paper-workbench{--sheet:#dcc8a3}
.workbench-pictures{display:grid;grid-template-columns:1.4fr 1fr;gap:3rem;align-items:center;margin:3rem 0 1rem}
.workbench-pictures a:first-child .polaroid{transform:rotate(-4deg)}
.workbench-pictures a:last-child .polaroid{transform:rotate(5deg)}
.workbench-pictures img{height:clamp(200px,28vh,300px);aspect-ratio:auto;object-fit:contain;background:#eee9dd}
.workbench-pictures figcaption{padding:18px 0 0;font-family:'Fraunces',Georgia,serif;font-size:20px}
.paper-workflow{--sheet:#e9e5d1}
.paper-workflow .studio-feature{gap:3rem;margin-top:2rem;align-items:start}
.paper-workflow .studio-feature h2{font-size:clamp(2.4rem,4vw,4rem);line-height:1.1;margin-top:0}
.paper-workflow .studio-feature p:not(.studio-kicker){font-size:17px;line-height:1.7;color:#665d50}
.paper-workflow .studio-steps{background:repeating-linear-gradient(transparent 0 31px,#859e9a40 32px,transparent 33px);border-left:1px solid #b35f4a70;padding-left:1rem;align-self:start}
.paper-workflow .studio-steps details{border-color:#63513c40}.paper-workflow summary{font-weight:500}
.paper-writing{--sheet:#eee2c8;display:grid;grid-template-columns:1fr 1fr;gap:3rem;align-items:center}
.paper-writing h2{font-size:clamp(3rem,5.6vw,5.5rem);line-height:1.05;margin:0}
.paper-writing nav{display:grid;background:#faf3e5;padding:1.5rem 2rem;transform:rotate(-3deg);box-shadow:0 6px 14px #40311e25}
.paper-writing a{display:flex;gap:1rem;min-height:72px;align-items:center;justify-content:space-between;border-bottom:1px solid #66513a4d;font-size:17px}
.paper-writing svg{width:22px;height:22px}
.studio-site .writing-masthead,.studio-site .writing-article-header{gap:3rem}
.studio-site .writing-entry-text h2{font-size:clamp(2rem,4vw,4rem)}
.studio-site .writing-article-body{line-height:1.85}
.studio-site #contact{padding-block:3rem}.studio-site #contact>div{align-items:start}
@media(hover:hover) and (pointer:fine){.polaroid{transition:transform 300ms var(--ease),box-shadow 300ms var(--ease)}a:hover .polaroid{transform:rotate(0deg)!important;box-shadow:0 12px 24px #34281735}}
@media(max-width:900px){.studio-site .site-wrap{width:calc(100% - 2.5rem)}.studio-site .site-nav{min-height:72px}.paper-stack{width:calc(100% - 2rem)}.paper-panel{position:relative;top:auto;margin-bottom:2.5rem;filter:drop-shadow(0 6px 9px #0004)}.page-surface{min-height:auto;padding:2.5rem 1.5rem 3rem;will-change:auto}.paper-cover{grid-template-columns:1fr;gap:3rem}.studio-site .paper-cover h1{font-size:clamp(4rem,15vw,6rem)}.paper-cover p{max-width:36ch;font-size:17px}.cover-photo{max-width:290px}.paper-mark{right:24px;bottom:18px}.paper-heading{align-items:start;flex-direction:column;gap:.5rem}.paper-project{grid-template-columns:1fr;gap:.75rem;padding-block:1.5rem}.workbench-pictures{grid-template-columns:1fr;gap:3rem;padding-inline:.5rem}.paper-writing,.paper-workflow .studio-feature{grid-template-columns:1fr;gap:2.5rem}.paper-writing nav{padding:1rem 1.25rem}.studio-site .paper-route{width:calc(100% - 1.5rem)}.studio-site .writing-masthead,.studio-site .writing-article-header{grid-template-columns:1fr;gap:2rem}.studio-site .site-footer-inner{gap:1rem}.site-footer nav{gap:.25rem 1.5rem}}
@media(max-width:370px){.studio-site .site-wordmark{font-size:18px}.studio-site .site-nav-links{gap:12px}.studio-site .site-nav-links a{font-size:13px}.page-surface{padding-inline:1.2rem}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.paper-panel{position:relative;top:auto;margin-bottom:3rem}.page-surface{transform:none!important;will-change:auto}.studio-site *{animation:none!important;transition:none!important}}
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
  const notebook = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = notebook.current;
    if (!root) return;
    const panels = Array.from(root.querySelectorAll<HTMLElement>(".paper-panel"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 901px)");
    let frame = 0;
    const draw = () => {
      frame = 0;
      panels.forEach((panel, index) => {
        const surface = panel.querySelector<HTMLElement>(".page-surface");
        if (!surface) return;
        if (reduce.matches || !desktop.matches) { surface.style.transform = ""; return; }
        const next = panels[index + 1];
        const progress = next ? Math.max(0, Math.min(1, (innerHeight - next.getBoundingClientRect().top) / Math.max(1, innerHeight - 100))) : 0;
        surface.style.transform = `translateY(${-28 * progress}px) rotate(${-2 * progress}deg) scale(${1 - .045 * progress})`;
      });
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(draw); };
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    reduce.addEventListener("change", queue);
    draw();
    return () => { window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); reduce.removeEventListener("change", queue); cancelAnimationFrame(frame); };
  }, []);
  const pathfinding = PROJECTS.find(project => project.slug === "a-star-path-finding");
  return (
    <main ref={notebook} id="content" className="studio-home paper-home">
      <div className="paper-stack">
        <section className="paper-panel" style={{zIndex:1}} aria-label="About Aadi">
          <div className="page-surface paper-cover">
            <div><h1><span>Aadi</span><span>Gorasia.</span></h1><p>I build games, study tools, and mechanical assemblies. I also write poetry.</p><button className="paper-turn" type="button" onClick={() => document.getElementById("projects")?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"})}>Scroll to turn the pages <Arrow /></button></div>
            <figure className="polaroid cover-photo"><img src="/aboutPhoto.jpeg" alt="Aadi Gorasia" fetchPriority="high" /><figcaption>Pune, India</figcaption></figure>
            <span className="paper-mark" aria-hidden="true">software, hardware & words</span>
          </div>
        </section>
        <section id="projects" className="paper-panel" style={{zIndex:2}}>
          <div className="page-surface paper-index">
            <div className="paper-heading"><h2>Selected work</h2><Link className="studio-link" to="/projects">All {PROJECTS.length} projects <Arrow /></Link></div>
            {featured.map(project => <Link className="paper-project" key={project.slug} to={`/projects/${project.slug}`}><h3>{project.title}<Arrow /></h3><p>{project.description}</p></Link>)}
          </div>
        </section>
        <section className="paper-panel" style={{zIndex:3}}>
          <div className="page-surface paper-workbench"><h2 className="paper-page-title">On the workbench.</h2><div className="workbench-pictures">
            <Link to="/projects/gesture-control-car"><figure className="polaroid"><img src="/gesturecontrolcar.png" alt="The gesture-controlled car and its controller" loading="lazy" /><figcaption>Gesture Control Car</figcaption></figure></Link>
            {pathfinding && <Link to={`/projects/${pathfinding.slug}`}><figure className="polaroid"><img src={pathfinding.coverImage} alt="A-star pathfinding visualizer showing a maze" loading="lazy" /><figcaption>A* Pathfinding Visualizer</figcaption></figure></Link>}
          </div></div>
        </section>
        <section id="work" className="paper-panel" style={{zIndex:4}}><div className="page-surface paper-workflow">
          <div className="studio-feature"><div><h2>Inside<br />JEEPrepAgent</h2><p>From scattered coursework to one practice PDF. A real run produced 60 questions across three subjects in 16 pages.</p><Link className="studio-link" to="/projects/jee-prep-agent">Read the workflow <Arrow /></Link></div><div className="studio-steps">
          <details><summary>Collect coursework</summary><p>Bring assignments, timetable entries, and textbook sources into a local index.</p></details>
          <details><summary>Plan the session</summary><p>Rank work around classes, test topics, and available study time.</p></details>
          <details><summary>Build the packet</summary><p>Check question regions and source matches before producing an iPad-ready PDF.</p></details>
          <details><summary>Review the work</summary><p>Separate handwriting observation, solving, and verification. Uncertain work stays ungraded.</p></details>
          </div></div>
        </div></section>
        <section className="paper-panel" style={{zIndex:5}}><div className="page-surface paper-writing"><h2>Build notes<br />& poetry.</h2><nav aria-label="Selected writing"><Link to="/blog/gestureControlCar">A Soldering Attempt <Arrow /></Link><a href="https://palerecrite.vercel.app/">Pale Recrite <Arrow /></a><Link to="/blog">All writing <Arrow /></Link></nav></div></section>
      </div>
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
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&amp;family=Fraunces:wght@400;500;600&amp;display=swap" />
      <style>{paperStyles}</style>
      <RouteScroll />
      <SiteHeader />
      <div className="studio-scroll-progress" aria-hidden="true" />
      <div className={pathname === "/" ? "studio-route notebook-route" : "studio-route paper-route"} key={pathname}>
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
