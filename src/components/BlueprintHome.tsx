import { memo, useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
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


const WORLD = { width: 3300, height: 2300 };
const positions: Record<string, [number, number]> = {
  story: [1550, 1000], "jee-study-hub": [2150, 940], sox: [2350, 350],
  aerodeck: [1530, 350], "jee-prep-agent": [900, 500],
  "a-star-path-finding": [300, 600], "shield-elasticity": [370, 1190],
  "gesture-control-car": [150, 1770], standardco: [850, 1660],
  "school-website": [1530, 1660], "clipboard-for-mac": [2210, 1590],
  "sox-engine": [2820, 430], jarvisos: [2830, 1190],
  friend: [910, 1080], writing: [850, 120],
};
const HOME: Point = { x:1870, y:1180 };
type MapItem = {
  id: string; title: string; category: string; summary: string; index: string;
  project?: Project; detail?: ReactNode;
};
const items: MapItem[] = [
  { id: "story", title: "Aadi Gorasia", category: "Personal / Story", index: "00",
    summary: "A student in Pune working across computer science, mechanical engineering, mathematics and literature.",
    detail: <><p>I started programming during lockdown. Making a computer do something unexpected became a habit of taking ideas apart and building them back into tools.</p><p>At school, Ultimate Tic-Tac-Toe led me into networking and search through SOX. My study routine led to JEEPrepAgent and later JEE Study Hub. In AERODECK, I explored mechanical constraints through a Fusion assembly.</p><p>I also write poetry, paying attention to the small details through which people experience a moment.</p></> },
  ...projects.map((p, i) => ({ id: p.slug, title: p.title, category: p.category, summary: p.description, index: number(i + 1), project: p })),
  { id: "friend", title: "A friend’s perspective", category: "Personal / Note", index: "13",
    summary: "A personal note from someone who knows me.",
    detail: <><blockquote>“Aadi is incredibly calm and patient. He’s a phenomenal listener and gives amazing advice. He’s one of the smartest people I’ve ever met, and he can make even the most boring thing interesting. He’s fun, kind, and respectful, and his sarcastic comments make every conversation funny. He’s the kind of person you can talk to about anything, from the silliest things to really deep topics.”</blockquote><p>— A friend</p></> },
  { id: "writing", title: "Build notes and poetry", category: "Writing / Notes", index: "14",
    summary: "I keep notes on experiments and write poetry alongside my engineering work.",
    detail: <><p><Link to="/blog/gestureControlCar">A Soldering Attempt ↗</Link></p><p><a href="https://palerecrite.vercel.app/">Pale Recrite ↗</a></p></> },
];

const connections: [string, string][] = [
  ["story","jee-study-hub"], ["story","aerodeck"], ["story","friend"], ["story","school-website"],
  ["jee-study-hub","sox"], ["sox","sox-engine"], ["jee-study-hub","clipboard-for-mac"],
  ["aerodeck","jee-prep-agent"], ["jee-prep-agent","a-star-path-finding"],
  ["friend","shield-elasticity"], ["shield-elasticity","gesture-control-car"],
  ["gesture-control-car","standardco"], ["friend","writing"], ["jee-study-hub","jarvisos"],
];

// Contour lines are part of the map surface and move with the sheets.
const terrain = [[370,320,1],[2860,1930,2],[1760,2160,3],[3220,810,4],[90,1060,5]].flatMap(([cx,cy,seed]) =>
  Array.from({ length:12 }, (_, ring) => {
    const radius = 55 + ring*27;
    const points = Array.from({ length:97 }, (_, i) => {
      const a = i/96 * Math.PI*2;
      const r = radius * (1 + .13*Math.sin(a*3+seed) + .08*Math.cos(a*5-seed));
      return `${(cx+Math.cos(a)*r*1.35).toFixed(1)},${(cy+Math.sin(a)*r*.8).toFixed(1)}`;
    });
    return <polyline key={seed+":"+ring} points={points.join(" ")}/>;
  })
);

const MapWorld = memo(function MapWorld({ onSelect, onFocusSheet }: { onSelect: (id: string) => void; onFocusSheet: (id: string) => void }) {
  return <>
    <svg className="map-terrain" viewBox="0 0 3300 2300" aria-hidden="true">{terrain}</svg>
    <svg className="map-compass" viewBox="0 0 120 140" aria-hidden="true">
      <text x="60" y="18" textAnchor="middle">N</text><circle cx="60" cy="75" r="42"/>
      <path d="M60 29l10 46-10 42-10-42zM14 75h92M60 24v103"/>
      <path d="M60 29v46H50z" fill="currentColor"/>
    </svg>
    <div className="map-coordinate map-coordinate-a">00 / NORTHWEST</div>
    <div className="map-coordinate map-coordinate-b">3300 / EAST</div>
    <div className="map-coordinate map-coordinate-c">2300 / SOUTH</div>
    <svg className="map-connections" viewBox="0 0 3300 2300" aria-hidden="true">
      {connections.map(([a,b]) => {
        const [ax,ay] = positions[a], [bx,by] = positions[b];
        const x1 = ax + 195, y1 = ay + 180, x2 = bx + 195, y2 = by + 180;
        const mid = (x1+x2)/2;
        return <g key={a+b}><path d={`M${x1} ${y1} C${mid} ${y1}, ${mid} ${y2}, ${x2} ${y2}`}/><circle cx={x2} cy={y2} r="5"/></g>;
      })}
    </svg>
    {items.map(item => {
      const [x,y] = positions[item.id];
      return <article className="map-sheet" key={item.id} style={{ left:x, top:y }} onFocus={e => { if (e.target.matches(":focus-visible")) onFocusSheet(item.id); }}>
        <div className="map-sheet-meta"><span>{item.category}</span><span>FIG. {item.index}</span></div>
        <h2>{item.title}</h2>
        {item.id === "story" && <img className="map-portrait" src="/aboutPhoto.jpeg" alt="" draggable={false}/>}
        {item.project && <div className="map-sketch" aria-hidden="true"><BlueprintSketch slug={item.id}/></div>}
        <p>{item.summary}</p>
        <button type="button" onClick={() => onSelect(item.id)} className="map-peel">Open sheet <span aria-hidden="true">↗</span></button>
      </article>;
    })}
  </>;
});

type Camera = { x: number; y: number; scale: number };
type Point = { x: number; y: number };
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

export default function BlueprintHome() {
  const viewport = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const cameraRef = useRef<Camera>({ x:0, y:0, scale:1 });
  const flight = useRef(0);
  const sizeRef = useRef({ width:0, height:0 });
  const pointers = useRef(new Map<number, Point>());
  const [camera, setCamera] = useState<Camera>(cameraRef.current);
  const [size, setSize] = useState(sizeRef.current);
  const [selected, setSelected] = useState<string | null>(null);
  const [indexOpen, setIndexOpen] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [visited, setVisited] = useState<string[]>([]);
  const active = items.find(item => item.id === selected);
  const reduce = useReducedMotion();

  const update = useCallback((next: Camera) => {
    const { width, height } = sizeRef.current;
    const scale = clamp(next.scale, .07, 1.6);
    // Keep some of the map visible even when panning beyond its edges.
    const x = clamp(next.x, Math.min(0, width - WORLD.width * scale) - width * .35, width * .35);
    const y = clamp(next.y, Math.min(0, height - WORLD.height * scale) - height * .35, height * .35);
    const value = { x, y, scale };
    cameraRef.current = value;
    setCamera(value);
  }, []);
  const stopFlight = useCallback(() => { cancelAnimationFrame(flight.current); flight.current = 0; }, []);
  const focusAt = useCallback((x: number, y: number, scale = .9, animate = false) => {
    stopFlight();
    const { width, height } = sizeRef.current;
    const target = { x: width/2 - x*scale, y: height/2 - y*scale, scale };
    if (!animate || matchMedia("(prefers-reduced-motion: reduce)").matches) { update(target); return; }
    const start = cameraRef.current, began = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now-began)/480), ease = 1-Math.pow(1-t,3);
      update({ x:start.x+(target.x-start.x)*ease, y:start.y+(target.y-start.y)*ease, scale:start.scale+(target.scale-start.scale)*ease });
      if (t < 1) flight.current = requestAnimationFrame(tick);
      else flight.current = 0;
    };
    flight.current = requestAnimationFrame(tick);
  }, [update, stopFlight]);
  const zoomAt = useCallback((factor: number, point?: Point) => {
    stopFlight();
    const c = cameraRef.current;
    const { width, height } = sizeRef.current;
    const p = point || { x: width/2, y: height/2 };
    const scale = clamp(c.scale * factor, .07, 1.6);
    update({ scale, x: p.x - (p.x-c.x)*scale/c.scale, y: p.y - (p.y-c.y)*scale/c.scale });
  }, [update, stopFlight]);
  const overview = useCallback(() => {
    const { width, height } = sizeRef.current;
    focusAt(WORLD.width/2, WORLD.height/2, Math.min(width/WORLD.width, height/WORLD.height)*.94, true);
  }, [focusAt]);

  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const resize = () => {
      const old = sizeRef.current, next = { width:el.clientWidth, height:el.clientHeight };
      if (!next.width || !next.height) return;
      sizeRef.current = next; setSize(next);
      if (!old.width) focusAt(HOME.x, HOME.y, next.width < 650 ? .8 : .82);
      else {
        const c = cameraRef.current;
        update({ ...c, x:c.x + (next.width-old.width)/2, y:c.y + (next.height-old.height)/2 });
      }
    };
    const observer = new ResizeObserver(resize);
    observer.observe(el); resize();
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      stopFlight();
      const rect = el.getBoundingClientRect();
      if (e.ctrlKey || e.metaKey) zoomAt(Math.exp(-e.deltaY*.009), { x:e.clientX-rect.left, y:e.clientY-rect.top });
      else {
        const c = cameraRef.current;
        const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? el.clientHeight : 1;
        update({ ...c, x:c.x - (e.shiftKey ? e.deltaY : e.deltaX)*unit, y:c.y - (e.shiftKey ? 0 : e.deltaY)*unit });
      }
    };
    el.addEventListener("wheel", wheel, { passive:false });
    return () => { observer.disconnect(); el.removeEventListener("wheel", wheel); stopFlight(); };
  }, [focusAt, update, zoomAt, stopFlight]);

  useEffect(() => {
    const el = dialog.current;
    if (selected && el && !el.open) el.showModal();
    if (!selected && el?.open) el.close();
  }, [selected]);
  const select = useCallback((id: string) => {
    setSelected(id);
    if (projects.some(p => p.slug === id)) setVisited(v => v.includes(id) ? v : [...v,id]);
  }, []);
  const focusSheet = useCallback((id: string) => {
    const [x,y] = positions[id], c = cameraRef.current, s = sizeRef.current;
    const left = c.x+x*c.scale, top = c.y+y*c.scale;
    if (left < 0 || top < 0 || left+390*c.scale > s.width || top+360*c.scale > s.height) focusAt(x+195,y+180,Math.max(c.scale,.8));
  }, [focusAt]);
  const jump = (id: string) => {
    const [x,y] = positions[id];
    focusAt(x+195, y+180, .9, true);
    setIndexOpen(false);
    viewport.current?.focus({ preventScroll:true });
  };
  const point = (e: ReactPointerEvent<HTMLDivElement>): Point => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x:e.clientX-r.left, y:e.clientY-r.top };
  };
  const down = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || (e.target as Element).closest("button,a")) return;
    stopFlight();
    pointers.current.set(e.pointerId, point(e));
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
  };
  const move = (e: ReactPointerEvent<HTMLDivElement>) => {
    const prev = pointers.current.get(e.pointerId);
    if (!prev) return;
    const next = point(e), c = cameraRef.current;
    if (pointers.current.size === 2) {
      const other = [...pointers.current.entries()].find(([id]) => id !== e.pointerId)?.[1];
      if (other) {
        const before = Math.hypot(prev.x-other.x, prev.y-other.y);
        const after = Math.hypot(next.x-other.x, next.y-other.y);
        const oldMid = { x:(prev.x+other.x)/2, y:(prev.y+other.y)/2 };
        const newMid = { x:(next.x+other.x)/2, y:(next.y+other.y)/2 };
        const scale = clamp(c.scale * (before > 1 ? after/before : 1), .07, 1.6);
        update({ scale, x:newMid.x-(oldMid.x-c.x)*scale/c.scale, y:newMid.y-(oldMid.y-c.y)*scale/c.scale });
      }
    } else update({ ...c, x:c.x+next.x-prev.x, y:c.y+next.y-prev.y });
    pointers.current.set(e.pointerId, next);
  };
  const end = (e: ReactPointerEvent<HTMLDivElement>) => {
    pointers.current.delete(e.pointerId);
    if (!pointers.current.size) setDragging(false);
  };
  const worldStyle = useMemo(() => ({ width:WORLD.width, height:WORLD.height,
    transform:`translate(${camera.x}px,${camera.y}px) scale(${camera.scale})` }), [camera]);
  return <main className="map-app" id="content">
    <div ref={viewport} className={`map-viewport${dragging ? " is-dragging" : ""}`} tabIndex={0}
      aria-label="Blueprint map. Drag to pan, use arrow keys to move, plus and minus to zoom."
      onPointerDown={down} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}
      onKeyDown={e => {
        if (e.target !== e.currentTarget) return;
        const c = cameraRef.current;
        const offsets: Record<string, Point> = { ArrowLeft:{x:80,y:0}, ArrowRight:{x:-80,y:0}, ArrowUp:{x:0,y:80}, ArrowDown:{x:0,y:-80} };
        if (offsets[e.key]) { e.preventDefault(); stopFlight(); update({ ...c, x:c.x+offsets[e.key].x, y:c.y+offsets[e.key].y }); }
        else if (e.key === "+" || e.key === "=") { e.preventDefault(); zoomAt(1.25); }
        else if (e.key === "-") { e.preventDefault(); zoomAt(.8); }
        else if (e.key === "Home") { e.preventDefault(); focusAt(HOME.x,HOME.y); }
      }}>
      <div className="map-world" style={worldStyle}><MapWorld onSelect={select} onFocusSheet={focusSheet}/></div>
    </div>
    <div className="map-topbar">
      <div className="map-title"><strong>Portfolio atlas</strong><span>Drag to explore · Scroll to pan</span></div>
      <button type="button" onClick={() => setIndexOpen(!indexOpen)} aria-expanded={indexOpen}>Index {indexOpen ? "−" : "+"}</button>
      {indexOpen && <nav className="map-index" aria-label="Map sheet index">
        {items.map(item => <button type="button" key={item.id} onClick={() => jump(item.id)}><span>{item.index} · {item.title}</span><span>↗</span></button>)}
      </nav>}
    </div>
    <div className="map-controls" aria-label="Map controls">
      <button type="button" onClick={() => zoomAt(.8)} aria-label="Zoom out">−</button>
      <span>{Math.round(camera.scale*100)}%</span>
      <button type="button" onClick={() => zoomAt(1.25)} aria-label="Zoom in">+</button>
      <button type="button" onClick={overview}>Fit map</button>
      <button type="button" onClick={() => focusAt(HOME.x,HOME.y,.9,true)}>Home</button>
    </div>
    <button type="button" className="map-minimap" aria-label="Jump to a location on the map" onClick={e => {
      if (!e.detail) { overview(); return; }
      const svg = e.currentTarget.querySelector("svg");
      if (!svg) return;
      const r = svg.getBoundingClientRect();
      focusAt((e.clientX-r.left)/r.width*WORLD.width, (e.clientY-r.top)/r.height*WORLD.height, Math.max(cameraRef.current.scale,.8), true);
    }}>
      <svg viewBox={`0 0 ${WORLD.width} ${WORLD.height}`} aria-hidden="true">
        {items.map(item => <rect key={item.id} x={positions[item.id][0]} y={positions[item.id][1]} width="390" height="360" fill="#9ac8e8"/>)}
        <rect x={-camera.x/camera.scale} y={-camera.y/camera.scale} width={size.width/camera.scale} height={size.height/camera.scale} fill="#b9e4ff22" stroke="#fff" strokeWidth="18"/>
      </svg>
      <span>Jump on map</span>
    </button>
    <div className="map-count">{visited.length}/{projects.length} projects opened</div>
    <dialog ref={dialog} className="map-dialog" aria-labelledby="map-dialog-title" onClose={() => setSelected(null)} onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
      {active && <div className={`map-dialog-sheet${reduce ? " no-peel" : ""}`}>
        <div className="map-sheet-meta"><span>{active.category}</span><span>FIG. {active.index}</span></div>
        <h2 id="map-dialog-title">{active.title}</h2><p>{active.summary}</p>
        {active.project ? <>
          <p className="map-status">{active.project.status} · {active.project.tech?.join(" / ")}</p>
          <h3>The challenge</h3><p>{active.project.challenge}</p>
          <h3>The approach</h3><p>{active.project.solution}</p>
          {active.project.takeaway && <><h3>What I learned</h3><p>{active.project.takeaway}</p></>}
          <Link to={`/projects/${active.id}`} onClick={() => dialog.current?.close()}>Open case study ↗</Link>
        </> : active.detail}
        <button type="button" className="map-close" onClick={() => dialog.current?.close()}>Fold back ×</button>
      </div>}
    </dialog>
  </main>;
}
