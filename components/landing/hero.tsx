"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Hexagon, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EVENT } from "@/lib/constants";

function useCountdown(target: string) {
  const [parts, setParts] = useState({ d: "--", h: "--", m: "--", s: "--" });
  useEffect(() => {
    const tick = () => {
      const diff = new Date(target).getTime() - Date.now();
      if (diff <= 0) return setParts({ d: "00", h: "00", m: "00", s: "00" });
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      const p = (n: number) => String(n).padStart(2, "0");
      setParts({ d: String(d), h: p(h), m: p(m), s: p(s) });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);
  return parts;
}

export function Hero() {
  const c = useCountdown(EVENT.startsAt);

  return (
    <section className="relative overflow-hidden bg-aurora pt-28 pb-20 sm:pt-32">
      <div className="absolute inset-0 -z-10 bg-dotgrid opacity-60" />
      <div className="container grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Copy */}
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1 text-xs font-medium text-muted shadow-card">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" />
            National Hackathon · {EVENT.dates}
          </span>

          <h1 className="display mt-6 text-5xl sm:text-6xl lg:text-[4.2rem]">
            Where bold builders
            <br />
            ship <span className="text-gradient">what matters.</span>
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            A {EVENT.durationHrs}-hour national hackathon across six tracks. Real prizes, real
            mentors, and a ByteCoins economy that rewards every milestone — not just the finish line.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/register">
              <Button size="lg" className="group">
                Register your team
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </Link>
            <a href="#tracks">
              <Button size="lg" variant="outline">
                Explore tracks
              </Button>
            </a>
          </div>

          <div className="mt-6 flex items-center gap-2 text-sm text-muted">
            <Sparkles className="h-4 w-4 text-brand" />
            Free to enter · Solo or team of 3 · <span className="font-medium text-ink">+50 BC</span> on approval
          </div>
        </div>

        {/* Visual: registration receipt / dashboard mock */}
        <div className="animate-fade-up [animation-delay:120ms]">
          <div className="surface-ink relative overflow-hidden p-6 shadow-pop">
            <div className="absolute inset-0 bg-grid-dark [background-size:28px_28px] opacity-50" />
            <div className="relative">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs text-muted-fg">
                  <Hexagon className="h-4 w-4 text-brand-400" /> bytebraniacs / dashboard
                </div>
                <span className="rounded-full bg-signal/15 px-2 py-0.5 font-mono text-[10px] text-signal">
                  ● LIVE
                </span>
              </div>

              <div className="mt-5 rounded-xl border border-ink-700 bg-ink-900 p-5">
                <div className="font-mono text-xs text-muted-fg">TEAM CODE</div>
                <div className="mt-1 font-mono text-2xl font-bold tracking-widest text-white">
                  BB2026-K7QX9
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-ink-700 pt-4">
                  <div>
                    <div className="font-mono text-xs text-muted-fg">BYTECOINS</div>
                    <div className="text-xl font-bold text-brand-400">350 BC</div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-xs text-muted-fg">STATUS</div>
                    <div className="text-sm font-semibold text-signal">Approved</div>
                  </div>
                </div>
              </div>

              {/* Countdown */}
              <div className="mt-5">
                <div className="mb-2 font-mono text-[11px] uppercase tracking-widest text-muted-fg">
                  Hacking begins in
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { v: c.d, l: "days" },
                    { v: c.h, l: "hrs" },
                    { v: c.m, l: "min" },
                    { v: c.s, l: "sec" },
                  ].map((u) => (
                    <div key={u.l} className="rounded-lg border border-ink-700 bg-ink-900 py-3 text-center">
                      <div className="font-mono text-2xl font-bold text-white">{u.v}</div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-muted-fg">{u.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
