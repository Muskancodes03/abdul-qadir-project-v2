"use client";

import { useState } from "react";
import { ZoomIn, X } from "lucide-react";
import { gallery, galleryFilters } from "@/lib/data";
import Reveal from "./Reveal";

// Inline SVG placeholder — no network dependency, so a card can never show a
// broken-image icon even if a local source somehow fails to load.
const FALLBACK_IMG =
  "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'%3E%3Crect width='800' height='600' fill='%23102B45'/%3E%3Cg stroke='%23D4AF37' stroke-width='2' opacity='0.55'%3E%3Cpath d='M120 460 L120 260 L400 120 L680 260 L680 460 Z' fill='none'/%3E%3Cline x1='120' y1='460' x2='680' y2='460'/%3E%3Cline x1='260' y1='460' x2='260' y2='300'/%3E%3Cline x1='400' y1='460' x2='400' y2='260'/%3E%3Cline x1='540' y1='460' x2='540' y2='300'/%3E%3C/g%3E%3Ctext x='400' y='540' fill='%23D4AF37' font-family='monospace' font-size='16' text-anchor='middle' letter-spacing='3'%3EIMAGE PENDING%3C/text%3E%3C/svg%3E";

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [broken, setBroken] = useState<Record<number, boolean>>({});

  const visible = filter === "All" ? gallery : gallery.filter((g) => g.cat === filter);

  return (
    <section id="gallery" className="py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="sheet-label mb-6">Sheet A-05 — Gallery</div>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-4xl md:text-5xl font-semibold mb-10">Work in Detail</h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex flex-wrap gap-3 mb-10">
            {galleryFilters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`filter-btn rounded-full px-5 py-2 font-mono text-xs uppercase tracking-widest border ${
                  filter === f ? "active" : "border-white/15 text-white/60"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Fixed grid (not masonry) — every card is the same size via a
            locked 4:3 aspect ratio, and 8 items divide evenly into the
            column counts below so the last row always aligns. */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visible.map((g, i) => (
            <div
              key={g.image}
              className="gal-item relative rounded-xl overflow-hidden aspect-[4/3] cursor-pointer"
              onClick={() => setLightbox(broken[i] ? FALLBACK_IMG : g.image)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={broken[i] ? FALLBACK_IMG : g.image}
                alt={g.alt}
                loading="lazy"
                onError={() => setBroken((b) => ({ ...b, [i]: true }))}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="gal-overlay absolute inset-0 bg-navy-900/60 flex items-center justify-center">
                <ZoomIn className="w-6 h-6 text-gold" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-navy-900/92 backdrop-blur-md px-6"
          onClick={() => setLightbox(null)}
        >
          <button className="absolute top-8 right-8 text-white/70 hover:text-gold" onClick={() => setLightbox(null)}>
            <X className="w-8 h-8" />
          </button>
          <img src={lightbox} className="max-w-4xl max-h-[80vh] rounded-lg border border-gold/25" alt="Gallery preview" />
        </div>
      )}
    </section>
  );
}
