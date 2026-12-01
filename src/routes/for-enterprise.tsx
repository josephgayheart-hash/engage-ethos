import { createFileRoute } from "@tanstack/react-router";
import ForEnterprisePage from "@/pages/ForEnterprisePage";

export const Route = createFileRoute("/for-enterprise")({
  head: () => ({ meta: [
    { title: 'Fieldmark for Industry | CampusVoice' },
    { name: 'description', content: 'Brand-informed AI and governance for distributed industry teams, regions, affiliates, and local markets.' },
    { property: 'og:title', content: 'Fieldmark for Industry | CampusVoice' },
    { property: 'og:description', content: 'One brand, every market. Equip distributed teams with shared brand foundations and approval workflows.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: ForEnterprisePage,
});
