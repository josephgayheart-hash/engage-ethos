import { createFileRoute } from "@tanstack/react-router";
import { PublicRoute } from "@/components/route-guards";
import LoginPage from "@/pages/LoginPage";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "CampusVoice Account | Sign In or Create Your Account" },
      { name: "description", content: "Create your CampusVoice account or sign in to explore brand-informed AI for campus communications." },
      { property: "og:title", content: "CampusVoice Account | Sign In or Create Your Account" },
      { property: "og:description", content: "Explore CampusVoice at your own pace, with your institutional voice, facts, and strategy at the center." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  validateSearch: (search: Record<string, unknown>) => ({
    ...search,
    ...(search['signup'] === '1' || search['signup'] === 1 ? { signup: 1 } : {}),
  }),
  component: () => (
    <PublicRoute><LoginPage /></PublicRoute>
  ),
});
