import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PROJECTS, type Project } from "../lib/project-data";
import ProjectDiagram from "./ProjectDiagram";

const first = ["jee-study-hub", "sox", "aerodeck"];
const projects = [...PROJECTS].sort((a, b) => {
  const rank = (p: Project) => first.includes(p.slug) ? first.indexOf(p.slug) : first.length + PROJECTS.indexOf(p);
  return rank(a) - rank(b);
});
const number = (n: number) => String(n).padStart(2, "0");

const sketches: Record<string, ReactNode> = {
  "jee-prep-agent": <><path d="M70 45h70v100H70zM86 61h38m-38 12h38m-38 12h26M140 95h40l18 18h40"/><path d="M211 75h42v65h-42zM218 88h28m-28 10h28m-28 10h20"/></>,
  "a-star-path-finding": <><path d="M65 35h190v130H65z"/>{[1,2,3,4,5,6].map(n => <path key={n} d={`M${65+n*27} 35v130`}/>)}{[1,2,3,4].map(n => <path key={n} d={`M65 ${35+n*26}h190`}/>)}<path d="M78 150h54V98h54V46h55" strokeWidth="4"/></>,
  "gesture-control-car": <><path d="M75 122h170l-14-42h-95l-25 25H75zM135 80l20-23h50l22 23"/><circle cx="108" cy="132" r="15"/><circle cx="212" cy="132" r="15"/><path d="M145 105h45m-38-9v18m12-18v18m12-18v18"/></>,
  "standardco": <><rect x="55" y="35" width="210" height="130" rx="4"/><path d="M55 57h210M212 57v108M70 73h125v75H70zM220 78h33m-33 13h33m-33 13h25"/><path d="M102 92h53v34h-53z" strokeDasharray="4 3"/></>,
  "school-website": <><path d="M70 82l90-44 90 44zM83 88h154M90 91v52m23-52v52m35-52v52m24-52v52m35-52v52m23-52v52M76 145h168m-177 12h186"/></>,
  "clipboard-for-mac": <><rect x="108" y="41" width="107" height="123" rx="6"/><rect x="134" y="34" width="54" height="19" rx="4"/><path d="M126 74h70m-70 16h70m-70 16h45m-45 16h55"/><path d="M100 55H89v95h11"/></>,
  "sox-engine": <><path d="M160 35v34m0 31v25m0-25l-64 25m64-25l64 25"/>{[[160,35],[160,84],[96,140],[160,140],[224,140]].map(([x,y]) => <rect key={x+":"+y} x={x-17} y={y-14} width="34" height="28" rx="3"/>)}</>,
  "jarvisos": <><circle cx="160" cy="100" r="48"/><circle cx="160" cy="100" r="33" strokeDasharray="3 4"/><path d="M72 100h40m96 0h40M160 32v20m0 96v20M145 100h30m-15-15v30"/></>,
};

function BlueprintSketch({ slug }: { slug: string }) {
  if (!sketches[slug]) return <ProjectDiagram slug={slug} />;
  return <figure className="project-diagram">
    <svg viewBox="0 0 320 200" role="img" aria-label={`Concept schematic for ${slug}`}>
      <g fill="none" stroke="currentColor" strokeWidth="1.4">{sketches[slug]}</g>
    </svg>
    <figcaption>Concept schematic</figcaption>
  </figure>;
}

