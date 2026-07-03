import { redirect } from "next/navigation";
import { getCurrentProfile } from "@/lib/auth";
import { AdminNav } from "@/components/admin/admin-nav";
import { ExportButton } from "@/components/admin/export-button";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const profile = await getCurrentProfile();
  if (!profile || !["admin", "core_team"].includes(profile.role)) redirect("/dashboard");

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="eyebrow">Admin</span>
          <h1 className="display text-2xl text-ink">Control center</h1>
        </div>
        <ExportButton />
      </div>
      <AdminNav />
      <div>{children}</div>
    </div>
  );
}
