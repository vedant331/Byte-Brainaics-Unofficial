import { createClient } from "@/lib/supabase/server";
import type { Profile, UserRole } from "@/lib/types/database";

/** Returns the signed-in user + profile, or null. */
export async function getCurrentProfile(): Promise<Profile | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data } = await supabase.from("profiles").select("*").eq("id", user.id).single();
  return data;
}

const STAFF: UserRole[] = ["admin", "core_team"];

/**
 * Asserts the caller is staff. Returns { userId } on success, or an error tuple.
 * Use inside route handlers before any privileged write.
 */
export async function requireStaff(): Promise<
  { ok: true; userId: string } | { ok: false; status: number; error: string }
> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, status: 401, error: "Not signed in" };

  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (!profile || !STAFF.includes(profile.role)) {
    return { ok: false, status: 403, error: "Admin access required" };
  }
  return { ok: true, userId: user.id };
}
