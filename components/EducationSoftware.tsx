import * as Icons from "lucide-react";
import { education, software } from "@/lib/data";
import Reveal from "./Reveal";

export default function EducationSoftware() {
  return (
    <section id="software" className="py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
        <div>
          <Reveal>
            <div className="sheet-label mb-6">Sheet A-06 — Education</div>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-8">Education & Qualifications</h2>
          </Reveal>
          <div className="space-y-5">
            {education.map((e, i) => {
              const Icon = (Icons as any)[e.icon];
              return (
                <Reveal key={e.title} direction="left" delay={i * 0.08}>
                  <div className={i === 0 ? "glass-strong rounded-2xl p-6" : "glass rounded-2xl p-6"}>
                    <div className="flex items-start gap-4">
                      <Icon className="w-6 h-6 text-gold mt-1 shrink-0" />
                      <div>
                        <h3 className="font-medium mb-1">{e.title}</h3>
                        <p className="text-white/45 text-sm">{e.desc}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <div>
          <Reveal>
            <div className="sheet-label mb-6">Sheet A-07 — Software</div>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-3xl md:text-4xl font-semibold mb-8">Software Proficiency</h2>
          </Reveal>
          <div className="grid grid-cols-2 gap-5">
            {software.map((s, i) => {
              const Icon = (Icons as any)[s.icon];
              return (
                <Reveal key={s.title} delay={i * 0.08} className={i === 2 ? "col-span-2" : ""}>
                  <div className="skill-card glass rounded-2xl p-7 text-center">
                    <Icon className="w-8 h-8 text-gold mx-auto mb-3" />
                    <h3 className="font-medium">{s.title}</h3>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
