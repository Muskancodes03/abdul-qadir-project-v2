"use client";

import { useState } from "react";
import { Phone, Mail, Linkedin, Download } from "lucide-react";
import { profile } from "@/lib/data";
import Reveal from "./Reveal";

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="py-28 px-6 md:px-12">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[0.85fr_1.15fr] gap-16">
        <Reveal direction="left">
          <div className="sheet-label mb-6">Sheet A-08 — Contact</div>
          <h2 className="font-display text-4xl md:text-5xl font-semibold mb-6 leading-tight">
            Let&apos;s build the
            <br />
            <span className="text-gold italic">next project.</span>
          </h2>
          <p className="text-white/50 mb-10 leading-relaxed">
            Open to new opportunities with international engineering and construction firms. Reach out
            directly or send a message.
          </p>
          <div className="space-y-5">
            <a href={`tel:${profile.phoneHref}`} className="flex items-center gap-4 group">
              <span className="w-11 h-11 rounded-full glass flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4 text-gold" />
              </span>
              <span className="text-white/70 group-hover:text-gold transition">{profile.phone}</span>
            </a>
            <a href={`mailto:${profile.email}`} className="flex items-center gap-4 group">
              <span className="w-11 h-11 rounded-full glass flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4 text-gold" />
              </span>
              <span className="text-white/70 group-hover:text-gold transition">{profile.email}</span>
            </a>
            <div className="flex items-center gap-4 group cursor-pointer">
              <span className="w-11 h-11 rounded-full glass flex items-center justify-center shrink-0">
                <Linkedin className="w-4 h-4 text-gold" />
              </span>
              <span className="text-white/40">LinkedIn — add your profile URL</span>
            </div>
          </div>
          <a
            href="/Abdul_Qadir_CV.pdf"
            download
            className="btn-outline mt-10 inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-mono uppercase tracking-[0.15em]"
          >
            Download CV <Download className="w-4 h-4" />
          </a>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass-strong rounded-3xl p-8 md:p-10">
            <form
              className="space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="font-mono text-[10px] uppercase tracking-widest text-white/50 mb-2 block">
                    Name
                  </label>
                  <input
                    required
                    type="text"
                    className="w-full bg-white/5 border border-white/10 focus:border-gold rounded-lg px-4 py-3 outline-none transition text-sm"
                  />
                </div>
                <div>
                  <label className="font-mono text-[10px] uppercase tracking-widest text-white/50 mb-2 block">
                    Email
                  </label>
                  <input
                    required
                    type="email"
                    className="w-full bg-white/5 border border-white/10 focus:border-gold rounded-lg px-4 py-3 outline-none transition text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-white/50 mb-2 block">
                  Subject
                </label>
                <input
                  type="text"
                  className="w-full bg-white/5 border border-white/10 focus:border-gold rounded-lg px-4 py-3 outline-none transition text-sm"
                />
              </div>
              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-white/50 mb-2 block">
                  Message
                </label>
                <textarea
                  rows={5}
                  required
                  className="w-full bg-white/5 border border-white/10 focus:border-gold rounded-lg px-4 py-3 outline-none transition text-sm resize-none"
                />
              </div>
              <button
                type="submit"
                className="btn-gold w-full py-4 rounded-lg font-mono text-xs uppercase tracking-[0.2em]"
              >
                Send Message
              </button>
              {sent && (
                <p className="text-white/35 text-xs text-center">
                  Message ready — connect this form to your email service to receive submissions.
                </p>
              )}
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
