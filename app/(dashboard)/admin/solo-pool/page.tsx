import { createClient } from "@/lib/supabase/server";
import { SoloPoolView } from "@/components/admin/solo-pool-view";

export default async function AdminSoloPoolPage() {
  const supabase = await createClient();
  const { data: solos } = await supabase
    .from("solo_participants")
    .select("id, full_name, email, phone, college, department, preferred_track, matched")
    .order("created_at", { ascending: true });

  return <SoloPoolView solos={solos ?? []} />;
}
