import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { TopNav } from "@/components/dashboard/top-nav";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role, bc_balance")
    .eq("id", user.id)
    .single();

  return (
    <div className="min-h-screen bg-paper-50">
      <TopNav
        name={profile?.full_name || user.email || "Builder"}
        role={profile?.role ?? "participant"}
        bcBalance={profile?.bc_balance ?? 0}
      />
      <main className="container py-8">{children}</main>
    </div>
  );
}
