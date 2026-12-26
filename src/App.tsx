import { lazy, Suspense, useEffect } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import { PROJECTS } from "./lib/project-data";

import "./styles/edition.css";
import "./styles/desktop.css";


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
  return <header className="desktop-bar"><nav aria-label="Main navigation">
    <Link to="/" className="desktop-brand">Aadi Gorasia</Link>
    <Link to="/projects">Projects</Link><Link to="/blog">Writing</Link><Link to="/now">Now</Link>
    <Link to="/contact" className="desktop-contact">Contact</Link>
  </nav></header>;
}

function SiteFooter() {
  return <footer className="desktop-footer"><Link to="/">Aadi Gorasia</Link>
    <nav aria-label="Footer navigation"><Link to="/contact">Contact</Link>
      <a href="https://github.com/Aadi-Gorasia">GitHub</a>
      <Link to="/privacy-policy">Privacy</Link><Link to="/terms-and-conditions">Terms</Link>
    </nav>
  </footer>;
}

function HomePage() {
  return <main id="content" className="desktop-home">
    <section className="desktop-intro">
      <div className="window-title"><span className="window-close" aria-hidden="true"/><strong>About Aadi Gorasia</strong><span className="window-zoom" aria-hidden="true"/></div>
      <div className="intro-body">
        <figure><img src="/aboutPhoto.jpeg" alt="Aadi Gorasia" fetchPriority="high"/><figcaption>Aadi Gorasia · Pune, India</figcaption></figure>
        <div><p className="desktop-label">Personal portfolio</p>
          <h1>Curiosity, made tangible.</h1>
          <p className="intro-lead">I’m Aadi Gorasia, a student in Pune who builds software, explores mechanical engineering, and writes poetry.</p>
          <button className="desktop-button" onClick={() => document.getElementById("story")?.scrollIntoView()}>Read my story ↓</button>
        </div>
      </div>
    </section>
    <section id="story" className="reading-room">
      <p className="desktop-label">My story</p><h2>How I came to build things</h2>
      <p>I started programming during lockdown. What began as an attempt to make a computer do something interesting became a habit of taking ideas apart, working out how they function, and building a version I could use myself. I am drawn to the moment when an abstract idea becomes something another person can interact with.</p>
      <p>At school, a game of Ultimate Tic-Tac-Toe gave me a reason to think about software as a shared experience. I wanted to bring the game online, where two people could play in real time and explore the decisions behind each move. That became SOX, a project that took me from game rules into networking, search algorithms and the practical difficulties of keeping a multiplayer session alive.</p>
      <p>My own study routine raised a different question. Why should a student spend time searching through messages and textbook files before getting to the work itself? I built JEEPrepAgent to bring those sources together and assemble a practice packet. Its most useful lesson so far has been learning when the system should admit that it cannot confidently interpret a page.</p>
      <p>My interests also extend to physical systems. In AERODECK I explored a quadcopter assembly in Fusion, studying how the landing gear and battery could move within the frame. Working in CAD made the relationship between geometry, motion and practical assembly constraints much more immediate.</p>
      <p>I also write. Poetry gives me room to pay attention to small details and the ways people interpret an experience differently. I find that same attention useful when building software, where a confusing interaction can change how someone understands the whole system.</p>
    </section>
    <section id="projects" className="desktop-projects">
      <div className="window-title"><span className="window-close" aria-hidden="true"/><strong>Selected projects</strong><span className="window-zoom" aria-hidden="true"/></div>
      {featured.map(project => <article className="project-document" key={project.slug}>
        <p className="desktop-label">{project.category} · {project.status}</p>
        <h3>{project.title}</h3><p>{project.description}</p>
        <p>{project.challenge}</p><p>{project.solution}</p>
        {project.takeaway && <p>{project.takeaway}</p>}
        <Link className="desktop-button" to={`/projects/${project.slug}`}>Read the case study ↗</Link>
      </article>)}
      <Link className="desktop-button" to="/projects">Browse all {PROJECTS.length} projects ↗</Link>
    </section>
    <section className="reading-room"><p className="desktop-label">Writing</p><h2>Another way of paying attention</h2>
      <p>My writing explores observation, expectation and the gap between what people show and what they feel. In A Soldering Attempt I write about a hardware experiment with friends, including the moment we mistook a glowing LED for success.</p>
      <Link className="desktop-button" to="/blog/gestureControlCar">Read A Soldering Attempt ↗</Link>
      <a className="desktop-button" href="https://palerecrite.vercel.app/">Explore Pale Recrite ↗</a>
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
