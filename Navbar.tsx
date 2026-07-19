"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-5 ${scrolled ? "scrolled" : ""}`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a href="#home" className="font-display text-xl md:text-2xl tracking-wide">
          A. <span className="text-gold">Qadir</span>
        </a>
        <div className="hidden md:flex items-center gap-9 font-mono text-[11px] tracking-[0.18em] uppercase text-white/70">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-gold transition">
              {l.label}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="hidden md:inline-flex btn-gold text-[11px] font-mono uppercase tracking-[0.15em] px-5 py-2.5 rounded-full"
        >
          Contact
        </a>
        <button className="md:hidden text-gold" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden mt-5 flex flex-col gap-4 font-mono text-xs uppercase tracking-widest text-white/80 glass rounded-xl p-6">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
