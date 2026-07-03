import type { Metadata } from "next";
import { Hexagon, ArrowDownRight, ArrowUpRight } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent } from "@/components/ui/card";
import { BC_RULES } from "@/lib/constants";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Wallet" };

const REASON_LABEL: Record<string, string> = BC_RULES.reduce(
  (acc, r) => ({ ...acc, [r.key]: r.label }),
  {} as Record<string, string>
);

function humanize(reason: string) {
  return REASON_LABEL[reason] ?? reason.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export default async function WalletPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("bc_balance")
    .eq("id", user!.id)
    .single();

  const { data: txns } = await supabase
    .from("bc_transactions")
    .select("id, reason, amount, note, created_at")
    .eq("user_id", user!.id)
    .order("created_at", { ascending: false })
    .limit(100);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* Balance hero */}
      <div className="relative overflow-hidden rounded-2xl border border-ink-700 bg-ink p-8 text-white shadow-pop">
        <div className="absolute inset-0 bg-grid-dark [background-size:28px_28px] opacity-40" />
        <div className="relative">
          <div className="flex items-center gap-2 text-muted-fg">
            <Hexagon className="h-4 w-4 text-brand-400" />
            <span className="mono-chip uppercase tracking-widest">ByteCoins balance</span>
          </div>
          <div className="mt-3 font-mono text-5xl font-bold text-white">
            {profile?.bc_balance ?? 0} <span className="text-brand-400">BC</span>
          </div>
          <p className="mt-2 text-sm text-muted-fg">Earned across milestones, workshops, and wins.</p>
        </div>
      </div>

      {/* History */}
      <Card>
        <CardContent>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">Transaction history</h2>
          <div className="mt-4 space-y-1">
            {!txns?.length && (
              <p className="rounded-lg border border-dashed border-line bg-paper-50 px-4 py-8 text-center text-sm text-muted">
                No transactions yet. Register and hit milestones to start earning.
              </p>
            )}
            {txns?.map((tx) => {
              const positive = tx.amount >= 0;
              return (
                <div key={tx.id} className="flex items-center gap-3 border-b border-line py-3 last:border-0">
                  <span
                    className={`grid h-9 w-9 place-items-center rounded-full ${
                      positive ? "bg-signal-50 text-signal-600" : "bg-danger/10 text-danger"
                    }`}
                  >
                    {positive ? <ArrowDownRight className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium text-ink">{humanize(tx.reason)}</div>
                    <div className="text-xs text-muted">
                      {tx.note ? `${tx.note} · ` : ""}
                      {formatDate(tx.created_at)}
                    </div>
                  </div>
                  <span className={`font-mono text-sm font-semibold ${positive ? "text-signal-600" : "text-danger"}`}>
                    {positive ? "+" : ""}
                    {tx.amount} BC
                  </span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
