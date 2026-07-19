"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { stats } from "@/lib/data";

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const step = Math.max(1, Math.ceil(target / 60));
    let cur = 0;
    const t = setInterval(() => {
      cur += step;
      if (cur >= target) {
        cur = target;
        clearInterval(t);
      }
      setValue(cur);
    }, 30);
    return () => clearInterval(t);
  }, [inView, target]);

  return (
    <div ref={ref} className="font-display text-gold text-5xl md:text-6xl font-bold tabular-nums">
      {value}
      {suffix}
    </div>
  );
}

export default function Stats() {
  return (
    <section className="py-16 px-6 md:px-12">
      <motion.div
        initial={{ opacity: 0, y: 34 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.16, 0.84, 0.44, 1] }}
        className="max-w-7xl mx-auto glass rounded-3xl px-8 py-12 grid grid-cols-2 lg:grid-cols-4 gap-8"
      >
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <Counter target={s.value} suffix={s.suffix} />
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-white/50 mt-2">
              {s.label}
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
