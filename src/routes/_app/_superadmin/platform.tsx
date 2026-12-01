import { createFileRoute } from "@tanstack/react-router";
import PlatformOpsPage from "@/pages/admin/PlatformOpsPage";

export const Route = createFileRoute("/_app/_superadmin/platform")({
  head: () => ({ meta: [
    { title: "Platform Operations | CampusVoice" },
    { name: "description", content: "CampusVoice platform dashboard for CRM leads, new accounts, outreach, and team activity." },
    { property: "og:title", content: "Platform Operations | CampusVoice" },
    { property: "og:description", content: "CampusVoice platform dashboard for CRM leads, new accounts, outreach, and team activity." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  component: PlatformOpsPage,
});
