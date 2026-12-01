import { createFileRoute } from "@tanstack/react-router";
import OutreachPage from "@/pages/admin/OutreachPage";

export const Route = createFileRoute("/_app/_superadmin/admin/outreach")({
  head: () => ({ meta: [{ title: "Outreach | CampusVoice" }, { name: "robots", content: "noindex" }] }),
  component: OutreachPage,
});
