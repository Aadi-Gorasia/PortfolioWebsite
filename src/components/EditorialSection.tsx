import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function EditorialSection() {
  return (
    <section id="editorial" className="portfolio-section bg-[#050505] px-5 py-20 text-[#F3EFE6] sm:px-6 md:px-12 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto grid max-w-[1400px] gap-8 border-t border-white/10 pt-8 md:grid-cols-2 md:items-end md:gap-16 md:pt-12"
      >
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D6B97A]">Writing</p>
          <h2 className="mt-5 max-w-[12ch] font-display text-5xl font-semibold leading-[0.9] tracking-[-0.07em] md:text-7xl">
            Build notes and poetry
          </h2>
        </div>
        <div className="max-w-xl">
          <p className="text-base leading-7 text-white/60 md:text-lg">
            I wrote “A Soldering Attempt” after four of us spent an afternoon trying to attach three wires to an Arduino Nano. I publish my poems separately on Pale Recrite, including “Felicity,” a fable about the pursuit of happiness.
          </p>
          <motion.div whileHover={{ x: 5 }} transition={{ type: "spring", stiffness: 260, damping: 24 }} className="mt-7 inline-flex">
          <Link to="/blog/gestureControlCar" className="inline-flex min-h-12 items-center gap-3 border-b border-[#D6B97A]/50 pb-2 font-mono text-xs uppercase tracking-widest text-[#D6B97A] transition-colors hover:text-white">
            Read A Soldering Attempt <span aria-hidden="true">↗</span>
          </Link>
          </motion.div>
          <a href="https://palerecrite.vercel.app/" className="mt-4 flex min-h-12 w-fit items-center gap-3 border-b border-[#D6B97A]/50 font-mono text-xs uppercase tracking-widest text-[#D6B97A] transition-colors hover:text-white">
            Visit Pale Recrite <span aria-hidden="true">↗</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
