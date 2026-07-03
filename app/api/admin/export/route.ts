import * as XLSX from "xlsx";
import { createServiceClient } from "@/lib/supabase/server";
import { requireStaff } from "@/lib/auth";
import { TRACK_LABEL, type TrackSlug } from "@/lib/constants";
import { formatDate } from "@/lib/utils";

export const runtime = "nodejs";

function fmtPerson(m?: { full_name: string; email: string; phone: string | null }) {
  if (!m) return "";
  return `${m.full_name} <${m.email}>${m.phone ? ` (${m.phone})` : ""}`;
}

/** One-click XLSX export of all registrations (teams + members) and the solo pool. */
export async function GET() {
  const auth = await requireStaff();
  if (!auth.ok) return new Response(JSON.stringify({ error: auth.error }), { status: auth.status });

  const db = createServiceClient();

  const [{ data: teams }, { data: members }, { data: solos }] = await Promise.all([
    db.from("teams").select("*").order("created_at", { ascending: true }),
    db.from("team_members").select("*").order("member_order"),
    db.from("solo_participants").select("*").order("created_at", { ascending: true }),
  ]);

  const byTeam = new Map<string, typeof members>();
  (members ?? []).forEach((m) => {
    const arr = byTeam.get(m.team_id) ?? [];
    arr.push(m);
    byTeam.set(m.team_id, arr as any);
  });

  // ── Teams sheet ──────────────────────────────────────────────
  const teamRows = (teams ?? []).map((t) => {
    const ms = (byTeam.get(t.id) ?? []).slice().sort((a, b) => a.member_order - b.member_order);
    const leader = ms.find((m) => m.is_leader) ?? ms[0];
    const m2 = ms.filter((m) => !m.is_leader)[0];
    const m3 = ms.filter((m) => !m.is_leader)[1];
    return {
      "Team ID": t.team_code,
      "Team Name": t.team_name,
      "Team Type": t.team_type,
      "Leader Name": leader?.full_name ?? "",
      "Leader Email": leader?.email ?? "",
      "Leader Phone": leader?.phone ?? "",
      "Member 2": fmtPerson(m2),
      "Member 3": fmtPerson(m3),
      College: t.college,
      Department: t.department ?? "",
      "Academic Year": t.academic_year ?? "",
      Track: TRACK_LABEL[t.track as TrackSlug] ?? t.track,
      "Registration Date": formatDate(t.created_at),
      Status: t.status,
      "ByteCoins Balance": t.bc_balance,
    };
  });

  // ── Solo pool sheet ──────────────────────────────────────────
  const soloRows = (solos ?? []).map((s) => ({
    Name: s.full_name,
    Email: s.email,
    Phone: s.phone ?? "",
    College: s.college ?? "",
    Department: s.department ?? "",
    "Academic Year": s.academic_year ?? "",
    "Preferred Track": TRACK_LABEL[s.preferred_track as TrackSlug] ?? s.preferred_track,
    Matched: s.matched ? "Yes" : "No",
    "Joined Date": formatDate(s.created_at),
  }));

  const wb = XLSX.utils.book_new();
  const wsTeams = XLSX.utils.json_to_sheet(teamRows.length ? teamRows : [{ "Team ID": "No registrations yet" }]);
  wsTeams["!cols"] = [
    { wch: 14 }, { wch: 22 }, { wch: 10 }, { wch: 18 }, { wch: 26 }, { wch: 16 },
    { wch: 34 }, { wch: 34 }, { wch: 24 }, { wch: 18 }, { wch: 14 }, { wch: 18 },
    { wch: 20 }, { wch: 10 }, { wch: 16 },
  ];
  XLSX.utils.book_append_sheet(wb, wsTeams, "Teams");

  const wsSolo = XLSX.utils.json_to_sheet(soloRows.length ? soloRows : [{ Name: "No solo participants yet" }]);
  wsSolo["!cols"] = [{ wch: 18 }, { wch: 26 }, { wch: 16 }, { wch: 24 }, { wch: 18 }, { wch: 14 }, { wch: 18 }, { wch: 10 }, { wch: 16 }];
  XLSX.utils.book_append_sheet(wb, wsSolo, "Solo Pool");

  const buf = XLSX.write(wb, { bookType: "xlsx", type: "array" }) as ArrayBuffer;
  const stamp = new Date().toISOString().slice(0, 10);

  return new Response(buf, {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="bytebraniacs-registrations-${stamp}.xlsx"`,
      "Cache-Control": "no-store",
    },
  });
}
