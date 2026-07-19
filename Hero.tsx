"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, Download, Mail, Compass, ChevronDown } from "lucide-react";
import { profile } from "@/lib/data";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-32 pb-20 px-6 md:px-12">
      <div className="float-shape w-40 h-40 rotate-12 top-24 left-[6%] animate-floaty-slow hidden lg:block" />
      <div className="float-shape w-24 h-24 rounded-full bottom-32 left-[14%] animate-floaty hidden lg:block" />
      <div
        className="float-shape w-56 h-56 top-40 right-[2%] animate-floaty-slow hidden lg:block"
        style={{ transform: "rotate(45deg)" }}
      />

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-[1.15fr_0.85fr] gap-16 items-center">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 0.84, 0.44, 1] }}
          className="order-2 lg:order-1"
        >
          <div className="sheet-label mb-7">Sheet A-00 — Profile</div>
          <h1 className="font-display font-semibold leading-[1.02] text-5xl sm:text-6xl lg:text-7xl mb-6">
            Abdul
            <br />
            <span className="text-gold italic">Qadir</span>
          </h1>
          <p className="font-mono text-sm md:text-base tracking-[0.2em] uppercase text-white/70 mb-7">
            {profile.title}
            <br className="hidden sm:block" /> {profile.subtitle}
          </p>
          <p className="text-white/60 text-base md:text-lg leading-relaxed max-w-xl mb-10">
            {profile.summary}
          </p>
          <div className="flex flex-wrap gap-4 mb-14">
            <a
              href="#projects"
              className="btn-gold px-7 py-3.5 rounded-full text-sm font-mono uppercase tracking-[0.15em] inline-flex items-center gap-2"
            >
              View Projects <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="/Abdul_Qadir_CV.pdf"
              download
              className="btn-outline px-7 py-3.5 rounded-full text-sm font-mono uppercase tracking-[0.15em] inline-flex items-center gap-2"
            >
              Download CV <Download className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="btn-outline px-7 py-3.5 rounded-full text-sm font-mono uppercase tracking-[0.15em] inline-flex items-center gap-2"
            >
              Contact Me <Mail className="w-4 h-4" />
            </a>
          </div>
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-widest uppercase text-white/45">
            <span className="w-8 h-px bg-gold/50" /> Scale N.T.S. — For Presentation Purposes Only
          </div>
        </motion.div>

        {/* RIGHT: viewport photo */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 0.84, 0.44, 1] }}
          className="order-1 lg:order-2 flex justify-center lg:justify-end"
        >
          <div className="viewport-frame w-[280px] sm:w-[340px] lg:w-[380px]">
            <div className="reg-mark reg-tl" />
            <div className="reg-mark reg-tr" />
            <div className="reg-mark reg-bl" />
            <div className="reg-mark reg-br" />
            <div className="glass-strong rounded-[2rem] p-3 relative">
              <div
                className="rounded-[1.6rem] overflow-hidden aspect-square relative"
                style={{ border: "1px solid rgba(212,175,55,0.4)" }}
              >
                <Image
                  src="/profile.jpg"
                  alt="Abdul Qadir — Architectural Modeler"
                  fill
                  className="object-cover"
                  priority
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(180deg, transparent 60%, rgba(7,26,46,0.75) 100%)" }}
                />
              </div>
              <div className="mt-3 rounded-xl px-4 py-3 flex items-center justify-between font-mono text-[9.5px] tracking-widest uppercase text-white/55 border border-gold/15">
                <span>Dwg. A.Q — 01</span>
                <span className="text-gold">Rev. 2026</span>
                <span>Scale 1:1</span>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 w-16 h-16 border border-gold/30 rounded-full hidden sm:flex items-center justify-center animate-floaty">
              <Compass className="w-6 h-6 text-gold/70" />
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 animate-bounce">
        <span className="font-mono text-[9px] tracking-[0.3em] uppercase">Scroll</span>
        <ChevronDown className="w-4 h-4" />
      </div>
    </section>
  );
}
