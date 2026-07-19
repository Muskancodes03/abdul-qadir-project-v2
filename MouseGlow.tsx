"use client";

import { useEffect, useRef } from "react";

export default function MouseGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (ref.current) {
        ref.current.style.left = e.clientX + "px";
        ref.current.style.top = e.clientY + "px";
      }
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      className="fixed w-[520px] h-[520px] rounded-full pointer-events-none z-0 -translate-x-1/2 -translate-y-1/2"
      style={{ background: "radial-gradient(circle, rgba(212,175,55,0.07), transparent 70%)" }}
    />
  );
}
