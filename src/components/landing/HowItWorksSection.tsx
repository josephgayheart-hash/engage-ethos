import { useEffect, useRef, useState } from 'react';
import { Building2, Dna, Mail, Route, Image, MessageSquare, Library, Sparkles, Check, ArrowRight, Pause, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const phases = [
  {
    number: '01', title: 'Set Up Your Institution', icon: Building2,
    bullets: ['University name, colors & logo', 'Department / sub-unit profiles', 'Audience segments & terminology'],
  },
  {
    number: '02', title: 'Build Your Content DNA', icon: Dna,
    bullets: ['Upload brand guidelines & samples', 'Import fact book & story bank', 'AI extracts voice + brand platform'],
  },
  {
    number: '03', title: 'Create On-Brand Content', icon: Sparkles,
    tools: [{ icon: Mail, label: 'Messages' }, { icon: Route, label: 'Journeys' }, { icon: Image, label: 'Branded Images' }, { icon: MessageSquare, label: 'AI Copywriter' }],
  },
  {
    number: '04', title: 'Store & Share', icon: Library,
    bullets: ['Personal & shared libraries', 'Collections & approval workflow', 'Export to CRM, SFMC & more'],
  },
];

export default function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activePhase, setActivePhase] = useState(0);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [cycle, setCycle] = useState(0);
  const running = inView && pageVisible && !reducedMotion && !paused && !interacting;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReducedMotion(media.matches);
    const updateVisibility = () => setPageVisible(!document.hidden);
    updateMotion();
    updateVisibility();
    media.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', updateVisibility);
    const observer = new IntersectionObserver(([entry]) => setInView(entry?.isIntersecting ?? false), { threshold: 0.15 });
    observer.observe(section);
    return () => {
      observer.disconnect();
      media.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  return (
    <section ref={sectionRef} id="how-it-works" aria-labelledby="how-it-works-title" className="border-y border-border bg-muted/35 px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-end justify-between gap-5">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase text-muted-foreground">From foundation to finished message</p>
            <h2 id="how-it-works-title" className="font-display text-3xl text-foreground sm:text-4xl tracking-normal">How It Works</h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">From institutional setup to on-brand content at scale—four steps to transform how your campus communicates.</p>
          </div>
          {!reducedMotion && (
            <Button variant="ghost" size="icon" className="shrink-0 border border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground" aria-label={paused ? 'Play workflow animation' : 'Pause workflow animation'} title={paused ? 'Play animation' : 'Pause animation'} onClick={() => setPaused(value => !value)}>
              {paused ? <Play /> : <Pause />}
            </Button>
          )}
        </div>

        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)} onFocusCapture={() => setInteracting(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false); }}>
          {phases.map((phase, index) => {
            const active = index === activePhase;
            return (
              <li key={phase.number} aria-current={active ? 'step' : undefined} className={cn('workflow-step relative flex min-w-0 flex-col overflow-hidden rounded-lg border bg-card p-5', active ? 'border-accent/50 shadow-elevated' : 'border-border')}>
                <div className="mb-5 flex items-center justify-between">
                  <span className={cn('flex size-10 items-center justify-center rounded-lg transition-colors duration-500', active ? 'bg-accent/10 text-accent' : 'bg-muted text-muted-foreground')}><phase.icon className="size-5" aria-hidden="true" /></span>
                  <span className="flex items-center gap-3 text-xs font-semibold tabular-nums text-muted-foreground">{phase.number}{index < phases.length - 1 && <ArrowRight className="size-3.5 text-muted-foreground/60" aria-hidden="true" />}</span>
                </div>
                <Button variant="ghost" className="mb-4 h-auto min-h-10 w-full justify-start whitespace-normal rounded-sm p-0 text-left text-sm font-semibold leading-snug text-foreground hover:bg-transparent hover:text-accent" aria-label={`View step ${phase.number}: ${phase.title}`} aria-pressed={active} onClick={() => { setActivePhase(index); setCycle(value => value + 1); }}>
                  {phase.title}
                </Button>
                {phase.bullets ? (
                  <ul className="space-y-3 pb-3">
                    {phase.bullets.map(bullet => <li key={bullet} className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"><Check className={cn('mt-0.5 size-3.5 shrink-0 transition-colors duration-500', active ? 'text-accent' : 'text-muted-foreground/60')} aria-hidden="true" />{bullet}</li>)}
                  </ul>
                ) : (
                  <div className="grid grid-cols-2 gap-x-2 gap-y-4 pb-3">
                    {phase.tools?.map(tool => <div key={tool.label} className="flex min-w-0 items-start gap-2 text-xs leading-relaxed text-muted-foreground"><tool.icon className="mt-0.5 size-3.5 shrink-0 text-accent" aria-hidden="true" /><span>{tool.label}</span></div>)}
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 h-0.5 bg-muted" aria-hidden="true">
                  {active && <div key={`${activePhase}-${cycle}`} className="workflow-progress h-full origin-left bg-accent" data-running={running} data-reduced={reducedMotion} onAnimationEnd={() => setActivePhase(value => (value + 1) % phases.length)} />}
                </div>
              </li>
            );
          })}
        </ol>
        <div className="mt-6 flex items-start gap-2.5 text-xs leading-relaxed text-muted-foreground sm:items-center">
          <Dna className="mt-0.5 size-4 shrink-0 text-accent sm:mt-0" aria-hidden="true" />
          <p>Every output is grounded in your Content DNA — voice, brand platform & institutional facts.</p>
        </div>
      </div>
    </section>
  );
}
