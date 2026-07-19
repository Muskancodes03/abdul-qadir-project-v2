"use client";

import { useState } from "react";
import { projects } from "@/lib/data";
import Reveal from "./Reveal";

// Inline SVG placeholder — no network dependency, so a card can never show a
// broken-image icon even if the remote source becomes unavailable.
const FALLBACK_IMG =
  "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'%3E%3Crect width='800' height='600' fill='%23102B45'/%3E%3Cg stroke='%23D4AF37' stroke-width='2' opacity='0.55'%3E%3Cpath d='M120 460 L120 260 L400 120 L680 260 L680 460 Z' fill='none'/%3E%3Cline x1='120' y1='460' x2='680' y2='460'/%3E%3Cline x1='260' y1='460' x2='260' y2='300'/%3E%3Cline x1='400' y1='460' x2='400' y2='260'/%3E%3Cline x1='540' y1='460' x2='540' y2='300'/%3E%3C/g%3E%3Ctext x='400' y='540' fill='%23D4AF37' font-family='monospace' font-size='16' text-anchor='middle' letter-spacing='3'%3EIMAGE PENDING%3C/text%3E%3C/svg%3E";

export default function Projects() {
  const [broken, setBroken] = useState<Record<string, boolean>>({});

  return (
    <section id="projects" className="py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="sheet-label mb-6">Sheet A-04 — Major Projects</div>
        </Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
          <Reveal delay={0.05}>
            <h2 className="font-display text-4xl md:text-5xl font-semibold">Featured Projects</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-white/45 max-w-md text-sm">
              Selected major projects delivered across Saudi Arabia, spanning healthcare and
              institutional work.
            </p>
          </Reveal>
        </div>

        {/* flex-wrap + fixed card widths instead of a fixed-column grid, so an
            incomplete last row (8 cards / 3 columns) centers itself instead of
            leaving empty space on the right */}
        <div className="flex flex-wrap justify-center gap-8">
          {projects.map((p, i) => (
            <Reveal
              key={p.file}
              delay={(i % 3) * 0.08}
              className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.4rem)]"
            >
              <div className="proj-card glass rounded-2xl overflow-hidden h-full">
                <div className="proj-img-wrap relative h-64">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={broken[p.file] ? FALLBACK_IMG : p.image}
                    alt={p.file}
                    loading="lazy"
                    onError={() => setBroken((b) => ({ ...b, [p.file]: true }))}
                    className="proj-img absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="proj-overlay absolute inset-0 bg-navy-900/40 flex items-end p-5">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-gold border border-gold/40 rounded-full px-3 py-1">
                      {p.tools}
                    </span>
                  </div>
                  <span className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-widest bg-navy-900/70 border border-gold/30 rounded-full px-3 py-1 text-gold">
                    {p.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold mb-1">{p.title}</h3>
                  <p className="text-white/40 text-xs font-mono uppercase tracking-widest mb-3">{p.location}</p>
                  <p className="text-white/55 text-sm leading-relaxed">{p.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="text-white/25 text-xs font-mono mt-8 text-center">
          * Images shown are representative placeholders (project-01…08.jpg) pending replacement with
          project-specific photography.
        </p>
      </div>
    </section>
  );
}
