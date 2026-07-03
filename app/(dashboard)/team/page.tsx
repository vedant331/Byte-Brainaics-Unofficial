import Link from "next/link";
import type { Metadata } from "next";
import { Crown, Mail, Phone, Users } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { TRACK_LABEL, type TrackSlug } from "@/lib/constants";
import { initials } from "@/lib/utils";

export const metadata: Metadata = { title: "Team" };

const STATUS_VARIANT = { pending: "amber", approved: "signal", rejected: "danger" } as const;

export default async function TeamPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: membership } = await supabase
    .from("team_members")
    .select("team_id")
    .eq("user_id", user!.id)
    .maybeSingle();

  // Solo (no team yet)
  if (!membership) {
    const { data: solo } = await supabase
      .from("solo_participants")
      .select("matched, preferred_track")
      .eq("user_id", user!.id)
      .maybeSingle();

    return (
      <div className="mx-auto max-w-xl">
        <Card>
          <CardContent className="text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600">
              <Users className="h-6 w-6" />
            </div>
            {solo ? (
              <>
                <h1 className="mt-4 text-xl font-semibold">You&apos;re in the matching pool</h1>
                <p className="mt-1 text-sm text-muted">
                  We&apos;ll group you with two other solo builders into a team of 3. Check back soon.
                </p>
                <Badge variant="brand" className="mt-4">
                  {solo.matched ? "Matched" : "Awaiting match"}
                </Badge>
              </>
            ) : (
              <>
                <h1 className="mt-4 text-xl font-semibold">No team yet</h1>
                <p className="mt-1 text-sm text-muted">Register as a team of 3 or join the solo pool.</p>
                <Link href="/register-team" className="mt-5 inline-block">
                  <Button>Register now</Button>
                </Link>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  const { data: team } = await supabase
    .from("teams")
    .select("*")
    .eq("id", membership.team_id)
    .single();

  const { data: members } = await supabase
    .from("team_members")
    .select("full_name, email, phone, is_leader, member_order")
    .eq("team_id", membership.team_id)
    .order("member_order");

  if (!team) return null;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Header card */}
      <Card>
        <CardContent>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="mono-chip uppercase tracking-widest text-muted">
                {TRACK_LABEL[team.track as TrackSlug] ?? team.track}
              </span>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight">{team.team_name}</h1>
              <p className="mt-1 text-sm text-muted">
                {team.college}
                {team.department ? ` · ${team.department}` : ""}
                {team.academic_year ? ` · ${team.academic_year}` : ""}
              </p>
            </div>
            <Badge variant={STATUS_VARIANT[team.status]}>{team.status}</Badge>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3 rounded-xl border border-line bg-paper-50 p-4">
            <div>
              <div className="mono-chip uppercase tracking-widest text-muted">Team code</div>
              <div className="font-mono text-xl font-bold tracking-widest text-ink">{team.team_code}</div>
            </div>
            <CopyButton value={team.team_code} className="ml-auto" />
          </div>

          <div className="mt-4 flex items-center gap-2 text-sm text-muted">
            <span className="font-mono text-base font-semibold text-brand-700">{team.bc_balance} BC</span>
            team ByteCoins
          </div>
        </CardContent>
      </Card>

      {/* Members */}
      <Card>
        <CardContent>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">
            Members ({members?.length ?? 0}/3)
          </h2>
          <div className="mt-4 space-y-2">
            {members?.map((m) => (
              <div
                key={m.member_order}
                className="flex flex-wrap items-center gap-3 rounded-xl border border-line bg-paper p-3.5"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-sm font-semibold text-white">
                  {initials(m.full_name)}
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="truncate font-medium text-ink">{m.full_name}</span>
                    {m.is_leader && (
                      <Badge variant="brand" className="gap-1">
                        <Crown className="h-3 w-3" /> Leader
                      </Badge>
                    )}
                  </div>
                  <div className="mt-0.5 flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-muted">
                    <span className="inline-flex items-center gap-1">
                      <Mail className="h-3 w-3" /> {m.email}
                    </span>
                    {m.phone && (
                      <span className="inline-flex items-center gap-1">
                        <Phone className="h-3 w-3" /> {m.phone}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
