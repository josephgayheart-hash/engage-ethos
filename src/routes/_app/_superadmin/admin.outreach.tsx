import { createFileRoute } from "@tanstack/react-router";
import OutreachPage from "@/pages/admin/OutreachPage";

export const Route = createFileRoute("/_app/_superadmin/admin/outreach")({
  head: () => ({ meta: [
    { title: "Outreach Results | CampusVoice" },
    { name: "description", content: "Monitor CampusVoice lemlist campaigns, recipient companies, engagement, and account signups." },
    { property: "og:title", content: "Outreach Results | CampusVoice" },
    { property: "og:description", content: "Monitor CampusVoice lemlist campaigns, recipient companies, engagement, and account signups." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  component: OutreachPage,
});
