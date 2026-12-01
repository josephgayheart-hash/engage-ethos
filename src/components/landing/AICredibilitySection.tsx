import { ArrowUpRight, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from '@/lib/router-compat';
import tylerPortrait from '@/assets/tyler-founder-portrait.png.asset.json';

export default function AICredibilitySection() {
  return (
    <section aria-labelledby="founder-heading" className="border-b border-border bg-muted/40 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-[0.65fr_1.35fr] md:gap-12">
        <div>
          <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase text-muted-foreground"><GraduationCap className="size-4 text-accent" />From one campus communicator to another</p>
          <h2 id="founder-heading" className="font-display text-2xl leading-snug tracking-normal text-foreground sm:text-3xl">Built for the work.<br />By someone who’s done it.</h2>
        </div>
        <div className="space-y-4">
          <blockquote className="border-l-2 border-accent/50 pl-5 text-base leading-relaxed text-foreground">
            <p>“I spent nearly 20 years drafting the emails, managing brand approvals, and helping move campus change forward one message at a time. My doctoral work explored how teams and communication professionals could use AI smartly and strategically. CampusVoice grew out of that work.”</p>
          </blockquote>
          <p className="pl-5 text-sm leading-relaxed text-muted-foreground">I built this to help elevate and scale strategic, branded communications—not replace the people who understand their campus.</p>
          <div className="flex flex-col justify-between gap-4 pl-5 sm:flex-row sm:items-end">
            <div className="flex items-center gap-3 text-xs leading-relaxed">
              <img src={tylerPortrait.url} alt="Tyler Gayheart" width={48} height={48} loading="lazy" className="size-12 shrink-0 rounded-full border border-border object-cover" />
              <div>
                <p className="font-semibold text-foreground">Tyler Gayheart, PhD</p>
                <p className="text-muted-foreground">Founder, CampusVoice</p>
              </div>
            </div>
            <Button asChild variant="link" className="h-auto justify-start p-0 text-accent">
              <Link to="/about">Our Story and Approach <ArrowUpRight className="size-4" /></Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
