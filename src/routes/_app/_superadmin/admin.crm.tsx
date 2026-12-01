import { createFileRoute } from "@tanstack/react-router";
import CRMPage from "@/pages/CRMPage";

export const Route = createFileRoute("/_app/_superadmin/admin/crm")({
  head: () => ({
    meta: [
      { title: "CampusVoice CRM | Leads and Accounts" },
      { name: "description", content: "Manage CampusVoice inbound leads, accounts, and sales opportunities." },
      { property: "og:title", content: "CampusVoice CRM | Leads and Accounts" },
      { property: "og:description", content: "Manage CampusVoice inbound leads, accounts, and sales opportunities." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CRMPage,
});
