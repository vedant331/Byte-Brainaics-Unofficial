"use client";

import { useEffect, useRef, useState } from "react";

const STATS = [
  { value: 1200, suffix: "+", label: "Builders expected" },
  { value: 6, suffix: "", label: "Competition tracks" },
  { value: 36, suffix: "h", label: "Hours to ship" },
  { value: 175000, prefix: "₹", label: "In prizes & perks", compact: true },
];

function useCountUp(target: number, run: boolean, ms = 1400) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const start = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / ms);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, run, ms]);
  return n;
}

function Stat({ s, run }: { s: (typeof STATS)[number]; run: boolean }) {
  const n = useCountUp(s.value, run);
  const display = s.compact
    ? n >= 1000
      ? `${(n / 100000).toFixed(2).replace(/\.?0+$/, "")}L`
      : n.toString()
    : n.toLocaleString("en-IN");
  return (
    <div className="text-center sm:text-left">
      <div className="display text-4xl text-ink sm:text-5xl">
        {s.prefix}
        {display}
        {s.suffix}
      </div>
      <div className="mt-1 text-sm text-muted">{s.label}</div>
    </div>
  );
}

export function Stats() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [run, setRun] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setRun(true), io.disconnect()),
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="border-y border-line bg-paper">
      <div ref={ref} className="container grid grid-cols-2 gap-8 py-12 lg:grid-cols-4">
        {STATS.map((s) => (
          <Stat key={s.label} s={s} run={run} />
        ))}
      </div>
    </section>
  );
}
