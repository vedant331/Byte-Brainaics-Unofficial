import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { requireStaff } from "@/lib/auth";
import { awardSchema } from "@/lib/validations";

/** Admin-only: award or deduct ByteCoins. Writes the ledger; the DB trigger updates balances. */
export async function POST(req: Request) {
  const auth = await requireStaff();
  if (!auth.ok) return NextResponse.json({ error: auth.error }, { status: auth.status });

  const parsed = awardSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid data" }, { status: 400 });
  }
  const { team_id, user_id, amount, reason, note } = parsed.data;
  if (!team_id && !user_id) {
    return NextResponse.json({ error: "Provide a team_id or user_id" }, { status: 400 });
  }

  const db = createServiceClient();

  // Validate the target exists to avoid silent no-ops.
  if (team_id) {
    const { data } = await db.from("teams").select("id").eq("id", team_id).maybeSingle();
    if (!data) return NextResponse.json({ error: "Team not found" }, { status: 404 });
  }
  if (user_id) {
    const { data } = await db.from("profiles").select("id").eq("id", user_id).maybeSingle();
    if (!data) return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  const { data: tx, error } = await db
    .from("bc_transactions")
    .insert({ team_id: team_id ?? null, user_id: user_id ?? null, amount, reason, note: note ?? null, created_by: auth.userId })
    .select()
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ ok: true, transaction: tx });
}
