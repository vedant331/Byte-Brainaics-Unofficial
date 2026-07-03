import {
  BrainCircuit,
  Bot,
  Leaf,
  HeartPulse,
  Link2,
  Sparkles,
  Trophy,
  Users,
  Rocket,
  GraduationCap,
  Coins,
  ShieldCheck,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/landing/reveal";
import { Button } from "@/components/ui/button";
import { TRACKS, BC_RULES, SCHEDULE, PRIZES } from "@/lib/constants";

const TRACK_ICONS: Record<string, LucideIcon> = {
  BrainCircuit, Bot, Leaf, HeartPulse, Link2, Sparkles,
};

function SectionHeader({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="display mt-3 text-4xl text-ink sm:text-5xl">{title}</h2>
      {sub && <p className="mt-4 text-lg text-muted">{sub}</p>}
    </div>
  );
}

// ── Why participate ───────────────────────────────────────────
const REASONS = [
  { icon: Rocket, title: "Ship something real", body: "Go from blank repo to a working product in 36 hours, with mentors on call the whole time." },
  { icon: Trophy, title: "Win serious prizes", body: "₹1.75L+ in cash, plus track prizes, sponsor perks, and recruiter visibility." },
  { icon: Coins, title: "Earn ByteCoins", body: "A reward layer that pays out at every milestone — register, submit, attend, win." },
  { icon: Users, title: "Build your crew", body: "Form a team of 3 or join solo and we'll match you with builders who fit." },
  { icon: GraduationCap, title: "Learn from the best", body: "Workshops and 1:1 mentorship from engineers shipping at scale." },
  { icon: ShieldCheck, title: "Fair & original", body: "Everything built on-site, judged on a transparent rubric. No prior work." },
];

export function WhyParticipate() {
  return (
    <section className="py-24">
      <div className="container">
        <SectionHeader
          eyebrow="Why ByteBraniacs"
          title="More than a weekend hackathon"
          sub="A platform built for builders — from the first commit to the final demo."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((r, i) => (
            <Reveal key={r.title} delay={i * 60}>
              <div className="group h-full rounded-xl border border-line bg-paper p-6 shadow-card transition-all hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-pop">
                <div className="grid h-11 w-11 place-items-center rounded-lg bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand group-hover:text-white">
                  <r.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">{r.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{r.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Tracks ────────────────────────────────────────────────────
export function Tracks() {
  return (
    <section id="tracks" className="scroll-mt-20 border-y border-line bg-paper py-24">
      <div className="container">
        <SectionHeader eyebrow="Six tracks" title="Pick your arena" sub="Each track has its own prize. Build across domains if your idea demands it." />
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {TRACKS.map((t, i) => {
            const Icon = TRACK_ICONS[t.icon] ?? Sparkles;
            return (
              <Reveal key={t.slug} delay={i * 50}>
                <div className="group relative h-full overflow-hidden rounded-xl border border-line bg-paper-50 p-6 transition-all hover:border-ink/15 hover:shadow-card">
                  <div className="flex items-center justify-between">
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-ink text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="mono-chip rounded-full border border-line bg-paper px-2.5 py-1 text-muted">
                      +200 BC
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold tracking-tight">{t.label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{t.blurb}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {t.tags.map((tag) => (
                      <span key={tag} className="rounded-md bg-paper-100 px-2 py-0.5 font-mono text-[11px] text-muted">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── ByteCoins ecosystem ───────────────────────────────────────
const BC_ICONS: Record<string, LucideIcon> = {
  ClipboardCheck: ShieldCheck, Lightbulb: Sparkles, BadgeCheck: ShieldCheck,
  GraduationCap, Rocket, Trophy, Crown: Trophy,
};

export function ByteCoins() {
  return (
    <section id="bytecoins" className="scroll-mt-20 py-24">
      <div className="container">
        <div className="overflow-hidden rounded-2xl border border-ink-700 bg-ink text-white shadow-pop">
          <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-2">
            <div>
              <span className="eyebrow !text-brand-400">The reward layer</span>
              <h2 className="display mt-3 text-4xl sm:text-5xl">
                Earn <span className="text-gradient">ByteCoins</span> at every step.
              </h2>
              <p className="mt-4 max-w-md leading-relaxed text-muted-fg">
                ByteCoins (BC) are the hackathon&apos;s reward currency. Every action earns you BC —
                from registering to winning. Top holders climb the live leaderboard and unlock perks.
              </p>
              <Link href="/register" className="mt-7 inline-block">
                <Button size="lg" variant="signal">
                  Start earning <ArrowUpRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="space-y-2.5">
              {BC_RULES.map((rule) => {
                const Icon = BC_ICONS[rule.icon] ?? Coins;
                return (
                  <div
                    key={rule.key}
                    className="flex items-center gap-3 rounded-xl border border-ink-700 bg-ink-900 px-4 py-3"
                  >
                    <div className="grid h-9 w-9 place-items-center rounded-lg bg-brand/15 text-brand-400">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <span className="text-sm text-white/90">{rule.label}</span>
                    <span className="ml-auto font-mono text-sm font-semibold text-signal">+{rule.amount} BC</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Schedule (clean stepped timeline, no train) ───────────────
export function Schedule() {
  return (
    <section id="schedule" className="scroll-mt-20 border-y border-line bg-paper py-24">
      <div className="container">
        <SectionHeader eyebrow="Timeline" title="The road to demo day" />
        <div className="mx-auto mt-14 max-w-3xl">
          <ol className="relative border-l border-line">
            {SCHEDULE.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 40} className="relative ml-6 pb-8 last:pb-0">
                <span className="absolute -left-[1.6rem] grid h-7 w-7 place-items-center rounded-full border border-line bg-paper">
                  <span className="h-2 w-2 rounded-full bg-brand" />
                </span>
                <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3">
                  <time className="font-mono text-xs font-medium uppercase tracking-wider text-brand-600">
                    {step.date}
                  </time>
                  <h3 className="text-base font-semibold tracking-tight">{step.title}</h3>
                </div>
                <p className="mt-1 text-sm text-muted">{step.detail}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

// ── Prizes strip ──────────────────────────────────────────────
export function Prizes() {
  return (
    <section className="py-24">
      <div className="container">
        <SectionHeader eyebrow="Prizes" title="What you're playing for" />
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {PRIZES.map((p, i) => (
            <Reveal key={p.place} delay={i * 70}>
              <div
                className={`flex h-full flex-col rounded-2xl border p-7 ${
                  i === 0 ? "border-brand/30 bg-brand-50/60 shadow-pop" : "border-line bg-paper shadow-card"
                }`}
              >
                <span className="mono-chip uppercase tracking-widest text-muted">{p.place}</span>
                <div className="display mt-3 text-4xl text-ink">{p.amount}</div>
                <div className="mt-1 font-mono text-sm text-signal-600">+{p.bc} ByteCoins</div>
                <p className="mt-4 text-sm text-muted">{p.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-muted">
          Plus a <span className="font-medium text-ink">₹10–15K prize for the best project in each of the 6 tracks.</span>
        </p>
      </div>
    </section>
  );
}

// ── Sponsors ──────────────────────────────────────────────────
const TIERS = [
  { label: "Title Partner", items: ["YOUR LOGO HERE"], big: true },
  { label: "Gold Sponsors", items: ["SPONSOR A", "SPONSOR B"] },
  { label: "Community Partners", items: ["Devfolio", "PARTNER C", "PARTNER D"] },
];

export function Sponsors() {
  return (
    <section id="sponsors" className="scroll-mt-20 border-y border-line bg-paper py-24">
      <div className="container">
        <SectionHeader eyebrow="Backed by" title="Sponsors & partners" sub="Want to put your brand in front of 1,200+ builders? Let's talk." />
        <div className="mt-14 space-y-10">
          {TIERS.map((tier) => (
            <div key={tier.label}>
              <div className="mb-4 flex items-center gap-4">
                <div className="h-px flex-1 bg-line" />
                <span className="mono-chip uppercase tracking-widest text-muted">{tier.label}</span>
                <div className="h-px flex-1 bg-line" />
              </div>
              <div className="flex flex-wrap items-center justify-center gap-4">
                {tier.items.map((s) => (
                  <div
                    key={s}
                    className={`grid place-items-center rounded-xl border border-dashed border-line bg-paper-50 font-mono text-muted ${
                      tier.big ? "h-24 w-72 text-lg" : "h-16 w-44 text-sm"
                    }`}
                  >
                    {s}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
