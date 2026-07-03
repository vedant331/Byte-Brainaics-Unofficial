import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { requireStaff } from "@/lib/auth";

const REGISTRATION_REWARD = 50;

/** Approve or reject a team registration. Approval credits +50 BC to the team (once). */
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireStaff();
  if (!auth.ok) return NextResponse.json({ error: auth.error }, { status: auth.status });

  const { id } = await params;
  const { status } = await req.json().catch(() => ({}));
  if (!["approved", "rejected"].includes(status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const db = createServiceClient();

  const { data: team, error } = await db
    .from("teams")
    .update({ status, reviewed_by: auth.userId, reviewed_at: new Date().toISOString() })
    .eq("id", id)
    .select("id, status, team_name")
    .single();
  if (error || !team) {
    return NextResponse.json({ error: error?.message ?? "Team not found" }, { status: 404 });
  }

  if (status === "approved") {
    // Idempotent: only award the registration bonus once.
    const { data: existing } = await db
      .from("bc_transactions")
      .select("id")
      .eq("team_id", id)
      .eq("reason", "registration")
      .maybeSingle();
    if (!existing) {
      await db.from("bc_transactions").insert({
        team_id: id,
        reason: "registration",
        amount: REGISTRATION_REWARD,
        note: "Team registration approved",
        created_by: auth.userId,
      });
    }
  }

  return NextResponse.json({ ok: true, team });
}
