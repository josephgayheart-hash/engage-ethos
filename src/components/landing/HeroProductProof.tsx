import { ArrowRight, Sparkles } from 'lucide-react';

export function HeroProductProof() {
  return (
    <section className="bg-background px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-7 text-center">
          <p className="mb-2 text-xs font-semibold uppercase text-muted-foreground">A familiar campus task</p>
          <h2 className="font-display text-2xl tracking-normal text-foreground sm:text-3xl">The email is one piece. The strategy comes with it.</h2>
        </div>
        <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-[1fr_auto_1fr]">
          <div className="flex flex-col rounded-lg border border-border bg-muted/30 p-5">
            <p className="mb-3 text-xs font-semibold text-muted-foreground">Your brief</p>
            <p className="text-sm leading-relaxed text-foreground">“Help faculty and staff introduce our new student support initiative. Keep it welcoming, practical, and consistent with our commitment to student success.”</p>
            <p className="mt-5 border-t border-border pt-3 text-xs leading-relaxed text-muted-foreground">Your foundation: institutional voice, approved facts, audience, and communication goals.</p>
          </div>
          <div className="flex items-center justify-center text-accent" aria-hidden="true"><ArrowRight className="size-5 rotate-90 md:rotate-0" /></div>
          <div className="rounded-lg border border-accent/30 bg-card p-5 shadow-elevated">
            <p className="mb-3 flex items-center gap-2 text-xs font-semibold text-accent"><Sparkles className="size-3.5" />A draft to build on</p>
            <h3 className="mb-2 text-sm font-semibold text-foreground">Helping students find their next step</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">A timely conversation can help a student feel seen and supported. As we introduce our new student support initiative, faculty and staff have an important role: helping students understand where to turn and what to expect.</p>
            <p className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">Review the details. Add your campus context. Make it yours.</p>
          </div>
        </div>
        <p className="mt-5 text-center text-xs leading-relaxed text-muted-foreground">Illustrative brief and draft—not a customer result. Your team reviews content before publishing.</p>
      </div>
    </section>
  );
}
export default HeroProductProof;
