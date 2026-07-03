"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Hexagon, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Select, Label } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { BC_RULES } from "@/lib/constants";

type TeamLite = { id: string; team_name: string; team_code: string };

export function ByteCoinsConsole({ teams }: { teams: TeamLite[] }) {
  const router = useRouter();
  const [teamId, setTeamId] = useState(teams[0]?.id ?? "");
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("manual_admin");
  const [note, setNote] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    setBusy(true);
    try {
      const res = await fetch("/api/bytecoins/award", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ team_id: teamId, amount: Number(amount), reason, note }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMsg({ ok: false, text: data.error ?? "Failed" });
      } else {
        setMsg({ ok: true, text: `${Number(amount) >= 0 ? "Awarded" : "Deducted"} ${Math.abs(Number(amount))} BC.` });
        setAmount("");
        setNote("");
        router.refresh();
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card>
      <CardContent>
        <div className="flex items-center gap-2 text-muted">
          <Hexagon className="h-4 w-4 text-brand" />
          <h2 className="text-sm font-semibold uppercase tracking-wide">Award / deduct ByteCoins</h2>
        </div>

        <form onSubmit={submit} className="mt-4 space-y-4">
          <div>
            <Label htmlFor="team">Team</Label>
            <Select id="team" value={teamId} onChange={(e) => setTeamId(e.target.value)}>
              {!teams.length && <option value="">No teams yet</option>}
              {teams.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.team_name} · {t.team_code}
                </option>
              ))}
            </Select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="reason">Reason</Label>
              <Select id="reason" value={reason} onChange={(e) => setReason(e.target.value)}>
                <option value="manual_admin">Manual adjustment</option>
                {BC_RULES.map((r) => (
                  <option key={r.key} value={r.key}>
                    {r.label} (+{r.amount})
                  </option>
                ))}
                <option value="penalty">Penalty</option>
              </Select>
            </div>
            <div>
              <Label htmlFor="amount">Amount (negative to deduct)</Label>
              <Input
                id="amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="e.g. 100 or -50"
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="note">Note (optional)</Label>
            <Input id="note" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Visible in the team's ledger" />
          </div>

          {msg && (
            <p
              className={`rounded-lg border px-3 py-2 text-sm ${
                msg.ok ? "border-signal/20 bg-signal-50 text-signal-600" : "border-danger/20 bg-danger/5 text-danger"
              }`}
            >
              {msg.text}
            </p>
          )}

          <Button type="submit" disabled={busy || !teamId}>
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Apply
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
