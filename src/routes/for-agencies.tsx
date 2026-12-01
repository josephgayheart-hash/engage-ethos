import { createFileRoute } from "@tanstack/react-router";
import ForAgenciesPage from "@/pages/agency/ForAgenciesPage";

export const Route = createFileRoute("/for-agencies")({
  head: () => ({ meta: [
    { title: 'CampusVoice for Agency Partners' },
    { name: 'description', content: 'Bring brand-informed strategy to every partner institution with separate voices, content foundations, and agency workflows.' },
    { property: 'og:title', content: 'CampusVoice for Agency Partners' },
    { property: 'og:description', content: 'Many institutions, every voice distinctly theirs. Manage your partner portfolio with brand-informed AI.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: ForAgenciesPage,
});
