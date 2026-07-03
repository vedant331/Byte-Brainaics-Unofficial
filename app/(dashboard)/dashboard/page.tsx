import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Hexagon, Users, User, CircleAlert, Trophy } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BC_RULES, TRACK_LABEL } from "@/lib/constants";
import type { TrackSlug } from "@/lib/constants";

export const metadata: Metadata = { title: "Dashboard" };

const STATUS_VARIANT = { pending: "amber", approved: "signal", rejected: "danger" } as const;

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, bc_balance")
    .eq("id", user!.id)
    .single();

  const { data: membership } = await supabase
    .from("team_members")
    .select("team_id")
    .eq("user_id", user!.id)
    .maybeSingle();

  let team = null;
  if (membership) {
    const { data } = await supabase
      .from("teams")
      .select("team_name, team_code, track, status, bc_balance")
      .eq("id", membership.team_id)
      .single();
    team = data;
  }

  const { data: solo } = await supabase
    .from("solo_participants")
    .select("matched")
    .eq("user_id", user!.id)
    .maybeSingle();

  const firstName = (profile?.full_name || "Builder").split(" ")[0];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="display text-3xl text-ink">Hi {firstName} 👋</h1>
        <p className="mt-1 text-muted">Here&apos;s where your ByteBraniacs run stands.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Registration status — spans 2 */}
        <Card className="lg:col-span-2">
          <CardContent>
            {team ? (
              <div>
                <div className="flex items-center justify-between">
                  <span className="mono-chip uppercase tracking-widest text-muted">Your team</span>
                  <Badge variant={STATUS_VARIANT[team.status]}>{team.status}</Badge>
                </div>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight">{team.team_name}</h2>
                <p className="mt-1 text-sm text-muted">
                  {TRACK_LABEL[team.track as TrackSlug] ?? team.track}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <span className="rounded-lg border border-line bg-paper-50 px-3 py-1.5 font-mono text-sm font-semibold tracking-widest">
                    {team.team_code}
                  </span>
                  <Link href="/team">
                    <Button variant="outline" size="sm">
                      Manage team <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            ) : solo ? (
              <div>
                <div className="flex items-center gap-2">
                  <User className="h-5 w-5 text-brand" />
                  <span className="mono-chip uppercase tracking-widest text-muted">Solo · matching pool</span>
                </div>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight">
                  {solo.matched ? "You've been matched!" : "You're in the pool"}
                </h2>
                <p className="mt-1 max-w-md text-sm text-muted">
                  {solo.matched
                    ? "Head to your team page to meet your squad."
                    : "We'll group you with two other solo builders into a team of 3 before the deadline."}
                </p>
                {solo.matched && (
                  <Link href="/team" className="mt-4 inline-block">
                    <Button variant="outline" size="sm">
                      View team <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                )}
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-2 text-amber">
                  <CircleAlert className="h-5 w-5" />
                  <span className="mono-chip uppercase tracking-widest">Action needed</span>
                </div>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight">Finish your registration</h2>
                <p className="mt-1 max-w-md text-sm text-muted">
                  You haven&apos;t registered yet. Enter as a team of 3 or join solo and we&apos;ll match you.
                </p>
                <Link href="/register-team" className="mt-4 inline-block">
                  <Button size="sm">
                    Register now <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>

        {/* ByteCoins */}
        <Card className="overflow-hidden">
          <CardContent>
            <div className="flex items-center gap-2 text-muted">
              <Hexagon className="h-4 w-4 text-brand" />
              <span className="mono-chip uppercase tracking-widest">ByteCoins</span>
            </div>
            <div className="display mt-3 text-4xl text-ink">{profile?.bc_balance ?? 0} BC</div>
            <div className="mt-1 text-sm text-muted">Your personal balance</div>
            <Link href="/wallet" className="mt-4 inline-block">
              <Button variant="outline" size="sm">
                View wallet <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Ways to earn */}
      <Card>
        <CardContent>
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">Ways to earn ByteCoins</h3>
            <Link href="/leaderboard" className="inline-flex items-center gap-1 text-sm text-brand-600 hover:underline">
              <Trophy className="h-4 w-4" /> Leaderboard
            </Link>
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {BC_RULES.map((r) => (
              <div key={r.key} className="flex items-center justify-between rounded-lg border border-line bg-paper-50 px-3.5 py-2.5">
                <span className="text-sm text-ink-800">{r.label}</span>
                <span className="font-mono text-sm font-semibold text-signal-600">+{r.amount}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
