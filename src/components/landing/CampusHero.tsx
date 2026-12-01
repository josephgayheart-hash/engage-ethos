import { Link } from '@/lib/router-compat';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LandingNav } from './LandingNav';
import campusWorld from '@/assets/campus-communications-art.jpg';
import industryArt from '@/assets/industry-headquarters-art.jpg';
import agencyArt from '@/assets/agency-office-art.jpg';
import { RequestDemoDialog } from './RequestDemoDialog';

const audiences = {
  universities: { image: campusWorld, alt: 'Painterly campus illustration of communications colleagues sharing ideas around a table.', ribbon: 'Your campus voice. A smarter first draft.', eyebrow: 'CampusVoice · For Universities', title: 'Brand-informed AI for campus communications.', description: 'The next email. The brand approvals. The bigger campus story. Bring your people, voice, and strategy together—with AI grounded in what makes your institution yours.' },
  industry: { image: industryArt, alt: 'Painterly illustration of a brand team inside a global headquarters, with a city skyline and glass-walled engineering lab.', ribbon: 'One brand. Every team. Every market.', eyebrow: 'Fieldmark · For Industry', title: 'One brand. Every market. Always on-voice.', description: 'Give regions, affiliates, and local teams the freedom to create—with your brand foundation, voice, and approvals built into the work.' },
  agencies: { image: agencyArt, alt: 'Painterly illustration of creative strategists collaborating in an urban agency office with moodboards and design worktables.', ribbon: 'Your strategy. Their distinctive voice.', eyebrow: 'CampusVoice · For Agency Partners', title: 'Many institutions. Every voice distinctly theirs.', description: 'Bring your best strategy to every partner institution. Keep their voices, brand foundations, and team workflows separate—without the context-switching chaos.' },
};

export function CampusHero({ audience = 'universities' }: { audience?: keyof typeof audiences }) {
  const content = audiences[audience];
  return (
    <header className="campus-hero relative isolate border-b border-border">
      <Link to="/try-copywriter" className="campus-hero-ribbon flex items-center justify-center gap-2 px-4 py-2 text-center text-xs font-medium">
        {content.ribbon} <ArrowRight className="size-3 shrink-0" />
      </Link>
      <div className="campus-hero-scene relative">
        <img src={content.image} alt={content.alt} width={1920} height={1024} fetchPriority="high" className="campus-hero-image absolute inset-0 h-full w-full object-cover" />
        <LandingNav tone="light" floating activeAudience={audience} />
      </div>
      <div className="campus-hero-copy mx-auto w-full max-w-6xl px-5 pb-7 sm:px-8 lg:pb-10">
        <div className="grid items-end gap-4 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase text-accent">{content.eyebrow}</p>
            <h1 className="font-display text-3xl font-semibold leading-[1.12] sm:text-4xl lg:text-5xl">{content.title}</h1>
          </div>
          <div>
            <p className="max-w-xl text-sm leading-relaxed sm:text-base">{content.description}</p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Button asChild className="h-11 bg-accent px-5 font-semibold text-accent-foreground shadow-elevated hover:bg-accent/90">
                <Link to="/login?signup=1">Create Your Account <ArrowRight className="size-4" /></Link>
              </Button>
              {audience === 'universities' ? (
                <Button asChild variant="outline" className="h-11 border-border bg-card px-5 text-foreground hover:bg-muted"><Link to="/try-copywriter">Try It Free</Link></Button>
              ) : <RequestDemoDialog trigger={<Button variant="secondary" className="h-11 border border-border px-5">Schedule a Demo</Button>} />}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">Explore at your pace. No demo needed.</p>
          </div>
        </div>
      </div>
    </header>
  );
}