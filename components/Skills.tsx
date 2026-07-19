import * as Icons from "lucide-react";
import { skills } from "@/lib/data";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section className="py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="sheet-label mb-6">Sheet A-02 — Key Skills</div>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-4xl md:text-5xl font-semibold mb-14">Core Capabilities</h2>
        </Reveal>
        <div className="flex flex-wrap justify-center gap-5">
          {skills.map((s, i) => {
            const Icon = (Icons as any)[s.icon];
            return (
              <Reveal
                key={s.title}
                delay={i * 0.06}
                className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)]"
              >
                <div className="skill-card glass rounded-2xl p-6 h-full">
                  <Icon className="w-7 h-7 text-gold mb-4" />
                  <h3 className="font-medium mb-1.5">{s.title}</h3>
                  <p className="text-white/45 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
