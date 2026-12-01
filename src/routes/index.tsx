import { createFileRoute } from "@tanstack/react-router";
import LandingPage from "@/pages/LandingPage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CampusVoice.AI - Brand-Informed AI for Campus Communications" },
      { name: "description", content: "AI for college and university communications teams. Plan campus campaigns, draft in your institutional voice, and keep brand-informed strategy at the center." },
      { property: "og:title", content: "CampusVoice.AI - Brand-Informed AI for Campus Communications" },
      { property: "og:description", content: "AI for college and university communications teams. Plan campus campaigns, draft in your institutional voice, and keep brand-informed strategy at the center." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LandingPage,
});