function Sheet({ id, index, category, title, summary, children, diagram, onOpen }: {
  id: string; index: string; category: string; title: string; summary: string;
  children: ReactNode; diagram?: string; onOpen: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const contentId = `sheet-content-${id}`;
  return (
    <article id={`sheet-${id}`} className="blueprint-sheet" data-sheet={id}>
      <span className="sheet-pin" aria-hidden="true" />
      <div className="sheet-topline"><span>{category}</span><span>FIG. {index}</span></div>
      <h2>{title}</h2>
      {diagram && <div className="sheet-diagram" aria-hidden="true"><BlueprintSketch slug={diagram} /></div>}
      <div className="sheet-body" id={contentId}>
        <AnimatePresence initial={false} mode="wait">
          {open ? (
            <motion.div key="detail" initial={reduce ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
              transition={{ duration: .34, ease: [.22, 1, .36, 1] }} style={{ overflow: "hidden" }}>
              <p>{summary}</p>{children}
            </motion.div>
          ) : (
            <motion.div key="cover" initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -34, rotateX: 65 }}
              transition={{ duration: .25, ease: "easeIn" }} style={{ transformOrigin: "top center" }}>
              <p>{summary}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <button className="sheet-peel" type="button" aria-expanded={open} aria-controls={contentId}
        onClick={() => { setOpen(!open); if (!open) onOpen(id); }}>
        <span>{open ? "Fold back" : "Peel to read"}</span>
        <span className="peel-corner" aria-hidden="true">{open ? "−" : "↗"}</span>
      </button>
    </article>
  );
}

export default function BlueprintHome() {
  const canvas = useRef<HTMLElement>(null);
  const direction = useRef<"up" | "down">("down");
  const [opened, setOpened] = useState<string[]>([]);
  const [indexOpen, setIndexOpen] = useState(false);
  const [active, setActive] = useState("story");
  const projectIds = new Set(projects.map(p => p.slug));

  useEffect(() => {
    const root = canvas.current;
    if (!root || !("IntersectionObserver" in window)) return;
    let lastY = window.scrollY;
    const scroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) > 1) direction.current = y < lastY ? "up" : "down";
      lastY = y;
    };
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const sheet = entry.target as HTMLElement;
        sheet.dataset.enter = direction.current;
        sheet.classList.add("sheet-seen");
        reveal.unobserve(sheet);
      }
    }, { threshold: .08 });
    const focus = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting);
      if (visible.length) setActive((visible[0].target as HTMLElement).dataset.sheet || "story");
    }, { rootMargin: "-25% 0px -55% 0px" });
    root.classList.add("blueprint-ready");
    root.querySelectorAll("[data-sheet]").forEach(el => { reveal.observe(el); focus.observe(el); });
    window.addEventListener("scroll", scroll, { passive: true });
    return () => { reveal.disconnect(); focus.disconnect(); window.removeEventListener("scroll", scroll); };
  }, []);

  const markOpened = (id: string) => setOpened(prev => prev.includes(id) ? prev : [...prev, id]);
  const jump = (id: string) => {
    setIndexOpen(false);
    document.getElementById(`sheet-${id}`)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
  };
  const indexItems = [{ slug: "story", title: "My story" }, ...projects, { slug: "friend", title: "A friend’s perspective" }, { slug: "writing", title: "Writing" }];
  return (
    <main ref={canvas} className="blueprint-canvas" id="content">
      <div className="blueprint-intro">
        <div className="blueprint-meta"><span>Portfolio / Field sheets</span><span>Pune, IN · 18° N</span></div>
        <h1>Aadi <em>Gorasia</em><span>.</span></h1>
        <p>A working atlas of software, mechanics, and things I write.</p>
        <div className="blueprint-meta"><span>↓ Scroll to explore</span><span>{number(projects.length)} projects</span></div>
      </div>
      <div className="blueprint-toolbar">
        <button type="button" onClick={() => setIndexOpen(!indexOpen)} aria-expanded={indexOpen} aria-controls="blueprint-index">
          {indexOpen ? "Close index" : "Sheet index"} <span aria-hidden="true">{indexOpen ? "−" : "+"}</span>
        </button>
        <span>{opened.filter(id => projectIds.has(id)).length}/{projects.length} projects opened</span>
        {indexOpen && <nav id="blueprint-index" className="blueprint-index" aria-label="Blueprint sheet index">
          {indexItems.map(item => <button type="button" key={item.slug} aria-current={active === item.slug ? "location" : undefined} onClick={() => jump(item.slug)}>{item.title} <span aria-hidden="true">↗</span></button>)}
        </nav>}
      </div>
      <div className="blueprint-route">
        <Sheet id="story" index="00" category="Personal / Story" title="From a question to a working system."
          summary="I’m Aadi Gorasia, a student in Pune. I work across computer science, mechanical engineering, mathematics and literature." onOpen={markOpened}>
          <p>I started programming during lockdown. Making a computer do something unexpected became a habit of taking ideas apart and building them back into tools.</p>
          <p>At school, Ultimate Tic-Tac-Toe led me into networking and search through SOX. My study routine led to JEEPrepAgent and later JEE Study Hub. In AERODECK, I explored mechanical constraints through a Fusion assembly.</p>
          <p>I also write poetry, paying attention to the small details through which people experience a moment.</p>
        </Sheet>
        {projects.map((p, i) => <Sheet key={p.slug} id={p.slug} index={number(i + 1)} category={p.category} title={p.title}
          summary={p.description} diagram={p.slug} onOpen={markOpened}>
          <p className="sheet-status">{p.status}{p.tech?.length ? ` · ${p.tech.join(" / ")}` : ""}</p>
          <h3>The challenge</h3><p>{p.challenge}</p>
          <h3>The approach</h3><p>{p.solution}</p>
          {p.takeaway && <><h3>What I learned</h3><p>{p.takeaway}</p></>}
          <Link className="sheet-link" to={`/projects/${p.slug}`}>Open case study ↗</Link>
        </Sheet>)}
        <Sheet id="friend" index={number(projects.length + 1)} category="Personal / Note" title="A friend’s perspective"
          summary="A personal note from someone who knows me." onOpen={markOpened}>
          <blockquote>“Aadi is incredibly calm and patient. He’s a phenomenal listener and gives amazing advice. He’s one of the smartest people I’ve ever met, and he can make even the most boring thing interesting. He’s fun, kind, and respectful, and his sarcastic comments make every conversation funny. He’s the kind of person you can talk to about anything, from the silliest things to really deep topics.”</blockquote>
          <p className="sheet-status">— A friend</p>
        </Sheet>
        <Sheet id="writing" index={number(projects.length + 2)} category="Writing / Notes" title="Build notes and poetry"
          summary="I keep notes on experiments and write poetry alongside my engineering work." onOpen={markOpened}>
          <p><Link className="sheet-link" to="/blog/gestureControlCar">A Soldering Attempt ↗</Link></p>
          <p><a className="sheet-link" href="https://palerecrite.vercel.app/">Pale Recrite ↗</a></p>
        </Sheet>
      </div>
      <div className="blueprint-end"><span>End of sheets</span><button type="button" onClick={() => window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}>Back to top ↑</button></div>
    </main>
  );
}
