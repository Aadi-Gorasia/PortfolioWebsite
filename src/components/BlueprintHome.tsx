import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";

import { PROJECTS, type Project } from "../lib/project-data";
import ProjectDiagram from "./ProjectDiagram";

const first = ["jee-study-hub", "sox", "aerodeck"];
const projects = [...PROJECTS].sort((a, b) => {
  const rank = (p: Project) => first.includes(p.slug) ? first.indexOf(p.slug) : first.length + PROJECTS.indexOf(p);
  return rank(a) - rank(b);
});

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




type Entry = { id: string; title: string; category: string; summary: string; project?: Project };
const entries: Entry[] = [
  { id:"story", title:"Aadi Gorasia", category:"Personal / Story", summary:"I’m Aadi Gorasia, a student in Pune, India. My interests sit between computer science, mechanical engineering, mathematics and literature. I like projects that begin with a practical question and give me a reason to learn something I could not do before. I started programming during lockdown. Making a computer do something unexpected became a habit of taking ideas apart and building them back into tools. At school, Ultimate Tic-Tac-Toe led me into networking and search through SOX. My study routine led to JEEPrepAgent and later JEE Study Hub. In AERODECK, I explored mechanical constraints through a Fusion assembly. I also write poetry, paying attention to the small details through which people experience a moment." },
  ...projects.map(p => ({ id:p.slug, title:p.title, category:p.category, summary:p.description, project:p })),
  { id:"friend", title:"A friend’s perspective", category:"Personal / Note", summary:"Aadi is incredibly calm and patient. He’s a phenomenal listener and gives amazing advice. He’s one of the smartest people I’ve ever met, and he can make even the most boring thing interesting. He’s fun, kind, and respectful, and his sarcastic comments make every conversation funny. He’s the kind of person you can talk to about anything, from the silliest things to really deep topics. — A friend" },
  { id:"writing", title:"Build notes and poetry", category:"Writing / Notes", summary:"I keep notes on experiments and write poetry alongside my engineering work. A Soldering Attempt documents a hardware experiment with friends. Pale Recrite is a home for poetry." },
];
const glyphs: Record<string,string> = {
  A:"M3 87 L30 3 L57 87 M13 59 H47",
  D:"M5 87 V3 H32 L55 23 V67 L32 87 Z",
  I:"M8 3 H52 M30 3 V87 M8 87 H52",
  G:"M55 20 L42 3 H18 L5 18 V72 L18 87 H43 L55 75 V48 H32",
  O:"M18 3 H42 L55 18 V72 L42 87 H18 L5 72 V18 Z",
  R:"M5 87 V3 H38 L55 18 V36 L38 49 H5 M32 49 L57 87",
  S:"M55 16 L42 3 H18 L5 16 V34 L18 45 H42 L55 58 V74 L42 87 H18 L5 74",
};
const nameLetters = "AADI GORASIA".split("");
let letterX = 0;
const letterPaths = nameLetters.map((letter, i) => {
  const x = letterX;
  letterX += letter === " " ? 40 : 74;
  return { letter, x, i };
});
const clamp = (n:number, min:number, max:number) => Math.max(min, Math.min(max,n));
type Point = { x:number; y:number };

function DraftName() {
  return <svg className="draft-name" viewBox={"0 0 " + letterX + " 100"} role="img" aria-label="Aadi Gorasia">
    {letterPaths.filter(g => glyphs[g.letter]).map(g => <path key={g.i} d={glyphs[g.letter]} transform={"translate(" + g.x + " 4)"} pathLength="1" style={{ animationDelay:(g.i*.085) + "s" }}/>)}
  </svg>;
}

function entryText(entry: Entry) {
  const p = entry.project;
  return p ? [
    { label:"Overview", text:p.description },
    { label:"Challenge", text:p.challenge },
    { label:"Approach", text:p.solution },
    ...(p.takeaway ? [{ label:"Reflection", text:p.takeaway }] : []),
  ] : [{ label:"", text:entry.summary }];
}

