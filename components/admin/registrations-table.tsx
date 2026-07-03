"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, X, ChevronDown, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TRACK_LABEL, type TrackSlug } from "@/lib/constants";
import type { RegStatus } from "@/lib/types/database";

type Member = { full_name: string; email: string; phone: string | null; is_leader: boolean };
export type AdminTeam = {
  id: string;
  team_code: string;
  team_name: string;
  track: string;
  college: string;
  status: RegStatus;
  bc_balance: number;
  members: Member[];
};

const STATUS_VARIANT = { pending: "amber", approved: "signal", rejected: "danger" } as const;
const FILTERS: (RegStatus | "all")[] = ["pending", "approved", "rejected", "all"];

export function RegistrationsTable({ teams }: { teams: AdminTeam[] }) {
  const router = useRouter();
  const [filter, setFilter] = useState<RegStatus | "all">("pending");
  const [busy, setBusy] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  const shown = teams.filter((t) => filter === "all" || t.status === filter);

  async function review(id: string, status: "approved" | "rejected") {
    setBusy(id);
    try {
      const res = await fetch(`/api/admin/registrations/${id}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.ok) router.refresh();
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {FILTERS.map((f) => {
          const count = f === "all" ? teams.length : teams.filter((t) => t.status === f).length;
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-sm font-medium capitalize transition-colors",
                filter === f ? "bg-ink text-white" : "bg-paper text-muted hover:bg-paper-100"
              )}
            >
              {f} <span className="font-mono text-xs opacity-70">({count})</span>
            </button>
          );
        })}
      </div>

      {!shown.length && (
        <p className="rounded-xl border border-dashed border-line bg-paper px-4 py-12 text-center text-sm text-muted">
          No {filter !== "all" ? filter : ""} registrations.
        </p>
      )}

      <div className="space-y-2.5">
        {shown.map((t) => (
          <div key={t.id} className="rounded-xl border border-line bg-paper">
            <div className="flex flex-wrap items-center gap-3 p-4">
              <button
                onClick={() => setExpanded(expanded === t.id ? null : t.id)}
                className="flex min-w-0 flex-1 items-center gap-3 text-left"
              >
                <ChevronDown
                  className={cn("h-4 w-4 shrink-0 text-muted transition-transform", expanded === t.id && "rotate-180")}
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="truncate font-medium text-ink">{t.team_name}</span>
                    <span className="font-mono text-xs text-muted">{t.team_code}</span>
                  </div>
                  <div className="truncate text-xs text-muted">
                    {(TRACK_LABEL[t.track as TrackSlug] ?? t.track)} · {t.college}
                  </div>
                </div>
              </button>

              <Badge variant={STATUS_VARIANT[t.status]}>{t.status}</Badge>

              {t.status === "pending" && (
                <div className="flex gap-2">
                  <Button size="sm" variant="signal" onClick={() => review(t.id, "approved")} disabled={busy === t.id}>
                    {busy === t.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                    Approve
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => review(t.id, "rejected")} disabled={busy === t.id}>
                    <X className="h-4 w-4" /> Reject
                  </Button>
                </div>
              )}
            </div>

            {expanded === t.id && (
              <div className="border-t border-line bg-paper-50 px-4 py-3">
                <div className="grid gap-2 sm:grid-cols-3">
                  {t.members.map((m, i) => (
                    <div key={i} className="rounded-lg border border-line bg-paper p-2.5 text-xs">
                      <div className="font-medium text-ink">
                        {m.full_name} {m.is_leader && <span className="text-brand-600">· Leader</span>}
                      </div>
                      <div className="text-muted">{m.email}</div>
                      {m.phone && <div className="text-muted">{m.phone}</div>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
