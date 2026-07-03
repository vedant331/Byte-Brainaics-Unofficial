/**
 * Single source of truth for event content used across the app.
 * Tracks/coins are referenced by both the public site and the dashboards.
 */

export const EVENT = {
  name: "ByteBraniacs",
  edition: "2026",
  tagline: "Build bold. Ship fast. Win big.",
  dates: "November 7–8, 2026",
  durationHrs: 36,
  startsAt: "2026-11-07T09:00:00+05:30",
  registerDeadline: "2026-10-10T23:59:00+05:30",
  contactEmail: "hello@bytebraniacs.dev",
} as const;

export type TrackSlug =
  | "ai_ml"
  | "agentic_ai"
  | "iot_sustainability"
  | "healthtech"
  | "blockchain_fintech"
  | "open_innovation";

export interface Track {
  slug: TrackSlug;
  label: string;
  blurb: string;
  tags: string[];
  /** lucide-react icon name */
  icon: string;
}

export const TRACKS: Track[] = [
  {
    slug: "ai_ml",
    label: "AI / ML",
    blurb:
      "Train, fine-tune, and deploy. Intelligent systems that learn from data and act at scale.",
    tags: ["LLMs", "Vision", "MLOps", "NLP"],
    icon: "BrainCircuit",
  },
  {
    slug: "agentic_ai",
    label: "Agentic AI",
    blurb:
      "AI that acts, not just answers. Multi-step agents that use tools, reason, and finish goals.",
    tags: ["Agents", "Tool use", "RAG", "Multi-agent"],
    icon: "Bot",
  },
  {
    slug: "iot_sustainability",
    label: "IoT & Sustainability",
    blurb:
      "Sensor networks, edge compute, and green intelligence connecting the physical world.",
    tags: ["Edge", "Smart grid", "Green tech", "Sensors"],
    icon: "Leaf",
  },
  {
    slug: "healthtech",
    label: "HealthTech",
    blurb:
      "Diagnose faster, treat smarter, widen access. Tools for patients, clinicians, researchers.",
    tags: ["Health AI", "Access", "Diagnostics", "Wearables"],
    icon: "HeartPulse",
  },
  {
    slug: "blockchain_fintech",
    label: "Blockchain & Fintech",
    blurb:
      "Trustless systems, programmable money, and decentralized identity for the next decade.",
    tags: ["Contracts", "DeFi", "Web3", "Payments"],
    icon: "Link2",
  },
  {
    slug: "open_innovation",
    label: "Open Innovation",
    blurb:
      "No guardrails. Any domain, any stack. If it solves a real problem in 36 hours, it belongs.",
    tags: ["Any domain", "Impact", "Creative", "Social good"],
    icon: "Sparkles",
  },
];

export const TRACK_LABEL: Record<TrackSlug, string> = TRACKS.reduce(
  (acc, t) => ({ ...acc, [t.slug]: t.label }),
  {} as Record<TrackSlug, string>
);

export const ACADEMIC_YEARS = ["1st Year", "2nd Year", "3rd Year", "4th Year", "Postgraduate"] as const;

/** ByteCoins reward rules (kept in one place so UI + ledger agree). */
export const BC_RULES = [
  { key: "registration", label: "Team registration approved", amount: 50, icon: "ClipboardCheck" },
  { key: "idea_submission", label: "Submit your idea", amount: 100, icon: "Lightbulb" },
  { key: "shortlisted", label: "Shortlisted as finalist", amount: 150, icon: "BadgeCheck" },
  { key: "workshop", label: "Attend a workshop", amount: 75, icon: "GraduationCap" },
  { key: "final_submission", label: "Final project submission", amount: 200, icon: "Rocket" },
  { key: "track_win", label: "Win your track", amount: 200, icon: "Trophy" },
  { key: "grand_champion", label: "Grand Champion", amount: 1000, icon: "Crown" },
] as const;

export const PRIZES = [
  { place: "Grand Champion", amount: "₹1,00,000", bc: 1000, note: "Cash + trophy + sponsor perks" },
  { place: "1st Runner Up", amount: "₹50,000", bc: 600, note: "Cash + sponsor swag" },
  { place: "2nd Runner Up", amount: "₹25,000", bc: 400, note: "Cash + certificates" },
];

export const SCHEDULE = [
  { date: "Sep 1, 2026", title: "Registrations open", detail: "Form a team, pick a track, lock your slot." },
  { date: "Oct 10, 2026", title: "Registration deadline", detail: "Last call — no extensions." },
  { date: "Oct 18, 2026", title: "Idea submission opens", detail: "Upload problem + proposed solution." },
  { date: "Oct 25, 2026", title: "Idea deadline", detail: "Ideas lock; judging panel begins review." },
  { date: "Nov 1, 2026", title: "Finalists announced", detail: "Shortlisted teams earn +150 ByteCoins." },
  { date: "Nov 7, 2026", title: "Hacking begins — Day 1", detail: "36 hours on the clock." },
  { date: "Nov 8, 2026", title: "Demos & results", detail: "Pitch, judge, crown the winners." },
];

export const FAQ = [
  {
    q: "What is ByteBraniacs?",
    a: "A national 36-hour hackathon across six tracks with real prizes and a ByteCoins reward system. All submissions must be original and built entirely during the event.",
  },
  {
    q: "Who can participate?",
    a: "Any student enrolled in an undergraduate or postgraduate program at a recognized institution in India. No prior hackathon experience needed.",
  },
  {
    q: "What team sizes are allowed?",
    a: "Exactly two formats: a solo participant (we auto-match you into a team) or a team of exactly 3 members. No other sizes.",
  },
  {
    q: "Is there a registration fee?",
    a: "No. ByteBraniacs is completely free to participate in at every stage.",
  },
  {
    q: "What are ByteCoins?",
    a: "ByteCoins (BC) are the hackathon's reward currency. You earn them at every milestone — registering, submitting, attending workshops, and winning. Top earners climb the live leaderboard.",
  },
  {
    q: "Will accommodation be provided?",
    a: "Yes — accommodation and meals are provided for shortlisted outstation participants during the 36-hour event.",
  },
];
