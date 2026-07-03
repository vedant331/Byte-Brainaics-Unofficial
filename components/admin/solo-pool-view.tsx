"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { TRACK_LABEL, type TrackSlug } from "@/lib/constants";
import { initials } from "@/lib/utils";

type Solo = {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  college: string | null;
  department: string | null;
  preferred_track: string;
  matched: boolean;
};

export function SoloPoolView({ solos }: { solos: Solo[] }) {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return solos;
    return solos.filter((p) =>
      [p.full_name, p.email, p.college ?? "", p.department ?? ""].some((v) => v.toLowerCase().includes(s))
    );
  }, [q, solos]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="relative max-w-sm flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, email, college…" className="pl-9" />
        </div>
        <span className="mono-chip text-muted">
          {filtered.length} / {solos.length}
        </span>
      </div>

      {!filtered.length && (
        <p className="rounded-xl border border-dashed border-line bg-paper px-4 py-12 text-center text-sm text-muted">
          {solos.length ? "No matches." : "No solo participants yet."}
        </p>
      )}

      <div className="grid gap-2.5 sm:grid-cols-2">
        {filtered.map((p) => (
          <div key={p.id} className="flex items-center gap-3 rounded-xl border border-line bg-paper p-3.5">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-sm font-semibold text-white">
              {initials(p.full_name)}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="truncate font-medium text-ink">{p.full_name}</span>
                <Badge variant={p.matched ? "signal" : "amber"}>{p.matched ? "matched" : "waiting"}</Badge>
              </div>
              <div className="truncate text-xs text-muted">{p.email}</div>
              <div className="truncate text-xs text-muted">
                {(TRACK_LABEL[p.preferred_track as TrackSlug] ?? p.preferred_track)}
                {p.college ? ` · ${p.college}` : ""}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
