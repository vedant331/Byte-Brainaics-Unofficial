import { createClient } from "@/lib/supabase/server";
import { RegistrationsTable, type AdminTeam } from "@/components/admin/registrations-table";

export default async function AdminRegistrationsPage() {
  const supabase = await createClient();

  const { data: teams } = await supabase
    .from("teams")
    .select("id, team_code, team_name, track, college, status, bc_balance")
    .order("created_at", { ascending: false });

  const ids = (teams ?? []).map((t) => t.id);
  const { data: members } = ids.length
    ? await supabase
        .from("team_members")
        .select("team_id, full_name, email, phone, is_leader, member_order")
        .in("team_id", ids)
        .order("member_order")
    : { data: [] as any[] };

  const byTeam = new Map<string, AdminTeam["members"]>();
  (members ?? []).forEach((m) => {
    const arr = byTeam.get(m.team_id) ?? [];
    arr.push({ full_name: m.full_name, email: m.email, phone: m.phone, is_leader: m.is_leader });
    byTeam.set(m.team_id, arr);
  });

  const rows: AdminTeam[] = (teams ?? []).map((t) => ({
    id: t.id,
    team_code: t.team_code,
    team_name: t.team_name,
    track: t.track,
    college: t.college,
    status: t.status,
    bc_balance: t.bc_balance,
    members: byTeam.get(t.id) ?? [],
  }));

  return <RegistrationsTable teams={rows} />;
}
