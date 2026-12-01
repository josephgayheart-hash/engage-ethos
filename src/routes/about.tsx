import { createFileRoute } from "@tanstack/react-router";
import AboutPage from "@/pages/AboutPage";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: 'About CampusVoice | Brand-Informed AI for Higher Education' },
    { name: 'description', content: 'Discover CampusVoice and founder Tyler Gayheart’s over 20 years working in higher education and research into strategic communication.' },
    { property: 'og:title', content: 'About CampusVoice | Brand-Informed AI for Higher Education' },
    { property: 'og:description', content: 'Meet the founder behind CampusVoice and the higher education experience that inspired the platform.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: AboutPage,
});
