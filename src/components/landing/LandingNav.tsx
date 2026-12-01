import { Link } from '@/lib/router-compat';
import { Button } from '@/components/ui/button';
import { ArrowRight, Menu } from 'lucide-react';
import { Sheet, SheetTrigger, SheetContent, SheetTitle, SheetDescription, SheetClose } from '@/components/ui/sheet';
import campusvoiceLogo from '@/assets/campusvoice-logo-new.png';
import { FeaturesDropdown } from './FeaturesDropdown';
import { cn } from '@/lib/utils';

interface LandingNavProps {
  /** "dark" = nav sits on a dark band (default). "light" = nav sits on a light band. */
  tone?: 'dark' | 'light';
  floating?: boolean;
}

export function LandingNav({ tone = 'dark', floating = false }: LandingNavProps) {
  const isLight = tone === 'light';
  const linkClass = isLight
    ? 'text-foreground/70 hover:text-foreground hover:bg-foreground/5'
    : 'text-accent-foreground/70 hover:text-accent-foreground hover:bg-accent-foreground/10';

  return (
    <nav aria-label="Main navigation" className="relative z-20 py-3 px-4 sm:px-6 lg:px-8">
      <div className={cn('max-w-6xl mx-auto flex items-center justify-between gap-3', floating && 'campus-floating-nav rounded-lg border border-border/60 bg-card/95 px-4 py-3 shadow-elevated-lg backdrop-blur-xl')}>
        <Link to="/" className="flex items-center gap-2">
          <img
            src={campusvoiceLogo}
            alt="CampusVoice.AI"
            className={cn('h-7 w-auto max-w-[140px]', isLight ? '' : 'brightness-0 invert')}
          />
        </Link>

        <div className={cn('flex items-center gap-1 sm:gap-3', floating && 'hidden xl:flex')}>
          <FeaturesDropdown tone={tone} />
          <Link to="/for-enterprise" className="hidden sm:block">
            <Button variant="ghost" size="sm" className={linkClass}>
              For Enterprise
            </Button>
          </Link>
          <Link to="/for-agencies" className="hidden sm:block">
            <Button variant="ghost" size="sm" className={linkClass}>
              For Agencies
            </Button>
          </Link>
          <Link to="/login">
            <Button variant="ghost" size="sm" className={linkClass}>
              Sign In
            </Button>
          </Link>
          <Link to="/login?signup=1" className="hidden sm:block">
            <Button variant="ghost" size="sm" className={linkClass}>
              Create Account
            </Button>
          </Link>
          <Link to="/try-copywriter">
            <Button
              size="sm"
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold rounded-lg px-6 shadow-elevated border-0"
            >
              Try It Free
              <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
        {floating && (
          <div className="flex items-center gap-2 xl:hidden">
            <Button asChild size="sm" className="hidden min-[440px]:inline-flex bg-accent text-accent-foreground hover:bg-accent/90">
              <Link to="/login?signup=1">Create Account</Link>
            </Button>
            <Sheet>
              <SheetTrigger asChild><Button variant="ghost" size="icon" aria-label="Open menu"><Menu className="size-5" /></Button></SheetTrigger>
              <SheetContent className="w-[min(360px,90vw)]">
                <SheetTitle>CampusVoice</SheetTitle>
                <SheetDescription>Brand-informed campus communications</SheetDescription>
                <div className="mt-8 flex flex-col gap-2">
                  {[
                    { to: '/features', label: 'Features' },
                    { to: '/for-enterprise', label: 'For Enterprise' },
                    { to: '/for-agencies', label: 'For Agencies' },
                    { to: '/login', label: 'Sign In' },
                    { to: '/login?signup=1', label: 'Create Account' },
                    { to: '/try-copywriter', label: 'Try It Free' },
                  ].map(item => <SheetClose asChild key={item.to}><Button asChild variant="ghost" className="justify-start"><Link to={item.to}>{item.label}</Link></Button></SheetClose>)}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        )}
      </div>
    </nav>
  );
}
