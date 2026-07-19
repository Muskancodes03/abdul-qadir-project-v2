import { Mail, Phone } from "lucide-react";
import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="py-10 px-6 md:px-12 border-t border-gold/10">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-display text-lg">
          A. <span className="text-gold">Qadir</span>
        </span>
        <span className="font-mono text-[10px] tracking-widest uppercase text-white/30">
          © 2026 Abdul Qadir — Architectural Modeler &amp; Draftsman
        </span>
        <div className="flex gap-4 text-white/40">
          <a href={`mailto:${profile.email}`} className="hover:text-gold transition">
            <Mail className="w-4 h-4" />
          </a>
          <a href={`tel:${profile.phoneHref}`} className="hover:text-gold transition">
            <Phone className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
