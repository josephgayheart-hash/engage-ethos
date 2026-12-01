import { Link } from '@/lib/router-compat';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const pilotPerks = ['Create your account and explore on your own', 'Bring your institution’s brand voice and public content', 'Try a real communications task', 'No credit card required'];

export default function PricingSignalSection() {
  return (
    <section className="bg-background px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="mb-3 font-display text-2xl tracking-normal text-foreground sm:text-3xl">Explore at your pace. <span className="text-accent">No demo needed.</span></h2>
        <p className="mx-auto mb-7 max-w-xl text-sm leading-relaxed text-muted-foreground">Start with the free pilot. See how your brand and strategy shape the draft before deciding whether CampusVoice fits your team.</p>
        <ul className="mx-auto mb-7 w-fit space-y-3 text-left">
          {pilotPerks.map(perk => <li key={perk} className="flex items-start gap-2.5 text-sm text-muted-foreground"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" />{perk}</li>)}
        </ul>
        <Button asChild size="lg" className="rounded-lg bg-accent px-6 font-semibold text-accent-foreground shadow-elevated hover:bg-accent/90"><Link to="/login?signup=1">Create Your Account <ArrowRight className="size-4" /></Link></Button>
        <p className="mt-4 text-xs text-muted-foreground">Discuss your team’s needs. <a href="mailto:sales@campusvoice.ai" className="text-accent underline underline-offset-4">Contact Sales</a></p>
        <p className="mt-3 text-xs text-muted-foreground">Flexible usage-based pricing after pilot · Custom enterprise tiers available</p>
      </div>
    </section>
  );
}
