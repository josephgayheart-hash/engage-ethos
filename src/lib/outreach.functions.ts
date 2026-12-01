import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { attachSupabaseAuth } from "./attach-supabase-auth";
import { loadOutreach } from "./outreach.server";

export const getOutreachOverview = createServerFn({ method: "GET" })
  .middleware([attachSupabaseAuth, requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data: isAdmin } = await context.supabase.rpc("is_super_admin", { _user_id: context.userId });
    if (!isAdmin) throw new Error("Only platform admins can view outreach");
    try {
      return { ...(await loadOutreach(async (emails) => {
        const map = new Map<string, string>();
        for (let i = 0; i < emails.length; i += 200) {
          const { data } = await context.supabase.from("profiles").select("email, created_at").in("email", emails.slice(i, i + 200));
          for (const p of data ?? []) map.set(p.email.toLowerCase(), p.created_at);
        }
        return map;
      })), error: null as string | null };
    } catch (e) {
      console.error("outreach load failed", e);
      return { campaigns: [], contacts: [], events: [], fetchedAt: new Date().toISOString(), error: "Couldn't reach lemlist right now. Try refreshing in a minute." };
    }
  });
