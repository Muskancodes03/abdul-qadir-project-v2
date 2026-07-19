import { experience } from "@/lib/data";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <Reveal>
          <div className="sheet-label mb-6">Sheet A-03 — Experience</div>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-4xl md:text-5xl font-semibold mb-16">Career Timeline</h2>
        </Reveal>

        <div className="relative pl-10 md:pl-14">
          <div className="tl-line absolute left-[7px] md:left-[11px] top-2 bottom-2 w-px" />

          {experience.map((job, i) => (
            <Reveal key={job.company} direction="left" delay={i * 0.1} className={i < experience.length - 1 ? "relative mb-14" : "relative"}>
              <div
                className={`tl-dot absolute -left-[36px] md:-left-[44px] top-1.5 w-3.5 h-3.5 rounded-full ${
                  job.current ? "bg-gold" : i === 1 ? "bg-gold/70" : "bg-white/40"
                }`}
              />
              <div className={job.current ? "glass-strong rounded-2xl p-7 md:p-8" : "glass rounded-2xl p-7 md:p-8"}>
                <div className="flex flex-wrap items-center gap-3 justify-between mb-3">
                  <h3 className="font-display text-xl md:text-2xl font-semibold">{job.company}</h3>
                  <span
                    className={`font-mono text-[11px] tracking-widest uppercase rounded-full px-3 py-1 border ${
                      job.current ? "text-gold border-gold/30" : "text-white/60 border-white/15"
                    }`}
                  >
                    {job.period}
                  </span>
                </div>
                <p className="text-white/50 text-sm mb-4">
                  {job.location} · {job.role}
                </p>
                <ul className="space-y-2.5 text-white/60 text-sm leading-relaxed">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className="text-gold mt-1">—</span> {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
