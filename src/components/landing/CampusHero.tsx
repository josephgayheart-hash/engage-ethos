import { Link } from '@/lib/router-compat';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LandingNav } from './LandingNav';
import campusWorld from '@/assets/campus-communications-art.jpg';

export function CampusHero() {
  return (
    <header className="campus-hero relative isolate border-b border-border">
      <img src={campusWorld} alt="Painterly campus illustration of four communications colleagues sharing ideas around a table, framed by trees and sculptural college buildings." width={1920} height={1024} fetchPriority="high" className="campus-hero-image absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="campus-hero-shade absolute inset-0 -z-10" />
      <Link to="/try-copywriter" className="campus-hero-ribbon flex items-center justify-center gap-2 px-4 py-2 text-center text-xs font-medium">
        Your campus voice. A smarter first draft. <ArrowRight className="size-3 shrink-0" />
      </Link>
      <LandingNav tone="light" floating />
      <div className="campus-hero-copy mx-auto w-full max-w-6xl px-5 pb-7 sm:px-8 lg:pb-10">
        <div className="grid items-end gap-4 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase text-accent">CampusVoice · Built for your team</p>
            <h1 className="font-display text-3xl font-semibold leading-[1.12] sm:text-4xl lg:text-5xl">Brand-informed AI for campus communications.</h1>
          </div>
          <div>
            <p className="max-w-xl text-sm leading-relaxed sm:text-base">The next email. The brand approvals. The bigger campus story. Bring your people, voice, and strategy together—with AI grounded in what makes your institution yours.</p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Button asChild className="h-11 bg-accent px-5 font-semibold text-accent-foreground shadow-elevated hover:bg-accent/90">
                <Link to="/login?signup=1">Create Your Account <ArrowRight className="size-4" /></Link>
              </Button>
              <Button asChild variant="outline" className="h-11 border-border bg-card/80 px-5 text-foreground hover:bg-card">
                <Link to="/try-copywriter">Try It Free</Link>
              </Button>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">Explore at your pace. No demo needed.</p>
          </div>
        </div>
      </div>
    </header>
  );
}