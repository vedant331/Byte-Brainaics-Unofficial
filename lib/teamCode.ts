import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/types/database";

// Avoid ambiguous characters (0/O, 1/I) for codes read off a screen or badge.
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function randomSegment(len: number) {
  let out = "";
  for (let i = 0; i < len; i++) {
    out += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
  }
  return out;
}

/**
 * Generates a unique team code of the form BB2026-XXXXX, verified against the DB.
 * Retries on the rare collision; gives up after a sane number of attempts.
 */
export async function generateTeamCode(
  supabase: SupabaseClient<Database>
): Promise<string> {
  for (let attempt = 0; attempt < 12; attempt++) {
    const code = `BB2026-${randomSegment(5)}`;
    const { data, error } = await supabase
      .from("teams")
      .select("id")
      .eq("team_code", code)
      .maybeSingle();
    if (error) throw error;
    if (!data) return code;
  }
  throw new Error("Could not generate a unique team code, please retry.");
}
