import { useState } from "react";
import { Link } from "react-router-dom";
import { PROJECTS } from "../lib/project-data";

const filters = [
  { label: "All projects", categories: [] },
  { label: "Software", categories: ["Multiplayer software", "Web tools", "Desktop tools", "Algorithms"] },
  { label: "AI and research", categories: ["Study automation", "Research prototypes"] },
  { label: "Hardware and physics", categories: ["Mechanical CAD", "Experimental physics", "Electronics"] },
];

export default function Projects() {
  const [filter, setFilter] = useState(filters[0]);
  const projects = filter.categories.length
    ? PROJECTS.filter((project) => filter.categories.includes(project.category))
    : PROJECTS;

  return (
    <main className="min-h-screen bg-[#10100f] px-5 pb-16 text-[#f3efe6] sm:px-10">
      <div className="mx-auto max-w-7xl">
        <Link to="/" className="inline-flex min-h-12 items-center text-sm text-[#dfbd79] hover:text-white">← Home</Link>
        <header className="border-b border-white/15 pb-6 pt-7 md:pt-10">
          <h1 className="text-[clamp(3.2rem,10vw,6rem)] font-semibold leading-none tracking-[-0.07em]">Projects</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#d5cdbf]">A game from school, tools I wanted on my own Mac, a quadcopter assembly, and experiments from the classroom.</p>
        </header>
        <div aria-label="Filter projects" role="group" className="my-5 flex flex-wrap gap-2">
          {filters.map((option) => (
            <button key={option.label} type="button" aria-pressed={filter === option} onClick={() => setFilter(option)} className={`min-h-11 border px-3 text-sm transition-colors ${filter === option ? "border-[#dfbd79] bg-[#dfbd79] font-medium text-[#16120c]" : "border-white/20 text-[#d5cdbf] hover:border-[#dfbd79]"}`}>
              {option.label}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="mb-4 font-mono text-xs text-[#bdb3a2]">{projects.length} {projects.length === 1 ? "project" : "projects"}</p>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <article key={project.slug} className="flex flex-col border border-white/15 bg-[#181714] p-5 transition-colors hover:border-[#dfbd79] sm:p-6">
              <p className="mb-3 font-mono text-xs uppercase tracking-wide text-[#dfbd79]">{project.category}</p>
              <h2 className="text-2xl font-semibold leading-tight tracking-tight">
                <Link to={`/projects/${project.slug}`} className="hover:text-[#dfbd79]">{project.title}</Link>
              </h2>
              <p className="mb-5 mt-3 flex-1 text-sm leading-6 text-[#d5cdbf]">{project.description}</p>
              <div className="flex flex-wrap items-center justify-between gap-x-3 border-t border-white/10 pt-1">
                <span className="text-xs text-[#bdb3a2]">{project.status}</span>
                <Link to={`/projects/${project.slug}`} aria-label={`View project: ${project.title}`} className="inline-flex min-h-11 items-center gap-2 text-sm text-[#dfbd79] hover:text-white">View project <span aria-hidden="true">↗</span></Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
