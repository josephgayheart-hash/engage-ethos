import { Dna, Target, ShieldCheck, Library } from 'lucide-react';

const capabilities = [
  { icon: Dna, title: 'Your institutional voice', label: 'Ground drafts in your brand DNA' },
  { icon: Target, title: 'Brand-informed strategy', label: 'Connect the audience and the purpose' },
  { icon: ShieldCheck, title: 'Human judgment', label: 'Review and refine before you share' },
  { icon: Library, title: 'A shared foundation', label: 'Keep approved content together' },
];

export function SocialProofStrip() {
  return (
    <section className="border-y border-border bg-muted/35 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-6 text-center text-xs font-semibold uppercase text-muted-foreground">More than another blank AI prompt</h2>
        <ul className="grid grid-cols-2 gap-6 sm:grid-cols-4" aria-label="Platform capabilities">
          {capabilities.map(item => (
            <li key={item.title} className="text-center">
              <item.icon className="mx-auto mb-3 size-5 text-accent" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
