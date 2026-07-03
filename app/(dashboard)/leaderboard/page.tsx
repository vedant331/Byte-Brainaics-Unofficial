import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent } from "@/components/ui/card";
import { TRACK_LABEL, type TrackSlug } from "@/lib/constants";

export const metadata: Metadata = { title: "Leaderboard" };

const MEDAL = ["🥇", "🥈", "🥉"];

export default async function LeaderboardPage() {
  const supabase = await createClient();
  const { data: teams } = await supabase
    .from("teams")
    .select("id, team_name, college, track, bc_balance, status")
    .order("bc_balance", { ascending: false })
    .order("created_at", { ascending: true })
    .limit(50);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="display text-3xl text-ink">Leaderboard</h1>
        <p className="mt-1 text-muted">Live team rankings by ByteCoins earned.</p>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="grid grid-cols-[3rem_1fr_auto] items-center gap-3 border-b border-line px-5 py-3 text-xs font-medium uppercase tracking-wider text-muted">
            <span>Rank</span>
            <span>Team</span>
            <span className="text-right">ByteCoins</span>
          </div>
          {!teams?.length && (
            <p className="px-5 py-12 text-center text-sm text-muted">No teams ranked yet.</p>
          )}
          {teams?.map((t, i) => (
            <div
              key={t.id}
              className="grid grid-cols-[3rem_1fr_auto] items-center gap-3 border-b border-line px-5 py-3.5 last:border-0"
            >
              <span className="text-center font-mono text-sm font-semibold text-muted">
                {i < 3 ? <span className="text-lg">{MEDAL[i]}</span> : `#${i + 1}`}
              </span>
              <div className="min-w-0">
                <div className="truncate font-medium text-ink">{t.team_name}</div>
                <div className="truncate text-xs text-muted">
                  {(TRACK_LABEL[t.track as TrackSlug] ?? t.track)} · {t.college}
                </div>
              </div>
              <span className="text-right font-mono text-sm font-bold text-brand-700">
                {t.bc_balance} BC
              </span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
