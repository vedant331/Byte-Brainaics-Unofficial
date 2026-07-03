"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, LogOut, Hexagon } from "lucide-react";
import { cn, initials } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import type { UserRole } from "@/lib/types/database";

export function TopNav({
  name,
  role,
  bcBalance,
}: {
  name: string;
  role: UserRole;
  bcBalance: number;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/team", label: "Team" },
    { href: "/wallet", label: "Wallet" },
    { href: "/leaderboard", label: "Leaderboard" },
  ];
  if (role === "admin" || role === "core_team") links.push({ href: "/admin", label: "Admin" });

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/80 backdrop-blur-xl">
      <div className="container flex h-16 items-center gap-6">
        <Link href="/dashboard" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink font-mono text-sm text-white">B</span>
          <span className="hidden sm:inline">ByteBraniacs</span>
        </Link>

        <nav className="hidden flex-1 items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive(l.href) ? "bg-paper-100 text-ink" : "text-muted hover:bg-paper-100 hover:text-ink"
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <Link
            href="/wallet"
            className="hidden items-center gap-1.5 rounded-full border border-brand/20 bg-brand-50 px-3 py-1.5 font-mono text-xs font-semibold text-brand-700 sm:flex"
          >
            <Hexagon className="h-3.5 w-3.5" />
            {bcBalance} BC
          </Link>
          <div className="hidden items-center gap-2 sm:flex">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-xs font-semibold text-white">
              {initials(name)}
            </span>
          </div>
          <button
            onClick={signOut}
            className="hidden items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm text-muted hover:bg-paper-100 hover:text-ink sm:flex"
            title="Sign out"
          >
            <LogOut className="h-4 w-4" />
          </button>
          <button
            className="grid h-10 w-10 place-items-center rounded-lg hover:bg-paper-100 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-paper px-6 py-4 md:hidden">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-medium">{name}</span>
            <span className="rounded-full bg-brand-50 px-3 py-1 font-mono text-xs font-semibold text-brand-700">
              {bcBalance} BC
            </span>
          </div>
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2.5 text-sm font-medium",
                  isActive(l.href) ? "bg-paper-100 text-ink" : "text-muted hover:bg-paper-100"
                )}
              >
                {l.label}
              </Link>
            ))}
            <button
              onClick={signOut}
              className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-danger hover:bg-danger/5"
            >
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
