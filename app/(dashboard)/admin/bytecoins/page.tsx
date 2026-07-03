import { createClient } from "@/lib/supabase/server";
import { ByteCoinsConsole } from "@/components/admin/bytecoins-console";
import { Card, CardContent } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";

export default async function AdminByteCoinsPage() {
  const supabase = await createClient();

  const { data: teams } = await supabase
    .from("teams")
    .select("id, team_name, team_code")
    .order("team_name");

  const { data: recent } = await supabase
    .from("bc_transactions")
    .select("id, amount, reason, note, created_at, team_id")
    .order("created_at", { ascending: false })
    .limit(15);

  const teamName = new Map((teams ?? []).map((t) => [t.id, t.team_name]));

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ByteCoinsConsole teams={teams ?? []} />

      <Card>
        <CardContent>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">Recent ledger activity</h2>
          <div className="mt-4 space-y-1">
            {!recent?.length && <p className="py-8 text-center text-sm text-muted">No transactions yet.</p>}
            {recent?.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between border-b border-line py-2.5 text-sm last:border-0">
                <div className="min-w-0">
                  <div className="truncate font-medium text-ink">
                    {(tx.team_id && teamName.get(tx.team_id)) || "—"}
                  </div>
                  <div className="truncate text-xs text-muted">
                    {tx.reason.replace(/_/g, " ")} · {formatDate(tx.created_at)}
                  </div>
                </div>
                <span className={`font-mono font-semibold ${tx.amount >= 0 ? "text-signal-600" : "text-danger"}`}>
                  {tx.amount >= 0 ? "+" : ""}
                  {tx.amount}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
