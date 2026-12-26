import { Link, Navigate, useParams } from "react-router-dom";
import { PROJECTS } from "../lib/project-data";

const studyStages = [
  { title: "Collect and index", detail: "The collector checks Telegram every 15 minutes. The local index catalogs subject libraries and modules, using Tesseract for scanned pages. Source files stay in place." },
  { title: "Plan around classes and tests", detail: "The planner uses dated test notices, recent homework and backlog to select chapters. It checks primary modules and DPPs before supplementary books and requires at least 20 unused questions per subject for a standard packet." },
  { title: "Build a source linked PDF", detail: "Question cards include working space and estimated times. A separate manifest records source pages, crop coordinates and hashes. Publication is blocked when enough qualifying questions cannot be verified." },
  { title: "Solve and review", detail: "Packets can be sent to the personal iPad through Taildrop or downloaded from the private dashboard. Annotated submissions remain in Working until completion is confirmed or every question has a self-marked result." },
  { title: "Review and revise", detail: "Daily and weekly reports use self-marked results to schedule revision. The local assistant can run existing workflows and requests approval for changes such as replacing a packet." },
];

function StudyWorkflow() {
  return (
    <section aria-labelledby="study-workflow" className="mt-8 border-t border-white/15 pt-7">
      <h2 id="study-workflow" className="text-3xl font-semibold tracking-tight sm:text-4xl">From homework notice to feedback</h2>
      <ol className="mt-5 grid gap-3 md:grid-cols-2">
        {studyStages.map(({ title, detail }) => (
          <li key={title} className="border border-white/15 bg-[#181714] p-5 sm:p-6">
            <h3 className="text-xl font-semibold text-[#dfbd79]">{title}</h3>
            <p className="mt-2 leading-7 text-[#d5cdbf]">{detail}</p>
          </li>
        ))}
      </ol>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <section className="border border-[#453925] bg-[#201a13] p-5 sm:p-6">
          <h3 className="text-xl font-semibold">What stays on the Mac</h3>
          <p className="mt-2 leading-7 text-[#d5cdbf]">The source archive and model inference stay on the Mac. The dashboard is available on the trusted private Tailscale network, with Taildrop and direct PDF download for iPad access.</p>
        </section>
        <section className="border border-[#453925] bg-[#201a13] p-5 sm:p-6">
          <h3 className="text-xl font-semibold">What I’m still validating</h3>
          <p className="mt-2 leading-7 text-[#d5cdbf]">OCR can misread mathematical symbols and diagrams. Chapter matches and crops need review, and visible edits alone do not establish correctness. Self-marked results drive revision scheduling.</p>
        </section>
      </div>
    </section>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = PROJECTS.find((item) => item.slug === slug);

  if (!project) return <Navigate to="/projects" replace />;

  const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length];

  return (
    <main className="min-h-screen bg-[#10100f] text-[#f3efe6]">
      <nav aria-label="Project navigation" className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 sm:px-10">
        <Link to="/projects" className="inline-flex min-h-11 items-center text-sm text-[#dfbd79] hover:text-white">← All projects</Link>
        <Link to="/" className="inline-flex min-h-11 items-center text-sm text-[#c9c1b2] hover:text-white">Aadi Gorasia</Link>
      </nav>

      <article className="mx-auto max-w-7xl px-5 pb-12 sm:px-10 md:pb-20">
        <header className="grid items-stretch gap-6 border-y border-white/15 py-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12 lg:py-12">
          <div>
            <p className="mb-4 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-wider text-[#dfbd79]">
              <span>{project.category}</span><span className="text-[#bdb3a2]">{project.status}</span>
            </p>
            <h1 className="max-w-[16ch] text-[clamp(2.6rem,7vw,5.4rem)] font-semibold leading-[0.95] tracking-[-0.065em]">{project.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#d5cdbf] sm:text-xl">{project.description}</p>

            {project.links && (
              <div className="mt-6 flex flex-wrap gap-2">
                {project.links.map(({ label, href }, index) => (
                  <a key={href} href={href} className={`inline-flex min-h-11 items-center gap-2 border px-3 py-2 text-sm font-medium transition-colors ${index === 0 ? "border-[#dfbd79] bg-[#dfbd79] text-[#16120c] hover:bg-[#f4dbab]" : "border-white/20 hover:border-[#dfbd79] hover:text-[#dfbd79]"}`}>
                    {label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            )}
          </div>

          {project.slug === "sox" ? (
            <figure className="grid content-center gap-4 border border-[#453925] bg-[#201a13] p-5 sm:p-8">
              <figcaption className="font-mono text-xs uppercase tracking-wider text-[#dfbd79]">Search nodes in one opening</figcaption>
              <div className="grid gap-2"><p className="flex flex-wrap justify-between gap-2 text-sm"><span>Without symmetry reduction</span><strong>1,492</strong></p><div aria-hidden="true" className="h-3 w-full bg-[#7d7060]" /></div>
              <div className="grid gap-2"><p className="flex flex-wrap justify-between gap-2 text-sm"><span>With symmetry reduction</span><strong>376</strong></p><div aria-hidden="true" className="h-3 w-[25.2%] bg-[#dfbd79]" /></div>
              <p className="text-sm leading-6 text-[#c9c1b2]">Identical depth and score on a symmetric position.</p>
            </figure>
          ) : project.slug === "jee-study-hub" ? (
            <aside aria-label="Standard packet target" className="grid content-center gap-4 border border-[#453925] bg-[#201a13] p-5 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-wider text-[#dfbd79]">Standard packet target</p>
              <dl className="grid grid-cols-3 gap-3">
                {[["60", "Questions"], ["20", "Per subject"], ["3", "Subjects"]].map(([value, label]) => (
                  <div key={label}><dt className="text-xs text-[#c9c1b2] sm:text-sm">{label}</dt><dd className="text-3xl font-semibold text-[#dfbd79] sm:text-4xl">{value}</dd></div>
                ))}
              </dl>
              <p className="text-sm leading-6 text-[#c9c1b2]">A standard packet targets at least 20 unused questions each for Physics, Chemistry and Mathematics.</p>
            </aside>
          ) : project.coverImage ? (
            <figure className="overflow-hidden border border-white/15 bg-[#201a13]">
              <img src={project.coverImage} alt={`${project.title} project image`} className="aspect-video h-full max-h-72 w-full object-cover" />
            </figure>
          ) : (
            <aside className="grid content-center gap-4 border border-[#453925] bg-[#201a13] p-5 sm:p-8" aria-label="Project summary">
              <p className="font-mono text-xs uppercase tracking-wider text-[#dfbd79]">The design question</p>
              <p className="max-w-[35ch] text-lg leading-relaxed text-[#e7decd] sm:text-xl">{project.challenge}</p>
            </aside>
          )}
        </header>

        <div className="grid gap-px border-b border-white/15 bg-white/15 md:grid-cols-[1.35fr_1fr]">
          <section className="bg-[#10100f] py-7 md:pr-8">
            <h2 className="mb-3 text-2xl font-semibold tracking-tight">How it works</h2>
            <p className="max-w-2xl text-base leading-7 text-[#d5cdbf]">{project.solution}</p>
          </section>
          <section className="bg-[#10100f] py-7 md:pl-8">
            <h2 className="mb-3 text-2xl font-semibold tracking-tight">{project.takeaway ? "What I learned" : "The problem I worked on"}</h2>
            <p className="text-base leading-7 text-[#d5cdbf]">{project.takeaway ?? project.challenge}</p>
          </section>
        </div>

        {project.tech && (
          <ul aria-label="Tools and technologies" className="flex flex-wrap gap-2 py-5">
            {project.tech.map((item) => <li key={item} className="border border-white/15 px-3 py-2 font-mono text-xs text-[#d5cdbf]">{item}</li>)}
          </ul>
        )}
        {project.slug === "jee-study-hub" && <StudyWorkflow />}

        <footer className="mt-6 border-t border-white/15 pt-5">
          <Link to={`/projects/${next.slug}`} className="flex min-h-12 items-center justify-between gap-4 text-[#dfbd79] hover:text-white">
            <span>Next project <strong className="ml-2 text-[#f3efe6]">{next.title}</strong></span><span aria-hidden="true">↗</span>
          </Link>
        </footer>
      </article>
    </main>
  );
}
