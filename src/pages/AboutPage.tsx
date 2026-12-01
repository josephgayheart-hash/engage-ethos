import { Link } from '@/lib/router-compat';
import { ArrowLeft, GraduationCap, BookOpen, Brain, BarChart3, Linkedin, ExternalLink, Heart, Target, Shield, Sparkles, Route as JourneyIcon, Database, Users, Palette } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SEOHead } from '@/components/SEOHead';
import { Badge } from '@/components/ui/badge';
import campusvoiceLogo from '@/assets/campusvoice-logo-new.png';
import tylerPortrait from '@/assets/tyler-founder-portrait.png.asset.json';

const values = [
  {
    icon: BookOpen,
    title: 'Research-Grounded',
    description: 'Communication research informs the work. Your institutional knowledge and professional judgment give it meaning.',
  },
  {
    icon: Heart,
    title: 'Human-First AI',
    description: 'Your people are not the problem to solve. AI should support their thinking, protect their voice, and leave them in control.',
  },
  {
    icon: GraduationCap,
    title: 'Built for Higher Ed',
    description: 'Built with an understanding of campus life: many audiences, shared brand responsibilities, and messages that carry real stakes.',
  },
  {
    icon: Shield,
    title: 'Ethical Persuasion',
    description: 'Communication that influences while preserving autonomy. We help you be more effective — never manipulative.',
  },
];

