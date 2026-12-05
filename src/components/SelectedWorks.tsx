import { Link } from "react-router-dom";
import { PROJECTS } from "../lib/project-data";

const featuredSlugs = ["sox", "jee-prep-agent", "aerodeck", "standardco", "school-website", "clipboard-for-mac"];
const featured = featuredSlugs.flatMap((slug) => PROJECTS.filter((project) => project.slug === slug));

export default function SelectedWorks() {
  return (
    <section id="projects" className="portfolio-section bg-[#13120f] px-5 py-14 text-[#f3efe6] sm:px-10 md:py-24">
      <div className="mx-auto max-w-7xl">
        <header className="mb-6 flex flex-wrap items-end justify-between gap-5 border-b border-white/15 pb-5">
          <h2 className="text-[clamp(2.8rem,8vw,5.5rem)] font-semibold leading-none tracking-[-0.065em]">Selected work</h2>
          <Link to="/projects" className="inline-flex min-h-11 items-center gap-3 border-b border-[#dfbd79]/60 text-sm text-[#dfbd79] hover:text-white">Browse all {PROJECTS.length} projects <span aria-hidden="true">↗</span></Link>
        </header>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <Link key={project.slug} to={`/projects/${project.slug}`} className="group flex flex-col border border-white/15 bg-[#1b1813] p-5 transition-colors hover:border-[#dfbd79] sm:p-6">
              <p className="mb-3 font-mono text-xs uppercase tracking-wide text-[#dfbd79]">{project.category}</p>
              <h3 className="text-2xl font-semibold tracking-tight">{project.title}</h3>
              <p className="mb-4 mt-3 flex-1 text-sm leading-6 text-[#d5cdbf]">{project.description}</p>
              <span className="flex items-center justify-between gap-3 border-t border-white/10 pt-3 text-xs text-[#bdb3a2]">{project.status}<span aria-hidden="true" className="text-base text-[#dfbd79]">↗</span></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
