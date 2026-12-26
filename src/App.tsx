import { lazy, Suspense, useEffect } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import { PROJECTS } from "./lib/project-data";

import "./styles/edition.css";
import "./styles/modern.css";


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
  return <header className="modern-header"><nav aria-label="Main navigation">
    <Link to="/" className="modern-brand">Aadi Gorasia<span>.</span></Link>
    {[[ "/projects", "Projects" ], [ "/blog", "Writing" ], [ "/now", "Now" ], [ "/contact", "Contact" ]].map(([path, label]) =>
      <Link key={path} to={path} aria-current={pathname === path ? "page" : undefined}>{label}</Link>)}
  </nav></header>;
}

function SiteFooter() {
  return <footer className="modern-footer"><Link to="/">Aadi Gorasia</Link>
    <nav aria-label="Footer navigation"><Link to="/contact">Contact</Link>
      <a href="https://github.com/Aadi-Gorasia">GitHub ↗</a>
      <Link to="/privacy-policy">Privacy</Link><Link to="/terms-and-conditions">Terms</Link>
    </nav>
  </footer>;
}

function HomePage() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".motion-section").forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return <main id="content" className="modern-home">
    <section className="modern-hero">
      <div className="hero-light" aria-hidden="true"/>
      <div className="modern-hero-content">
        <p className="modern-kicker">Aadi Gorasia · Pune, India</p>
        <h1>Curiosity in motion.</h1>
        <p className="modern-lead">I build software, explore mechanical systems, and write about what I notice along the way.</p>
        <div className="hero-actions">
          <button className="primary-action" onClick={() => document.getElementById("selected")?.scrollIntoView()}>Explore projects ↓</button>
          <button className="secondary-action" onClick={() => document.getElementById("story")?.scrollIntoView()}>My story ↗</button>
        </div>
      </div>
      <figure className="modern-portrait"><img src="/aboutPhoto.jpeg" alt="Aadi Gorasia in Pune" fetchPriority="high"/><figcaption>Aadi Gorasia</figcaption></figure>
    </section>
    <section id="story" className="modern-story motion-section">
      <p className="modern-kicker">My story</p>
      <h2>From a question to a working system.</h2>
      <div className="story-prose">
        <p>I started programming during lockdown. The pleasure of making a computer do something unexpected grew into a habit of taking ideas apart and building them back into tools I could use. I’m a student in Pune, and my interests now stretch across software, mathematics, mechanical engineering and writing.</p>
        <p>At school, a game of Ultimate Tic-Tac-Toe gave me a reason to think about software as a shared experience. I wanted to bring it online so that two people could play in real time and explore the decisions behind each move. That became SOX, a project that took me from game rules into networking, search algorithms and the practical difficulties of keeping a multiplayer session alive.</p>
        <p>My study routine raised a different question. Why should a student spend time searching through messages and textbook files before getting to the work itself? I built JEEPrepAgent to bring those sources together and assemble a practice packet. The project taught me to make uncertainty visible when the system cannot confidently interpret a page.</p>
        <p>In AERODECK, I explored a quadcopter assembly in Fusion, studying how the landing gear and battery could move within the frame. Writing gives me another way to pay attention to detail and to the way people interpret an experience.</p>
      </div>
    </section>
    <section id="selected" className="modern-projects">
      <header className="projects-heading motion-section"><p className="modern-kicker">Selected work</p><h2>Projects, in depth.</h2></header>
      {featured.map((project,index) => <article className={`product-stage stage-${index}`} key={project.slug}>
        <div className="product-visual" aria-hidden="true">
          {project.coverImage ? <img src={project.coverImage} alt="" loading="lazy"/> :
            <div className="product-form"><div className="form-ring"/><span>{project.title}</span></div>}
        </div>
        <div className="product-copy motion-section">
          <p className="modern-kicker">{project.category}</p>
          <h3>{project.title}</h3>
          <p className="product-lead">{project.description}</p>
          <p>{project.challenge}</p><p>{project.solution}</p>
          {project.takeaway && <p>{project.takeaway}</p>}
          <Link className="primary-action" to={`/projects/${project.slug}`}>Read case study ↗</Link>
        </div>
      </article>)}
      <div className="all-project-link"><Link className="secondary-action" to="/projects">All {PROJECTS.length} projects ↗</Link></div>
    </section>
    <section className="modern-story motion-section"><p className="modern-kicker">Writing</p>
      <h2>Another way of paying attention.</h2>
      <div className="story-prose"><p>My writing explores observation, expectation and the gap between what people show and what they feel. In A Soldering Attempt I write about a hardware experiment with friends, including the moment we mistook a glowing LED for success.</p></div>
      <Link className="primary-action" to="/blog/gestureControlCar">Read A Soldering Attempt ↗</Link>
      <a className="secondary-action" href="https://palerecrite.vercel.app/">Explore Pale Recrite ↗</a>
    </section>
  </main>;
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
