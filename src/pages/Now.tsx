import { Link } from "react-router-dom";

const updates = [
  {
    area: "Coursework",
    title: "Putting my own JEE workflow to the test",
    text: "Between Grade XI science and JEE prep, I was piecing together class assignments, test notices, and module pages by hand. I’m testing a workflow that turns those sources into one practice PDF each morning, using Ollama on my Mac. The next challenge is deciding when the app has enough evidence to give feedback on handwritten work.",
    link: "/projects/jee-prep-agent",
    label: "See how JEEPrepAgent works",
  },
  {
    area: "Software",
    title: "Making SOX easier to play on a phone",
    text: "SOX began with a game I played with friends at school. Lately I’ve been looking at the parts you notice during a match: whether the board fits on a phone, whether you can reconnect when your network drops, and whether the engine’s review actually helps you understand the move you missed.",
    link: "/projects/sox",
    label: "Explore SOX",
  },
  {
    area: "Mechanical design",
    title: "Working through AERODECK in Fusion",
    text: "I’ve been using a Fusion assembly to see how retractable landing gear can fold into a quadcopter frame while leaving room for the battery and payload. One problem I worked through was a linkage that appeared to detach partway through the fold.",
    link: "/projects/aerodeck",
    label: "See the AERODECK project",
  },
  {
    area: "Experimental physics",
    title: "Wrapping up the rebounding shield report",
    text: "My team built a shield from an aluminium plate, a plastic rim, and erasers. It bounced, and our comparative readings were lower than the reference build. I’ve put the report on this site with the material choices, calculations, and limits of that comparison.",
    link: "/projects/shield-elasticity",
    label: "Read about the shield experiment",
  },
];

export default function Now() {
  return (
    <main className="min-h-screen bg-[#10100f] px-5 pb-[calc(7rem+env(safe-area-inset-bottom))] pt-28 text-[#f3efe6] sm:px-10 md:pb-20 md:pt-36">
      <div className="mx-auto max-w-6xl">
        <Link to="/" className="inline-flex min-h-11 items-center text-sm text-[#dfbd79] hover:text-white">
          ← Home
        </Link>
        <header className="mb-6 mt-5 border-b border-white/15 pb-7">
          <p className="mb-3 font-mono text-xs uppercase tracking-wide text-[#dfbd79]">
            Pune, India · Updated <time dateTime="2026-12-05">5 December 2026</time>
          </p>
          <h1 className="text-[clamp(3.75rem,11vw,7rem)] font-semibold leading-none tracking-[-0.075em]">Now</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#d5cdbf]">
            I’m in Grade XI and preparing for JEE. This month I’ve been testing the study tool I built for myself, working on SOX, and finishing a school physics report.
          </p>
        </header>

        <div className="grid gap-3 md:grid-cols-2">
          {updates.map(({ area, title, text, link, label }) => (
            <article key={area} className="flex flex-col border border-white/15 bg-[#181714] p-5 sm:p-6">
              <p className="mb-2 font-mono text-xs uppercase tracking-wide text-[#dfbd79]">{area}</p>
              <h2 className="text-2xl font-semibold leading-tight tracking-tight">{title}</h2>
              <p className="mb-3 mt-3 flex-1 text-base leading-7 text-[#d5cdbf]">{text}</p>
              <Link to={link} className="inline-flex min-h-11 w-fit items-center gap-2 text-sm text-[#dfbd79] hover:text-white">
                {label} <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>

        <section className="mt-3 grid items-center gap-4 border border-[#453925] bg-[#201a13] p-5 sm:p-6 md:grid-cols-[1fr_auto]">
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-wide text-[#dfbd79]">Writing</p>
            <h2 className="text-2xl font-semibold tracking-tight">Poetry at Pale Recrite</h2>
            <p className="mt-2 max-w-2xl text-base leading-7 text-[#d5cdbf]">I publish my poems here. In “Felicity,” I use a fable about a man chasing happiness, with a jagged rhythm and a narrator who keeps his distance.</p>
          </div>
          <a href="https://palerecrite.vercel.app/" className="inline-flex min-h-11 w-fit items-center gap-2 border-b border-[#dfbd79]/60 text-sm text-[#dfbd79] hover:text-white">
            Visit Pale Recrite <span aria-hidden="true">↗</span>
          </a>
        </section>
        <section aria-labelledby="my-people" className="mt-10 border-t border-white/15 pt-7">
          <h2 id="my-people" className="mb-4 text-3xl font-semibold tracking-tight">My People</h2>
          <figure className="border-l-2 border-[#dfbd79] bg-[#181714] p-5 sm:p-7">
            <blockquote className="max-w-3xl font-serif text-xl leading-relaxed text-[#f3efe6] sm:text-2xl">
              <p>“Aadi is incredibly calm and patient. He’s a phenomenal listener and gives amazing advice. He’s one of the smartest people I’ve ever met, and he can make even the most boring thing interesting. He’s fun, kind, and respectful, and his sarcastic comments make every conversation funny. He’s the kind of person you can talk to about anything, from the silliest things to really deep topics.”</p>
            </blockquote>
            <figcaption className="mt-4 text-sm text-[#dfbd79]">— A friend</figcaption>
          </figure>
        </section>
      </div>
    </main>
  );
}
