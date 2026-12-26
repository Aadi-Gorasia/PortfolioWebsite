import { useId } from "react";

export default function ProjectDiagram({ slug }: { slug: string }) {
  const id = useId();
  return <figure className="project-diagram">
    <svg viewBox="0 0 320 200" role="img" aria-label={`Concept diagram for ${slug}`}>
      <defs>
        <pattern id={id} width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M12 0H0V12" fill="none" stroke="currentColor" opacity=".13" strokeWidth="1"/>
        </pattern>
      </defs>
      <rect width="320" height="200" fill={`url(#${id})`}/>
      {slug === "sox" ? <g fill="none" stroke="currentColor">
        {Array.from({length: 9}, (_, board) => {
          const x = 89 + board % 3 * 48, y = 28 + Math.floor(board / 3) * 48;
          return <g key={board} opacity={board === 4 ? 1 : .65}>
            <rect x={x} y={y} width="44" height="44" rx="2" strokeWidth={board === 4 ? 2 : 1}/>
            <path d={`M${x+15} ${y}v44m14 -44v44M${x} ${y+15}h44m-44 14h44`} strokeWidth=".8"/>
            {(board === 4 || board === 0 || board === 8) && <path d={`M${x+4} ${y+4}l8 8m0 -8l-8 8`} strokeWidth="2"/>}
          </g>;
        })}
      </g> : slug === "jee-study-hub" ? <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M65 55H115L150 100H199M65 100H199M65 145H115L150 100"/>
        {[40,85,130].map(y => <g key={y}><rect x="28" y={y} width="38" height="30" rx="4"/><path d={`M36 ${y+10}h22m-22 6h16`}/></g>)}
        <rect x="199" y="65" width="78" height="70" rx="5"/><path d="M210 80h54m-54 10h54m-54 10h38m-38 10h45"/>
        <circle cx="150" cy="100" r="5" fill="currentColor"/>
      </g> : slug === "aerodeck" ? <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M132 78L86 42m102 36l46 -36M132 122l-46 36m102 -36l46 36M132 78h56l10 22 -10 22h-56l-10 -22z"/>
        {[ [76,35],[244,35],[76,165],[244,165] ].map(([x,y]) => <g key={x+":"+y}><circle cx={x} cy={y} r="18"/><path d={`M${x-15} ${y}h30m-15 -15v30`}/></g>)}
        <rect x="144" y="86" width="32" height="28" rx="3"/><path d="M110 100h100M160 65v70" strokeDasharray="3 4"/>
      </g> : <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M32 160H288M45 170V30M45 125Q75 20 108 125T169 125T226 125T270 125"/>
        <path d="M45 125H270" strokeDasharray="4 4"/><circle cx="77" cy="72" r="5" fill="currentColor"/>
      </g>}
    </svg>
    <figcaption>Concept diagram</figcaption>
  </figure>;
}
