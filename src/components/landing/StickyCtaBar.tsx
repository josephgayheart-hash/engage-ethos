import { useState, useEffect } from 'react';
import { Link } from '@/lib/router-compat';
import { Button } from '@/components/ui/button';
import { ArrowRight, X } from 'lucide-react';

export function StickyCtaBar() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  useEffect(() => {
    if (dismissed) return;
    const handleScroll = () => setVisible(window.scrollY > 600);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [dismissed]);
  if (dismissed || !visible) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-card/95 px-3 py-3 backdrop-blur-xl motion-safe:animate-fade-in sm:px-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 sm:gap-4">
        <p className="hidden text-sm text-muted-foreground sm:block"><span className="font-semibold text-foreground">Bring your next campus message.</span> No demo needed.</p>
        <p className="text-xs font-semibold leading-snug text-foreground sm:hidden">Your campus.<br />Your voice.</p>
        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          <Button asChild variant="link" className="hidden h-auto p-0 text-xs text-muted-foreground sm:inline-flex"><Link to="/try-copywriter">Try It Free</Link></Button>
          <Button asChild size="sm" className="rounded-lg bg-accent px-3 font-semibold text-accent-foreground hover:bg-accent/90 sm:px-5"><Link to="/login?signup=1">Create Your Account <ArrowRight className="size-3.5" /></Link></Button>
          <Button variant="ghost" size="icon" onClick={() => setDismissed(true)} className="size-8 text-muted-foreground hover:bg-muted hover:text-foreground" aria-label="Dismiss"><X className="size-4" /></Button>
        </div>
      </div>
    </div>
  );
}
