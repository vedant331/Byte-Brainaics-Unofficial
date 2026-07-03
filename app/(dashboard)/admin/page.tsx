import Link from "next/link";
import type { Metadata } from "next";
import { Users, UserPlus, CheckCircle2, Clock, XCircle, Hexagon, ArrowRight } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent } from "@/components/ui/card";
import { formatNumber } from "@/lib/utils";

export const metadata: Metadata = { title: "Admin" };

export default async function AdminOverview() {
  const supabase = await createClient();

  const [
    teamsTotal,
    approved,
    pending,
    rejected,
    participants,
    solos,
    bc,
  ] = await Promise.all([
    supabase.from("teams").select("*", { count: "exact", head: true }),
    supabase.from("teams").select("*", { count: "exact", head: true }).eq("status", "approved"),
    supabase.from("teams").select("*", { count: "exact", head: true }).eq("status", "pending"),
    supabase.from("teams").select("*", { count: "exact", head: true }).eq("status", "rejected"),
    supabase.from("profiles").select("*", { count: "exact", head: true }),
    supabase.from("solo_participants").select("*", { count: "exact", head: true }),
    supabase.from("bc_transactions").select("amount").gt("amount", 0),
  ]);

  const bcIssued = (bc.data ?? []).reduce((sum, r) => sum + r.amount, 0);
  const total = teamsTotal.count ?? 0;
  const a = approved.count ?? 0;
  const p = pending.count ?? 0;
  const r = rejected.count ?? 0;

  const stats = [
    { label: "Total teams", value: total, icon: Users },
    { label: "Participants", value: participants.count ?? 0, icon: Users },
    { label: "Solo pool", value: solos.count ?? 0, icon: UserPlus },
    { label: "ByteCoins issued", value: bcIssued, icon: Hexagon, mono: true },
  ];

  const breakdown = [
    { label: "Approved", value: a, color: "bg-signal", icon: CheckCircle2, tone: "text-signal-600" },
    { label: "Pending", value: p, color: "bg-amber", icon: Clock, tone: "text-amber" },
    { label: "Rejected", value: r, color: "bg-danger", icon: XCircle, tone: "text-danger" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="mono-chip uppercase tracking-widest text-muted">{s.label}</span>
                <s.icon className="h-4 w-4 text-muted" />
              </div>
              <div className="display mt-3 text-3xl text-ink">{formatNumber(s.value)}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardContent>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">Registration status</h2>
            <div className="mt-4 space-y-3">
              {breakdown.map((b) => {
                const pct = total ? Math.round((b.value / total) * 100) : 0;
                return (
                  <div key={b.label}>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span className="flex items-center gap-1.5 font-medium text-ink">
                        <b.icon className={`h-4 w-4 ${b.tone}`} /> {b.label}
                      </span>
                      <span className="font-mono text-muted">
                        {b.value} · {pct}%
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-paper-100">
                      <div className={`h-full rounded-full ${b.color}`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">Quick actions</h2>
            <div className="mt-4 space-y-2">
              {[
                { href: "/admin/registrations", label: `Review ${p} pending` },
                { href: "/admin/solo-pool", label: "Solo pool" },
                { href: "/admin/bytecoins", label: "ByteCoins console" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="flex items-center justify-between rounded-lg border border-line bg-paper-50 px-3.5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-brand/30 hover:bg-brand-50/40"
                >
                  {l.label}
                  <ArrowRight className="h-4 w-4 text-muted" />
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