const SheetArtwork = memo(function SheetArtwork({ mobile, interactive, onRead, fonts }: { mobile:boolean; interactive:boolean; onRead:(id:string)=>void; fonts:number[] }) {
  const columns = mobile ? 3 : 5;
  const width = mobile ? 900 : 1600, height = mobile ? 1400 : 1000;
  const margin = mobile ? 24 : 32, gap = mobile ? 12 : 14, top = mobile ? 88 : 90, bottom = 30;
  const rows = Math.ceil(entries.length / columns);
  const cellWidth = (width - margin*2 - gap*(columns-1))/columns;
  const cellHeight = (height-top-bottom-gap*(rows-1))/rows;
  return <div className="draft-art" style={{width,height}} aria-hidden={!interactive || undefined}>
    <div className="draft-heading">
      <div><span>AG / Personal archive</span><strong>Aadi Gorasia</strong></div>
      <div className="draft-heading-right"><span>Portfolio drawing</span><span>Pune, India · Sheet 01</span></div>
    </div>
    {entries.map((entry,i) => {
      const x = margin + (i%columns)*(cellWidth+gap);
      const y = top + Math.floor(i/columns)*(cellHeight+gap);
      return <article className="draft-cell" key={entry.id} style={{left:x,top:y,width:cellWidth,height:cellHeight}}>
        <div className="draft-cell-meta"><span>{entry.category}</span><span>{String(i+1).padStart(2,"0")}</span></div>
        <div className="draft-cell-title">
          <h2>{entry.title}</h2>
          {entry.project && <div className="draft-mini" aria-hidden="true"><BlueprintSketch slug={entry.id}/></div>}
        </div>
        <div className="draft-cell-body">
          <div className="draft-text" style={{fontSize:fonts[i] || 10}}>
            {entryText(entry).map(part => <p key={part.label}>{part.label && <b>{part.label} / </b>}{part.text}</p>)}
          </div>
        </div>
        {interactive && <button className="draft-cell-hit" type="button" aria-label={"Read " + entry.title} onClick={() => onRead(entry.id)}/>}
      </article>;
    })}
    <div className="draft-footer"><span>AG · Portfolio archive</span><span>Drawing 01 / 01</span></div>
  </div>;
});

