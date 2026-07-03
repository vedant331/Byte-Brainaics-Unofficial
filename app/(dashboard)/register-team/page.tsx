import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { RegisterTeamForm } from "@/components/team/register-team-form";

export const metadata: Metadata = { title: "Register" };

export default async function RegisterTeamPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // Already on a team? Send to team page.
  const { data: membership } = await supabase
    .from("team_members")
    .select("team_id")
    .eq("user_id", user.id)
    .maybeSingle();
  if (membership) redirect("/team");

  // Already in solo pool? Send to dashboard.
  const { data: solo } = await supabase
    .from("solo_participants")
    .select("id")
    .eq("user_id", user.id)
    .maybeSingle();
  if (solo) redirect("/dashboard");

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, email")
    .eq("id", user.id)
    .single();

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-8">
        <span className="eyebrow">Step 2 of 2</span>
        <h1 className="display mt-2 text-3xl text-ink">Register for ByteBraniacs</h1>
        <p className="mt-2 text-muted">
          Choose how you&apos;re entering. Teams must have exactly 3 members; solo builders get matched.
        </p>
      </div>
      <RegisterTeamForm defaultName={profile?.full_name ?? ""} defaultEmail={profile?.email ?? user.email ?? ""} />
    </div>
  );
}
