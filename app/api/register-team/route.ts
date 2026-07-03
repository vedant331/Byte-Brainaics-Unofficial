import { NextResponse } from "next/server";
import { createClient, createServiceClient } from "@/lib/supabase/server";
import { registrationSchema } from "@/lib/validations";
import { generateTeamCode } from "@/lib/teamCode";

export async function POST(req: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "You must be signed in." }, { status: 401 });

  const json = await req.json().catch(() => null);
  const parsed = registrationSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid form data" },
      { status: 400 }
    );
  }
  const input = parsed.data;
  const db = createServiceClient();

  // Prevent duplicate registration.
  const [{ data: existingMember }, { data: existingSolo }] = await Promise.all([
    db.from("team_members").select("id").eq("user_id", user.id).maybeSingle(),
    db.from("solo_participants").select("id").eq("user_id", user.id).maybeSingle(),
  ]);
  if (existingMember || existingSolo) {
    return NextResponse.json({ error: "You have already registered." }, { status: 409 });
  }

  // ── Solo path ───────────────────────────────────────────────
  if (input.type === "solo") {
    const { error } = await db.from("solo_participants").insert({
      user_id: user.id,
      full_name: input.full_name,
      email: input.email,
      phone: input.phone,
      college: input.college,
      department: input.department,
      academic_year: input.academic_year,
      preferred_track: input.preferred_track,
    });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });

    await db
      .from("profiles")
      .update({
        phone: input.phone,
        college: input.college,
        department: input.department,
        academic_year: input.academic_year,
      })
      .eq("id", user.id);

    return NextResponse.json({ ok: true, type: "solo" });
  }

  // ── Team path ───────────────────────────────────────────────
  let teamCode: string;
  try {
    teamCode = await generateTeamCode(db);
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 500 });
  }

  const { data: team, error: teamErr } = await db
    .from("teams")
    .insert({
      team_code: teamCode,
      team_name: input.team_name,
      team_type: "team",
      college: input.college,
      department: input.department,
      academic_year: input.academic_year,
      track: input.track,
      leader_id: user.id,
      status: "pending",
    })
    .select()
    .single();
  if (teamErr || !team) {
    return NextResponse.json({ error: teamErr?.message ?? "Could not create team" }, { status: 500 });
  }

  const members = [
    { ...input.leader, is_leader: true, member_order: 1, user_id: user.id },
    { ...input.member2, is_leader: false, member_order: 2, user_id: null },
    { ...input.member3, is_leader: false, member_order: 3, user_id: null },
  ].map((m) => ({
    team_id: team.id,
    user_id: m.user_id,
    full_name: m.full_name,
    email: m.email,
    phone: m.phone,
    is_leader: m.is_leader,
    member_order: m.member_order,
  }));

  const { error: memberErr } = await db.from("team_members").insert(members);
  if (memberErr) {
    // Roll back the orphaned team.
    await db.from("teams").delete().eq("id", team.id);
    return NextResponse.json({ error: memberErr.message }, { status: 500 });
  }

  // Create the pending registration record on the leader's profile too.
  await db
    .from("profiles")
    .update({
      phone: input.leader.phone,
      college: input.college,
      department: input.department,
      academic_year: input.academic_year,
    })
    .eq("id", user.id);

  return NextResponse.json({ ok: true, type: "team", team_code: team.team_code });
}
