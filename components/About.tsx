import { MapPin, Languages } from "lucide-react";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="py-28 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[0.9fr_1.1fr] gap-16">
        <Reveal>
          <div className="sheet-label mb-6">Sheet A-01 — About</div>
          <h2 className="font-display text-4xl md:text-5xl font-semibold leading-tight mb-6">
            Precision in every
            <br />
            <span className="text-gold italic">line drawn.</span>
          </h2>
          <p className="text-white/55 leading-relaxed">
            Grounded in over a decade of hands-on documentation work for international construction
            and engineering firms, with a consistent focus on accuracy, coordination and delivery.
          </p>
        </Reveal>
        <Reveal className="space-y-6" delay={0.1}>
          <p className="text-white/70 leading-relaxed text-lg">
            Architectural Draftsman with over <span className="text-gold font-medium">12 years of experience</span>{" "}
            (10 years in Saudi Arabia, 2 years in India). Currently working as an{" "}
            <span className="text-gold font-medium">AutoCAD Architectural CAD Draftsman</span>, with
            additional Revit experience, with a strong
            background in shop drawings and coordination for healthcare, commercial and residential projects.
          </p>
          <p className="text-white/55 leading-relaxed">
            Experienced in construction documentation and on-site coordination — developing architectural
            plans, sections, elevations and details; door and window schedules; RCP coordination and flooring
            detail; medical facility and furniture layouts; and BOQ preparation from drawings, working closely
            with structural and MEP teams throughout.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 pt-4">
            <div className="glass rounded-xl px-5 py-4 flex items-center gap-3">
              <MapPin className="w-5 h-5 text-gold shrink-0" />
              <span className="text-sm text-white/70">Based in Saudi Arabia · Open to relocation</span>
            </div>
            <div className="glass rounded-xl px-5 py-4 flex items-center gap-3">
              <Languages className="w-5 h-5 text-gold shrink-0" />
              <span className="text-sm text-white/70">English · Urdu · Hindi · Arabic</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
