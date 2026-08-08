"use client";

import { useEffect, useRef, useState } from "react";
import { STATS } from "@/lib/content";

function CountUp({ target, suffix = "", duration = 1400 }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(target * eased));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target, duration]);

  return (
    <span ref={ref} className="tabular">
      {value}
      {suffix}
    </span>
  );
}

const TRUSTED_BY = [
  "Meridian Health",
  "Northwind Logistics",
  "Fenwick & Vale",
  "Velora Group",
  "Argon Systems",
];

export default function Stats() {
  return (
    <section className="bg-navy-950 border-t border-line-dark">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-10 border-b border-line-dark">
        <p className="text-center font-mono text-[11px] tracking-[0.2em] text-white/35 uppercase mb-5">
          Trusted by learning teams at
        </p>
        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
          {TRUSTED_BY.map((name) => (
            <li
              key={name}
              className="font-display text-sm sm:text-base text-white/45 tracking-wide"
            >
              {name}
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-10">
        <p className="font-mono text-xs tracking-[0.2em] text-gold-400 uppercase mb-1">
          By The Numbers
        </p>
        <h2 className="font-display text-2xl sm:text-3xl text-white tracking-tight">
          What cohorts deliver, measured.
        </h2>
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="ledger-row py-8 px-1 md:px-8">
              <p className="font-mono text-3xl sm:text-4xl font-semibold text-gold-400">
                <CountUp target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-xs sm:text-sm text-white/55 leading-snug">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