export default function BlueprintHome() {
  const stage = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const art = useRef<HTMLDivElement>(null);
  const [size,setSize] = useState({width:0,height:0});
  const [phase,setPhase] = useState<"cover"|"peeling"|"open">("cover");
  const [peel,setPeel] = useState(0);
  const peelStart = useRef<Point|null>(null);
  const [lens,setLens] = useState<Point|null>(null);
  const [zoom,setZoom] = useState(() => window.innerWidth < 700 ? 4.5 : 3);
  const [fonts,setFonts] = useState<number[]>([]);
  const [selected,setSelected] = useState<string|null>(null);
  const [touchMode,setTouchMode] = useState(false);
  const touches = useRef(new Map<number,Point>());
  const touchStart = useRef<Point|null>(null);
  const moved = useRef(false);
  const lastTouch = useRef(0);
  const active = entries.find(e => e.id === selected);
  const mobile = size.width < 700;
  const design = mobile ? {width:900,height:1400} : {width:1600,height:1000};
  const fit = Math.min((size.width-24)/design.width,(size.height-24)/design.height);
  const scale = Math.max(.01,fit);
  const sheet = { left:(size.width-design.width*scale)/2, top:(size.height-design.height*scale)/2,
    width:design.width*scale, height:design.height*scale };
  const radius = Math.min(mobile ? 102 : 145, (size.width-12)/2, (size.height-12)/2);
  const magnification = zoom;

  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const resize = () => setSize({width:el.clientWidth,height:el.clientHeight});
    const observer = new ResizeObserver(resize);
    observer.observe(el); resize();
    return () => observer.disconnect();
  }, []);
  useLayoutEffect(() => {
    if (!art.current || !size.width) return;
    // Fit the complete text of each entry inside its measured drawing cell.
    const fitted: number[] = [];
    art.current.querySelectorAll<HTMLElement>(".draft-cell-body").forEach(body => {
      const text = body.querySelector<HTMLElement>(".draft-text");
      if (!text) { fitted.push(10); return; }
      let font = 10;
      text.style.fontSize = font + "px";
      while (text.scrollHeight > body.clientHeight - 4 && font > 5.5) {
        font -= .25;
        text.style.fontSize = font + "px";
      }
      fitted.push(font);
    });
    setFonts(fitted);
  }, [size.width, mobile]);
  useEffect(() => {
    if (phase !== "peeling") return;
    const timer = window.setTimeout(() => setPhase("open"), matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 800);
    return () => window.clearTimeout(timer);
  }, [phase]);
  useEffect(() => {
    const el = dialog.current;
    if (selected && el && !el.open) el.showModal();
    if (!selected && el?.open) el.close();
  }, [selected]);

  const read = useCallback((id:string) => { setLens(null); setSelected(id); }, []);
  const local = (e:ReactPointerEvent<HTMLDivElement>):Point => {
    const r = e.currentTarget.getBoundingClientRect();
    return {x:e.clientX-r.left,y:e.clientY-r.top};
  };
  const inside = (p:Point) => p.x >= sheet.left && p.x <= sheet.left+sheet.width && p.y >= sheet.top && p.y <= sheet.top+sheet.height;
  const hit = (p:Point) => {
    if (!inside(p)) return undefined;
    const el = art.current?.getBoundingClientRect();
    if (!el) return undefined;
    const x = (p.x-sheet.left)/scale, y = (p.y-sheet.top)/scale;
    const columns = mobile ? 3 : 5, margin = mobile ? 24 : 32, gap = mobile ? 12 : 14, top = mobile ? 88 : 90;
    const cw = (design.width-2*margin-gap*(columns-1))/columns;
    const rows = Math.ceil(entries.length/columns), ch = (design.height-top-30-gap*(rows-1))/rows;
    const col = Math.floor((x-margin)/(cw+gap)), row = Math.floor((y-top)/(ch+gap));
    if (col < 0 || col >= columns || row < 0 || row >= rows) return undefined;
    return entries[row*columns+col]?.id;
  };
  const finishPeel = () => { setPeel(1); setPhase("peeling"); };
  const down = (e:ReactPointerEvent<HTMLDivElement>) => {
    if (phase !== "open" || e.pointerType === "mouse") return;
    const p = local(e);
    lastTouch.current = performance.now();
    setTouchMode(true);
    touches.current.set(e.pointerId,p);
    if (touches.current.size === 1) { touchStart.current = p; moved.current = false; }
    else moved.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    if (inside(p)) setLens(p);
  };
  const move = (e:ReactPointerEvent<HTMLDivElement>) => {
    if (phase !== "open") return;
    const p = local(e);
    if (e.pointerType === "mouse") { setTouchMode(false); setLens(inside(p) ? p : null); return; }
    const prev = touches.current.get(e.pointerId);
    if (!prev) return;
    if (touchStart.current && Math.hypot(p.x-touchStart.current.x,p.y-touchStart.current.y)>8) moved.current = true;
    if (touches.current.size === 2) {
      const other = [...touches.current.entries()].find(([id]) => id !== e.pointerId)?.[1];
      if (other) {
        const before = Math.hypot(prev.x-other.x,prev.y-other.y), after = Math.hypot(p.x-other.x,p.y-other.y);
        if (before > 4) setZoom(z => clamp(z*after/before,2,8));
        const mid = {x:(p.x+other.x)/2,y:(p.y+other.y)/2};
        if (inside(mid)) setLens(mid);
      }
    } else if (inside(p)) setLens(p);
    touches.current.set(e.pointerId,p);
  };
  const up = (e:ReactPointerEvent<HTMLDivElement>) => {
    if (!touches.current.has(e.pointerId)) return;
    lastTouch.current = performance.now();
    if (e.type === "pointerup" && !moved.current && touchStart.current && inside(touchStart.current)) {
      const id = hit(touchStart.current);
      if (id) setLens(touchStart.current);
    }
    touches.current.delete(e.pointerId);
    if (!touches.current.size) touchStart.current = null;
  };
  const lensCenter = lens ? {x:clamp(lens.x,radius+2,size.width-radius-2),y:clamp(lens.y,radius+2,size.height-radius-2)} : null;
  const lensEntry = lens ? hit(lens) : undefined;
  const artStyle = useMemo(() => ({ width:design.width,height:design.height }), [design.width,design.height]);

  return <main className="draft-experience" id="content">
    <div className="draft-toolbar">
      <span className="draft-toolbar-title">Engineering archive <i> / 01</i></span>
      {phase === "open" ? <div className="draft-tools">
        <button type="button" onClick={() => setZoom(z => clamp(z-.5,2,8))} aria-label="Decrease magnification">−</button>
        <span>{magnification.toFixed(1)}×</span>
        <button type="button" onClick={() => setZoom(z => clamp(z+.5,2,8))} aria-label="Increase magnification">+</button>
        {lensEntry && touchMode && <button type="button" onClick={() => read(lensEntry)}>Read region ↗</button>}
        <button type="button" onClick={() => setLens(null)}>Overview</button>
      </div> : <button type="button" onClick={finishPeel} disabled={phase === "peeling"}>Peel name ↗</button>}
    </div>
    <div className="draft-stage" ref={stage} onPointerDown={down} onPointerMove={move} onPointerUp={up}
      onClickCapture={e => { if (e.detail && performance.now()-lastTouch.current < 700) { e.preventDefault(); e.stopPropagation(); } }}
      onPointerCancel={up} onPointerLeave={e => { if (e.pointerType === "mouse") setLens(null); }}>
      {size.width > 0 && <div className="draft-sheet-frame" style={{left:sheet.left,top:sheet.top,width:sheet.width,height:sheet.height}}>
        <div className="draft-base" ref={art} style={{...artStyle,transform:"scale(" + scale + ")"}} inert={phase !== "open"}>
          <SheetArtwork mobile={mobile} interactive onRead={read} fonts={fonts}/>
        </div>
        {phase !== "open" && <div className={"draft-cover" + (phase === "peeling" ? " is-peeling" : "")}
          style={{...artStyle,transform:"scale(" + scale + ") perspective(1800px) rotateY(" + (phase === "peeling" ? -88 : -peel*70) + "deg) translateX(" + (phase === "peeling" ? -100 : -peel*35) + "%)"}}
          onPointerDown={e => {
            if (phase !== "cover") return;
            peelStart.current = {x:e.clientX,y:e.clientY}; e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={e => {
            if (!peelStart.current) return;
            setPeel(clamp((peelStart.current.x-e.clientX+(e.clientY-peelStart.current.y)*.25)/Math.max(sheet.width*.7,1),0,.95));
          }}
          onPointerUp={() => { if (peel > .2) finishPeel(); else setPeel(0); peelStart.current=null; }}
          onPointerCancel={() => { peelStart.current=null; setPeel(0); }}>
          <div className="cover-mark"><span>AG / Engineering archive</span><span>Drawing 01</span></div>
          <DraftName/>
          <div className="cover-dimension" aria-hidden="true"><span>AG / 01</span></div>
          <div className="cover-caption">Drag the corner to peel</div>
          <div className="cover-fold" aria-hidden="true"/>
        </div>}
      </div>}
      {phase === "open" && lens && lensCenter && <div className="draft-lens" aria-hidden="true"
        style={{left:lensCenter.x-radius,top:lensCenter.y-radius,width:radius*2,height:radius*2}}>
        <div className="lens-art" style={{width:design.width,height:design.height,
          transform:"translate(" + (radius-(lens.x-sheet.left)*magnification) + "px," + (radius-(lens.y-sheet.top)*magnification) + "px) scale(" + (scale*magnification) + ")"}}>
          <SheetArtwork mobile={mobile} interactive={false} onRead={read} fonts={fonts}/>
        </div>
      </div>}
      {phase === "open" && !lens && <div className="draft-hint">{touchMode || mobile ? "Tap or drag to magnify · Pinch to adjust" : "Hover to magnify · Click to read"}</div>}
    </div>
    <dialog ref={dialog} className="draft-dialog" aria-labelledby="draft-dialog-title"
      onClose={() => setSelected(null)} onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
      {active && <div>
        <span className="draft-dialog-label">{active.category}</span>
        <h2 id="draft-dialog-title">{active.title}</h2>
        {entryText(active).map(part => <section key={part.label}>{part.label && <h3>{part.label}</h3>}<p>{part.text}</p></section>)}
        {active.id === "writing" && <p><Link to="/blog/gestureControlCar" onClick={() => dialog.current?.close()}>A Soldering Attempt ↗</Link> · <a href="https://palerecrite.vercel.app/">Pale Recrite ↗</a></p>}
        {active.project && <Link to={"/projects/" + active.id} onClick={() => dialog.current?.close()}>Open case study ↗</Link>}
        <button type="button" onClick={() => dialog.current?.close()}>Return to sheet</button>
      </div>}
    </dialog>
  </main>;
}

