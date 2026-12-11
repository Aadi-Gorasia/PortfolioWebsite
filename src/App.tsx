import { Link, Routes, Route, useLocation } from "react-router-dom";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { MotionConfig, useReducedMotion } from "framer-motion";

import Navbar from "./components/Navbar";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import DesktopCursor from "./components/DesktopCursor";
import { PROJECTS } from "./lib/project-data";

// Pages
const BlogListing = lazy(() => import("./pages/BlogListing"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const Projects = lazy(() => import("./pages/Projects"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Now = lazy(() => import("./pages/Now"));
const LegalPage = lazy(() => import("./pages/LegalPage"));

/* ===============================
   SYSTEM UTILITY: SCROLL RESET
================================ */
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  }, [pathname]);

  return null;
}

/* ===============================
   HOME PAGE (LOGIC)
================================ */
const featuredSlugs = ["jee-prep-agent", "sox", "aerodeck", "standardco", "school-website", "a-star-path-finding"];
const featured = featuredSlugs.flatMap((slug) => PROJECTS.filter((project) => project.slug === slug));
const tones = ["#c9f36b", "#ff9b6e", "#b4b0ed", "#ebd292", "#9fd8c6", "#e9aaca"];

function ParticlePortrait() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const width = 360;
    const height = 440;
    canvas.width = width;
    canvas.height = height;
    const photo = new Image();
    const pointer = { x: -200, y: -200, strength: 0 };
    let active = false;
    let frame = 0;
    let points: { x: number; y: number; color: string; size: number }[] = [];

    function render(time: number) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      pointer.strength += ((active ? 1 : 0) - pointer.strength) * 0.12;
      for (const { x, y, color, size } of points) {
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const distance = Math.hypot(dx, dy);
        const ripple = Math.max(0, 1 - distance / 105) * pointer.strength;
        const offset = ripple * (20 + 7 * Math.sin(distance * 0.12 - time * 0.009));
        const divisor = Math.max(distance, 1);
        ctx.fillStyle = color;
        ctx.fillRect(x + dx / divisor * offset, y + dy / divisor * offset, size, size);
      }
      frame = active || pointer.strength > 0.01 ? requestAnimationFrame(render) : 0;
    }

    photo.onload = () => {
      const scale = Math.max(width / photo.width, height / photo.height);
      const w = photo.width * scale;
      const h = photo.height * scale;
      ctx.drawImage(photo, (width - w) * 0.72, (height - h) / 2, w, h);
      const { data } = ctx.getImageData(0, 0, width, height);
      for (let y = 2; y < height; y += 4) {
        for (let x = 2; x < width; x += 4) {
          const i = (y * width + x) * 4;
          const light = (data[i] * 0.2126 + data[i + 1] * 0.7152 + data[i + 2] * 0.0722) / 255;
          if (light < 0.075) continue;
          const value = Math.round(80 + light * 175);
          points.push({ x, y, size: 1.1 + light * 2.9, color: `rgb(${value * 0.86} ${value} ${value * 0.67})` });
        }
      }
      render(0);
      canvas.style.opacity = "1";
    };

    const move = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = (event.clientX - box.left) * width / box.width;
      pointer.y = (event.clientY - box.top) * height / box.height;
      active = true;
      if (!frame && points.length) frame = requestAnimationFrame(render);
    };
    const leave = () => { active = false; };
    photo.src = "/aboutPhoto.jpeg";
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      photo.onload = null;
      points = [];
      canvas.style.opacity = "0";
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, [reduceMotion]);

  return (
    <figure className="relative isolate mx-auto aspect-[9/11] w-full max-w-[470px] overflow-hidden rounded-t-[48%] border border-[#b5cf94]/35 bg-[#212820]">
      <img src="/aboutPhoto.jpeg" alt="Aadi Gorasia" fetchPriority="high" className="absolute inset-0 size-full object-cover object-[72%_center] opacity-70 grayscale" />
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full bg-[#141915] opacity-0" />
    </figure>
  );
}

function ProjectArt({ slug, title }: { slug: string; title: string }) {
  const art = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={art}
      aria-hidden="true"
      className="relative grid h-full min-h-32 place-items-center overflow-hidden bg-[#181f1a] text-[#d5edac]"
      onPointerMove={({ clientX, clientY, pointerType }) => {
        if (pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const bounds = art.current?.getBoundingClientRect();
        if (!bounds) return;
        art.current?.style.setProperty("--x", `${(clientX - bounds.left) / bounds.width * 100}%`);
        art.current?.style.setProperty("--y", `${(clientY - bounds.top) / bounds.height * 100}%`);
      }}
    >
      <div className="absolute inset-0 opacity-70" style={{ background: "radial-gradient(ellipse at var(--x, 64%) var(--y, 34%), #6b9d49 0%, transparent 55%), repeating-radial-gradient(ellipse at var(--x, 64%) var(--y, 34%), transparent 0 7px, #c9f36b55 8px 9px, transparent 10px 15px)" }} />
      {slug === "sox" ? (
        <div className="relative grid grid-cols-3 gap-1.5 rotate-[-10deg] bg-[#151a15]/80 p-2">
          {["×", "", "○", "○", "×", "", "", "○", "×"].map((mark, i) => <span key={i} className="grid size-7 place-items-center border border-current/35 text-xl sm:size-10">{mark}</span>)}
        </div>
      ) : <span className="relative max-w-[90%] bg-[#141915]/80 px-4 py-2 text-center font-mono text-base font-bold tracking-tight">{title}</span>}
    </div>
  );
}