const expertiseAreas = [
  { icon: Heart, label: 'Customer Experience (CX)' },
  { icon: JourneyIcon, label: 'Journey Mapping' },
  { icon: Database, label: 'Customer Relationship Management (CRM)' },
  { icon: Palette, label: 'Brand Strategy & Governance' },
  { icon: Users, label: 'Team Leadership & Communications' },
  { icon: Brain, label: 'Persuasion & Communication Science' },
  { icon: BarChart3, label: 'Psychometric Scale Development' },
  { icon: GraduationCap, label: 'Higher Education Strategy' },
  { icon: BookOpen, label: 'Digital Transformation & EdTech' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="About — CampusVoice.AI"
        description="Why CampusVoice.AI exists: our mission, vision, values, and the research-grounded story behind the platform built for higher education communicators."
        keywords={['about', 'mission', 'vision', 'values', 'higher education', 'communication science', 'Tyler Gayheart']}
      />

      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img src={campusvoiceLogo} alt="CampusVoice.AI" className="h-7 w-auto" />
          </Link>
          <Link to="/">
            <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">

        {/* ── Emotional Opening ── */}
        <section className="mb-16">
          <Badge variant="secondary" className="mb-4 text-xs font-medium">A Note from the Founder</Badge>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight text-foreground leading-tight mb-6">
            CampusVoice
          </h1>
          <div className="space-y-4 text-foreground/85 text-[15px] leading-relaxed max-w-2xl">
            <p>
              I built CampusVoice for the people doing the work I know so well: drafting the next email, working through brand approvals, and helping a campus move forward one message at a time.
            </p>
            <p>
              After over 20 years working in higher education, I know this work is about more than producing content. It is about understanding people, earning trust, and making sure the institution’s voice still feels like its own—even when many teams are speaking.
            </p>
            <p>
              <strong>I believe thoughtfully applied AI can help us scale that care—not lose it.</strong> My doctoral work and experience in campus communications led me here: to build a place where brand-informed strategy, research, and human judgment can work together.
            </p>
          </div>
          <blockquote className="mt-7 max-w-2xl border-l-2 border-accent pl-5">
            <p className="text-lg font-medium leading-relaxed text-foreground">“I didn’t build this to replace the people behind campus communications. I built it because I believe in them—and in what they can do with the right support.”</p>
            <footer className="mt-4 text-sm leading-relaxed text-muted-foreground">
              <span className="block font-semibold text-foreground">Tyler Gayheart, PhD</span>
              <span className="block">Founder, CampusVoice</span>
            </footer>
          </blockquote>
        </section>

        {/* ── Mission & Vision ── */}
        <section className="mb-16 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="rounded-xl border bg-card p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <Target className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-semibold text-foreground">Our Mission</h2>
            </div>
            <p className="text-foreground/80 text-[15px] leading-relaxed">
              To help elevate and scale strategic, branded communications across complex universities and organizations—with the people doing the work at the center.
            </p>
          </div>
          <div className="rounded-xl border bg-card p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-semibold text-foreground">Our Vision</h2>
            </div>
            <p className="text-foreground/80 text-[15px] leading-relaxed">
              Teams with more room to think, stronger shared brand foundations, and the confidence to use AI thoughtfully—without giving up the judgment that makes their communications matter.
            </p>
          </div>
        </section>

        {/* ── Values ── */}
        <section className="mb-16">
          <h2 className="text-xl font-semibold text-foreground mb-5">What We Stand For</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-lg border bg-card p-5 shadow-sm space-y-2">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-9 h-9 rounded-md bg-primary/10">
                    <v.icon className="w-4.5 h-4.5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground text-[15px]">{v.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── The Story Behind It ── */}
        <section className="mb-16">
          <h2 className="text-xl font-semibold text-foreground mb-6">The Story Behind CampusVoice</h2>

          <div className="flex flex-row gap-5 sm:gap-8 items-center mb-8">
            {/* Photo */}
            <div className="shrink-0">
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full border-2 border-primary/10 overflow-hidden shadow-md">
                <img src={tylerPortrait.url} alt="Tyler Gayheart, PhD" className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="space-y-1.5">
              <Badge variant="secondary" className="text-xs font-medium">Founder & Creator</Badge>
              <h3 className="text-2xl font-serif font-bold text-foreground">Tyler Gayheart, PhD</h3>
              <p className="text-muted-foreground text-sm">
                Ph.D. in Communication
              </p>
              <a
                href="https://www.linkedin.com/in/tylergayheart"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline pt-1"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn Profile
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <p className="text-foreground/85 text-[15px] leading-relaxed max-w-xl mb-4">
            My career has included over 20 years working in higher education, with nearly 20 years managing teams, brand work, governance, and communications across a large university. I’ve been on the other side of the draft and the approval. CampusVoice grew out of that experience, and out of my doctoral work at the University of Kentucky’s College of Communication &amp; Information.
          </p>
          <p className="text-foreground/85 text-[15px] leading-relaxed max-w-xl mb-8">
            My experience also spans customer experience, journey mapping, and customer relationship management (CRM). These disciplines shape how I think about communications: not as isolated messages, but as connected moments in a relationship. Understanding the journey, the people behind it, and the systems supporting it belongs alongside brand strategy and governance. That perspective informs CampusVoice—a place to bring audience understanding, strategic thinking, and a consistent voice together.
          </p>

          {/* Dissertation */}
          <div className="rounded-lg border bg-card p-6 shadow-sm space-y-4 mb-6">
            <div className="flex items-start gap-3">
              <BookOpen className="w-5 h-5 text-primary mt-0.5 shrink-0" />
              <div className="space-y-2">
                <h4 className="font-semibold text-foreground text-[15px] leading-snug">
                  Integrating Persuasive Messaging Strategies into Higher Education Early Alert Interventions to Improve Student Academic Behaviors
                </h4>
                <p className="text-xs text-muted-foreground">
                  Doctoral Dissertation &bull; University of Kentucky, 2021 &bull; DOI:&nbsp;
                  <a
                    href="https://doi.org/10.13023/etd.2021.103"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    10.13023/etd.2021.103
                  </a>
                </p>
              </div>
            </div>
            <p className="text-foreground/80 text-[15px] leading-relaxed">
              Tyler's research investigated how Cialdini's persuasion principles — specifically <em>authority</em> and <em>consensus</em> — along with Kaptein's susceptibility-to-persuasion construct, can improve student academic behaviors. Using a 2×2×2 factorial design with 622 undergraduates, the study revealed significant main effects that proved <strong>how</strong> a message is framed matters just as much as <strong>what</strong> it says.
            </p>
            <p className="text-foreground/80 text-[15px] leading-relaxed">
              That work shaped how I think about CampusVoice: the audience, the framing, and the purpose of a message deserve as much care as the words themselves. Research informs the platform; your team brings the context and judgment. The study is not a claim about CampusVoice’s product results.
            </p>
          </div>

          {/* Expertise grid */}
          <h4 className="text-sm font-semibold text-foreground mb-3">Areas of Expertise</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {expertiseAreas.map((area) => (
              <div key={area.label} className="flex items-center gap-3 rounded-lg border bg-card p-3.5 shadow-sm">
                <div className="flex items-center justify-center w-9 h-9 rounded-md bg-primary/10">
                  <area.icon className="w-4 h-4 text-primary" />
                </div>
                <span className="text-sm font-medium text-foreground">{area.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="rounded-xl border bg-primary/5 p-6 sm:p-8 text-center space-y-3">
          <h2 className="text-lg font-semibold text-foreground">Bring the work you care about.</h2>
          <p className="text-muted-foreground text-sm max-w-md mx-auto">
            Explore at your own pace, or discuss your team’s brand, governance, and AI strategy needs with CampusVoice.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link to="/login?signup=1">
              <Button size="sm" className="rounded-full px-6">Create Your Account</Button>
            </Link>
            <a href="mailto:sales@campusvoice.ai">
              <Button variant="outline" size="sm" className="rounded-full px-6">Contact Sales</Button>
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
