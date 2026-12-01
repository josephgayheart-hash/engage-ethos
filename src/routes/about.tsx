import { createFileRoute } from "@tanstack/react-router";
import AboutPage from "@/pages/AboutPage";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: 'About CampusVoice | Brand-Informed AI for Higher Education' },
    { name: 'description', content: 'Meet CampusVoice founder Tyler Gayheart, PhD: over 20 years in higher education, with experience in customer experience, journey mapping, CRMs, and brand strategy.' },
    { property: 'og:title', content: 'About CampusVoice | Brand-Informed AI for Higher Education' },
    { property: 'og:description', content: 'Discover how Tyler Gayheart’s higher education, customer experience, journey mapping, CRM, and communication research experience informs CampusVoice.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: AboutPage,
});