function SpiralGallery() {
  const [active, setActive] = useState(0);
  const project = featured[active];
  const move = (direction: number) => setActive((index) => (index + direction + featured.length) % featured.length);

  return (
    <section id="projects" className="scroll-mt-8 border-y border-[#bac9ae]/20 bg-[#202620] px-5 py-14 sm:px-10 md:py-24">
      <div className="mx-auto max-w-7xl">
        <header className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-[clamp(2.8rem,8vw,6.5rem)] font-semibold leading-none tracking-[-0.075em]">Selected work</h2>
          <Link to="/projects" className="inline-flex min-h-11 items-center gap-2 border-b border-[#c9f36b]/60 text-sm text-[#c9f36b]">All {PROJECTS.length} projects ↗</Link>
        </header>
        <div className="grid items-center gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="relative isolate h-[265px] overflow-hidden sm:h-[380px]" style={{ perspective: "950px" }}>
            {featured.map((item, index) => {
              const offset = (index - active + featured.length + 2) % featured.length - 2;
              const selected = index === active;
              return (
                <button
                  key={item.slug}
                  type="button"
                  aria-label={`Show ${item.title}`}
                  aria-pressed={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(index)}
                  className="absolute left-1/2 top-1/2 h-[64%] w-[58%] overflow-hidden border text-left shadow-2xl transition-[transform,opacity] duration-500 motion-reduce:transition-none sm:w-[54%]"
                  style={{
                    zIndex: 10 - Math.abs(offset),
                    transform: `translate(-50%, -50%) translate3d(${offset * 39}%, ${offset * 15}%, ${-Math.abs(offset) * 130}px) rotateY(${offset * -20}deg) rotateZ(${offset * 8}deg)`,
                    opacity: selected ? 1 : 0.45,
                    borderColor: tones[index],
                  }}
                >
                  <ProjectArt slug={item.slug} title={item.title} />
                </button>
              );
            })}
          </div>
          <div className="min-w-0 border-t border-[#bac9ae]/25 pt-5 lg:pl-6">
            <div className="flex items-center gap-3" aria-label="Gallery controls">
              <button type="button" aria-label="Previous project" onClick={() => move(-1)} className="size-11 border border-[#bac9ae]/40 text-lg hover:border-[#c9f36b]">←</button>
              <button type="button" aria-label="Next project" onClick={() => move(1)} className="size-11 border border-[#bac9ae]/40 text-lg hover:border-[#c9f36b]">→</button>
              <span className="font-mono text-xs text-[#b9c5b0]">{active + 1} / {featured.length}</span>
            </div>
            <div aria-live="polite" className="mt-5">
              <p className="font-mono text-xs uppercase tracking-widest" style={{ color: tones[active] }}>{project.category}</p>
              <h3 className="mt-2 text-3xl font-semibold tracking-tight sm:text-5xl">{project.title}</h3>
              <p className="mt-3 max-w-lg leading-relaxed text-[#c0cabc]">{project.description}</p>
            </div>
            <Link to={`/projects/${project.slug}`} className="mt-4 inline-flex min-h-11 items-center gap-2 bg-[#c9f36b] px-4 text-sm font-semibold text-[#141914]">Read case study ↗</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function ExplodedWorkflow() {
  const [exploded, setExploded] = useState(true);
  const layers = [
    ["Inputs", "Telegram coursework, timetable and textbook index"],
    ["Planning", "Local Ollama ranks work against classes and exams"],
    ["Practice packet", "Verified question crops and space to write on iPad"],
    ["Review", "Separate reading, solving and verification steps"],
  ];

  return (
    <section id="work" className="scroll-mt-8 px-5 py-16 sm:px-10 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-[#c9f36b]">Study automation</p>
          <h2 className="text-[clamp(2.7rem,7vw,5.7rem)] font-semibold leading-[0.93] tracking-[-0.075em]">Inside<br />JEEPrepAgent</h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-[#c0cabc]">From scattered coursework to one practice PDF. A real run produced 60 questions across three subjects in 16 pages.</p>
          <Link to="/projects/jee-prep-agent" className="mt-5 inline-flex min-h-11 items-center border-b border-[#c9f36b]/60 text-sm text-[#c9f36b]">Read the workflow ↗</Link>
        </div>
        <div className="border border-[#bac9ae]/20 bg-[#202620] p-4 sm:p-6">
          <button type="button" aria-expanded={exploded} aria-controls="workflow-layers" onClick={() => setExploded(!exploded)} className="mb-4 inline-flex min-h-11 items-center border border-[#bac9ae]/40 px-3 text-sm text-[#c9f36b]">
            {exploded ? "Assemble workflow −" : "Explode workflow +"}
          </button>
          <ol id="workflow-layers" className={`grid transition-[gap] duration-500 motion-reduce:transition-none ${exploded ? "gap-3" : "gap-0"}`}>
            {layers.map(([title, description], index) => (
              <li key={title} className="relative border border-[#bac9ae]/30 bg-[#2c3529] px-4 py-3 transition-transform duration-500 motion-reduce:transition-none" style={{
                transform: exploded && index % 2 ? "translateX(5px)" : undefined,
                borderLeftColor: tones[index],
                borderLeftWidth: 3,
              }}>
                <h3 className="text-sm font-semibold">{title}</h3>
                {exploded && <p className="mt-1 text-sm text-[#c0cabc]">{description}</p>}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  const scroll = (id: string) => document.getElementById(id)?.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
  });

  return (
    <main id="home" className="min-h-screen bg-[#171c17] text-[#edf0e6] selection:bg-[#c9f36b] selection:text-[#141914]">
      <nav aria-label="Portfolio" className="mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-x-5 border-b border-[#bac9ae]/20 px-5 py-3 sm:px-10">
        <Link to="/" className="inline-flex min-h-11 items-center font-mono text-sm font-semibold text-[#c9f36b]">Aadi Gorasia</Link>
        <div className="flex flex-wrap items-center gap-x-5 text-sm">
          <button type="button" onClick={() => scroll("projects")} className="min-h-11 hover:text-[#c9f36b]">Work</button>
          <Link to="/now" className="inline-flex min-h-11 items-center hover:text-[#c9f36b]">Now</Link>
          <Link to="/blog" className="inline-flex min-h-11 items-center hover:text-[#c9f36b]">Writing</Link>
          <button type="button" onClick={() => scroll("contact")} className="min-h-11 hover:text-[#c9f36b]">Contact</button>
        </div>
      </nav>
      <section id="about" className="mx-auto grid max-w-[1480px] items-center gap-9 px-5 py-12 sm:px-10 md:grid-cols-[1.2fr_0.8fr] md:py-20">
        <div>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-[#c9f36b]">Pune, India</p>
          <h1 className="text-[clamp(3.6rem,10vw,10.5rem)] font-semibold leading-[0.78] tracking-[-0.09em]">Aadi<br /><span className="font-serif font-medium italic text-[#c9f36b]">Gorasia</span></h1>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-[#c0cabc]">I build multiplayer games, study tools that run on my Mac, and mechanical assemblies in Fusion. I also write poetry.</p>
          <button type="button" onClick={() => scroll("projects")} className="mt-6 min-h-12 bg-[#c9f36b] px-5 text-sm font-semibold text-[#141914] hover:bg-[#e0ffa1]">Explore selected work ↓</button>
        </div>
        <ParticlePortrait />
      </section>
      <SpiralGallery />
      <ExplodedWorkflow />
      <section id="editorial" className="border-y border-[#bac9ae]/20 bg-[#202620] px-5 py-12 sm:px-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-5">
          <h2 className="text-4xl font-semibold tracking-tight">Build notes and poetry</h2>
          <div className="flex flex-wrap gap-5 text-sm text-[#c9f36b]">
            <Link to="/blog/gestureControlCar" className="inline-flex min-h-11 items-center border-b border-[#c9f36b]/50">A Soldering Attempt ↗</Link>
            <a href="https://palerecrite.vercel.app/" className="inline-flex min-h-11 items-center border-b border-[#c9f36b]/50">Pale Recrite ↗</a>
          </div>
        </div>
      </section>
      <Contact />
      <Footer />
    </main>
  );
}

/* ===============================
   ROOT APP WRAPPER
================================ */
function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const hideNavbarRoutes = ["/blog", "/projects"];
  const shouldHideNavbar = hideNavbarRoutes.some((route) =>
    location.pathname.startsWith(route)
  );

  return (
    <>
      <ScrollToTop />
      {location.pathname !== "/" && <DesktopCursor />}
      {!shouldHideNavbar && location.pathname !== "/" && (
        <Navbar />
      )}
      <Suspense fallback={<div className="min-h-screen bg-[#050505]" />}>
        {children}
      </Suspense>
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/blog" element={<BlogListing />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/now" element={<Now />} />
          <Route path="/privacy-policy" element={<LegalPage page="privacy" />} />
          <Route path="/terms-and-conditions" element={<LegalPage page="terms" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </MotionConfig>
  );
}