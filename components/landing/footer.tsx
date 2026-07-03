import Link from "next/link";
import { EVENT } from "@/lib/constants";

const COLS = [
  {
    title: "Event",
    links: [
      { label: "Tracks", href: "#tracks" },
      { label: "ByteCoins", href: "#bytecoins" },
      { label: "Schedule", href: "#schedule" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "Register", href: "/register" },
      { label: "Sign in", href: "/login" },
      { label: "Dashboard", href: "/dashboard" },
      { label: "Leaderboard", href: "/leaderboard" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Discord", href: "#" },
      { label: "Twitter / X", href: "#" },
      { label: "Instagram", href: "#" },
      { label: "LinkedIn", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="container py-16">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink font-mono text-sm text-white">B</span>
              ByteBraniacs
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted">{EVENT.tagline}</p>
            <p className="mt-4 text-sm text-muted">
              <a href={`mailto:${EVENT.contactEmail}`} className="hover:text-ink">
                {EVENT.contactEmail}
              </a>
            </p>
          </div>
          {COLS.map((col) => (
            <div key={col.title}>
              <div className="mono-chip uppercase tracking-widest text-muted">{col.title}</div>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm text-muted transition-colors hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-sm text-muted sm:flex-row">
          <span>© {EVENT.edition} ByteBraniacs · All rights reserved.</span>
          <span className="font-mono text-xs">{EVENT.dates} · India</span>
        </div>
      </div>
    </footer>
  );
}
