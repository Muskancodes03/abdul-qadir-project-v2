"use client";

import { useEffect, useState } from "react";

export default function Loader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 900);
    const removeTimer = setTimeout(() => setVisible(false), 1700);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-navy-900 flex items-center justify-center transition-opacity duration-700"
      style={{ opacity: fading ? 0 : 1, visibility: fading ? "hidden" : "visible" }}
    >
      <svg viewBox="0 0 200 200" fill="none" className="w-28 h-28">
        <rect x="30" y="30" width="140" height="140" stroke="#D4AF37" strokeWidth="1" opacity="0.35" />
        <path
          d="M40 140 L40 60 L100 30 L160 60 L160 140 Z"
          stroke="#D4AF37"
          strokeWidth="1.5"
          style={{ strokeDasharray: 300, strokeDashoffset: 0, animation: "draw 1.6s ease forwards" }}
        />
        <path
          d="M40 140 L160 140"
          stroke="#D4AF37"
          strokeWidth="1.5"
          style={{ strokeDasharray: 300, strokeDashoffset: 0, animation: "draw 1.6s ease forwards .3s" }}
        />
        <text x="100" y="175" textAnchor="middle" fill="#D4AF37" fontFamily="JetBrains Mono" fontSize="9" letterSpacing="2">
          A.QADIR
        </text>
      </svg>
      <style>{`@keyframes draw { from { stroke-dashoffset: 300; } to { stroke-dashoffset: 0; } }`}</style>
    </div>
  );
}
