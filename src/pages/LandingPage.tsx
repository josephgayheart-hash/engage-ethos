import { lazy, Suspense } from 'react';
import { Link } from '@/lib/router-compat';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  MessageSquare,
  BarChart3,
  BookOpen,
  Shield,
  ArrowRight,
  Sparkles,
  Target,
  Brain,
  Zap,
  CheckCircle2,
  GraduationCap,
  Globe,
  Image,
  Palette,
  Bot,
  PenTool,
  BarChart,
  Layers,
} from 'lucide-react';
import campusvoiceLogo from '@/assets/campusvoice-logo-new.png';
import HowItWorksSection from '@/components/landing/HowItWorksSection';

import PricingSignalSection from '@/components/landing/PricingSignalSection';
import AICredibilitySection from '@/components/landing/AICredibilitySection';
import { LandingNav } from '@/components/landing/LandingNav';
import { LandingFooter } from '@/components/landing/LandingFooter';
import { SEOHead, getOrganizationSchema, getSoftwareApplicationSchema } from '@/components/SEOHead';
import { StickyCtaBar } from '@/components/landing/StickyCtaBar';
import { SocialProofStrip } from '@/components/landing/SocialProofStrip';
import { HeroProductProof } from '@/components/landing/HeroProductProof';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { cn } from '@/lib/utils';

// Lazy-load heavy below-the-fold showcases for faster mobile LCP
const ProductTourTabs = lazy(() => import('@/components/landing/ProductTourTabs'));
const MessageBuilderShowcase = lazy(() =>
  import('@/components/landing/ProductShowcases').then(m => ({ default: m.MessageBuilderShowcase }))
);
const JourneyBuilderShowcase = lazy(() =>
  import('@/components/landing/ProductShowcases').then(m => ({ default: m.JourneyBuilderShowcase }))
);

// JSON-LD schemas for landing page
const landingPageSchemas = [
  getOrganizationSchema(),
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'CampusVoice.AI',
    url: 'https://www.campusvoice.ai',
    description: 'Brand-Informed AI for Campus Communications',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://www.campusvoice.ai/search?q={search_term_string}',
      'query-input': 'required name=search_term_string'
    }
  },
  getSoftwareApplicationSchema(
    'CampusVoice.AI',
    'Brand-informed AI for college and university communications teams. Plan campaigns, create drafts grounded in institutional voice, and manage shared content and approvals.',
    [
      'AI Message Builder',
      'Content DNA Studio',
      'Journey Flow Planner',
      'Message Evaluator',
      'Content Library'
    ]
  )
];

const features = [
  {
    icon: MessageSquare,
    title: 'Brand-Aligned Messaging',
    description: 'Generate content grounded in your brand promise and positioning.',
    link: '/features/message-builder',
  },
  {
    icon: BarChart3,
    title: 'Content DNA Studio',
    description: 'Upload samples or scrape your site. AI extracts voice and brand elements.',
    link: '/features/content-dna',
  },
  {
    icon: Bot,
    title: 'AI Copywriter',
    description: 'A brand-aware assistant that knows your voice, facts, and stories.',
    link: '/features/ai-copywriter',
  },
  {
    icon: Target,
    title: 'Journey Flow Builder',
    description: 'Map multi-channel strategies with duration and intensity controls.',
    link: '/features/journey-designer',
  },
  {
    icon: BookOpen,
    title: 'Content Library',
    description: 'Governed content with approval workflows and shared collections.',
    link: '/features/library',
  },
  {
    icon: Layers,
    title: 'More Capabilities',
    description: 'Image Studio, Brand Studio, Evaluator, WebCrawl and Brand Audit.',
    link: '/features',
  },
];

const valueProps = [
  {
    title: 'Brand Protection at Scale',
    description: 'Keep your institutional voice consistent across offices, channels, and campus initiatives.',
  },
  {
    title: 'One Campus. Many Voices.',
    description: 'Give departments their own context without losing the brand foundation you share.',
  },
  {
    title: 'Audience-First Messaging',
    description: 'Speak to prospective students, faculty, alumni, and your community with purpose.',
  },
  {
    title: 'Journey Planning',
    description: 'Connect individual messages to a coordinated campaign, not another disconnected draft.',
  },
];

const trustIndicators = [
  { icon: Shield, label: 'Brand Governance' },
  { icon: Brain, label: 'Brand Platform-Driven' },
  { icon: GraduationCap, label: 'Built for Teams' },
];

function ScrollRevealSection({ children, className }: { children: React.ReactNode; className?: string }) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={cn(
        "transition-none",
        isVisible ? "opacity-100 animate-reveal-up" : "opacity-0",
        className
      )}
    >
      {children}
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <StickyCtaBar />
      <SEOHead
        title="CampusVoice.AI - Brand-Informed AI for Campus Communications"
        description="AI for college and university communications teams. Plan campus campaigns, draft in your institutional voice, and keep brand-informed strategy at the center."
        keywords={['higher education communications', 'college marketing', 'brand-informed AI', 'campus communications', 'content governance']}
        jsonLd={landingPageSchemas}
      />

      {/* Hero Section — Warm stone ground, arctic signal */}
      <header
        className="relative overflow-hidden border-b border-border"
        style={{ background: 'linear-gradient(170deg, hsl(50 32% 97%) 0%, hsl(51 22% 94%) 60%, hsl(50 30% 96%) 100%)' }}
      >
        {/* Navigation */}
        <LandingNav tone="light" />

        {/* Precision grid */}
        <div
          className="absolute inset-0 opacity-[0.5] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, hsl(60 4% 10% / 0.06) 1px, transparent 1px), linear-gradient(to bottom, hsl(60 4% 10% / 0.06) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent 75%)',
          }}
        />
        {/* Single cold signal wash */}
        <div
          className="hidden sm:block absolute -top-24 right-[6%] w-[28rem] h-[28rem] rounded-full blur-[110px] pointer-events-none"
          style={{ background: 'hsl(216 100% 50% / 0.09)' }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 lg:py-16">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center">
            {/* Left: copy */}
            <div className="space-y-6">
              <div className="animate-fade-in">
                <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-normal text-muted-foreground">
                  <Sparkles className="w-3 h-3 text-accent" />
                  Built for campus communications teams
                </span>
              </div>

              <h1
                className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] tracking-normal leading-[1.1] animate-fade-in"
                style={{ animationDelay: '0.1s' }}
              >
                <span className="text-foreground">Brand-informed AI for</span>{' '}
                <span className="text-accent">campus communications.</span>
              </h1>

              <p
                className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed animate-fade-in"
                style={{ animationDelay: '0.2s' }}
              >
                You’re balancing the next email, brand approvals, and the bigger campus story. CampusVoice grounds AI in your institution’s voice, facts, and strategy—so your team can focus on the work that moves campus forward.
              </p>

              <div
                className="flex flex-col sm:flex-row gap-3 pt-1 animate-fade-in"
                style={{ animationDelay: '0.3s' }}
              >
                <div className="flex flex-col">
                  <Button
                    asChild
                    size="lg"
                    className="h-12 px-7 rounded-lg bg-accent text-accent-foreground font-semibold border-0 shadow-elevated hover:bg-accent/90 transition-colors"
                  >
                    <Link to="/login?signup=1">
                      Create Your Account
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <span className="text-muted-foreground text-[10px] mt-1.5 font-medium tracking-wide">Self-service · No demo needed</span>
                </div>
                <div className="flex flex-col">
                  <Button
                    asChild
                    variant="ghost"
                    size="lg"
                    className="h-12 px-7 rounded-lg border border-border bg-card text-foreground hover:bg-muted hover:text-foreground"
                  >
                    <Link to="/try-copywriter">Try It Free</Link>
                  </Button>
                  <span className="text-muted-foreground text-[10px] mt-1.5 font-medium tracking-wide">
                    Try a draft · No signup
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 animate-fade-in" style={{ animationDelay: '0.4s' }}>
                <p className="text-muted-foreground text-sm">
                  For community colleges, private colleges, and public universities.
                </p>
                <Link to="/login" className="text-muted-foreground text-xs hover:text-foreground transition-colors underline decoration-border underline-offset-4">
                  Already have an account? Sign in
                </Link>
              </div>
            </div>

            {/* Right: layered signal panel */}
            <div className="relative animate-fade-in" style={{ animationDelay: '0.25s' }}>
              <div className="absolute inset-x-4 -bottom-3 h-full rounded-xl border border-border bg-muted/60" />
              <div className="relative rounded-xl border border-border bg-card shadow-[var(--shadow-lg)] overflow-hidden">
                <div className="flex items-center justify-between border-b border-border px-4 py-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Your campus context
                  </span>
                  <span className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-[hsl(216_100%_50%)]" />
                    Connected
                  </span>
                </div>
                <div className="divide-y divide-border">
                  {[
                    { label: 'Brand foundation', value: 'Voice & positioning' },
                    { label: 'Institutional context', value: 'Facts & stories' },
                    { label: 'Audience', value: 'Students · Alumni · Staff' },
                    { label: 'Team workflow', value: 'Draft · Review · Share' },
                  ].map((row) => (
                    <div key={row.label} className="flex items-center justify-between gap-3 px-4 py-3.5">
                      <span className="text-sm text-muted-foreground">{row.label}</span>
                      <span className="text-right text-xs sm:text-sm font-semibold text-foreground">{row.value}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-border bg-muted/50 px-4 py-3">
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Your team brings the judgment. CampusVoice brings your brand and strategy into the draft.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <AICredibilitySection />

      {/* Hero product proof — static, mobile-fast */}
      <HeroProductProof />

      {/* Social Proof Strip */}
      <SocialProofStrip />

      {/* How It Works Section */}
      <HowItWorksSection />

      {/* Product Showcases Section — Top 2 inline + 3 tabbed */}
      <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden">
        <div className="absolute top-24 right-[8%] w-64 h-64 bg-[hsl(216_100%_50%_/_0.05)] rounded-full blur-[90px]" />

        <div className="max-w-6xl mx-auto relative z-10 space-y-24 sm:space-y-32">
          <ScrollRevealSection>
            <div className="text-center">
              <Badge className="mb-4 rounded-full bg-[hsl(216_100%_50%_/_0.08)] text-[hsl(216_100%_38%)] border-[hsl(216_100%_50%_/_0.25)] uppercase tracking-[0.12em] text-[11px] font-semibold">
                <Sparkles className="w-3 h-3 mr-1" />
                Product Tour
              </Badge>
              <h2 className="font-display tracking-[-0.02em] text-2xl sm:text-3xl text-foreground mb-3">
                The work on your desk. A more connected workflow.
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Draft the campus email. Plan the next campaign. Keep your institution’s voice and your audience connected through it all.
              </p>
            </div>
          </ScrollRevealSection>

          {/* Top 2 showcases inline (lazy) */}
          <Suspense fallback={<div className="h-64" />}>
            <ScrollRevealSection><MessageBuilderShowcase /></ScrollRevealSection>
            <ScrollRevealSection><JourneyBuilderShowcase /></ScrollRevealSection>

            {/* Remaining 3 in tabbed format */}
            <ScrollRevealSection><ProductTourTabs /></ScrollRevealSection>
          </Suspense>
        </div>
      </section>

      {/* Value Proposition Section - Fun Yellow Background */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[hsl(51_22%_93%)] relative overflow-hidden border-y border-border/70">
        <div className="absolute top-12 right-[10%] w-40 h-40 bg-[hsl(216_100%_50%_/_0.07)] rounded-full blur-[70px]" />
        
        {/* Wave transition at bottom */}
        <div className="absolute -bottom-px left-0 right-0">
          <svg 
            viewBox="0 0 1440 80" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto block"
            preserveAspectRatio="none"
          >
            <path 
              d="M0 80L48 70C96 60 192 40 288 35C384 30 480 40 576 45C672 50 768 50 864 45C960 40 1056 30 1152 30C1248 30 1344 40 1392 45L1440 50V80H1392C1344 80 1248 80 1152 80C1056 80 960 80 864 80C768 80 672 80 576 80C480 80 384 80 288 80C192 80 96 80 48 80H0Z" 
              fill="hsl(200 24% 95%)"
            />
          </svg>
        </div>
        
        <div className="max-w-5xl mx-auto relative z-10">
          <ScrollRevealSection>
            <div className="text-center mb-12">
              <h2 className="font-display tracking-[-0.02em] text-2xl sm:text-3xl text-foreground mb-3">
                <span className="text-accent">You know your campus.</span> Give AI that context.
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Your work is more than a first draft. It’s building trust, aligning people, and making change understandable—across a campus with many voices.
              </p>
            </div>
          </ScrollRevealSection>

          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8" aria-label="Core value propositions">
            {valueProps.map((prop, index) => {
              const colors = [
                { bg: 'bg-[hsl(216_100%_50%_/_0.1)]', icon: 'text-[hsl(216_100%_40%)]' },
                { bg: 'bg-[hsl(60_4%_10%_/_0.08)]', icon: 'text-[hsl(60_4%_20%)]' },
                { bg: 'bg-[hsl(216_100%_50%_/_0.1)]', icon: 'text-[hsl(216_100%_40%)]' },
                { bg: 'bg-[hsl(60_4%_10%_/_0.08)]', icon: 'text-[hsl(60_4%_20%)]' },
              ];
              const color = colors[index % 4];
              return (
                <li key={prop.title} className="text-center list-none opacity-0 animate-reveal-up" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className={`w-12 h-12 rounded-xl ${color.bg} flex items-center justify-center mx-auto mb-4 transition-transform group-hover:scale-105`}>
                    <CheckCircle2 className={`w-6 h-6 ${color.icon}`} />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{prop.title}</h3>
                  <p className="text-sm text-muted-foreground">{prop.description}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Features Section - Fresh Mint Background */}
      <section className="pt-16 sm:pt-20 pb-32 sm:pb-36 px-4 sm:px-6 lg:px-8 bg-[hsl(200_24%_95%)] relative overflow-hidden border-t border-border/70">
        <div className="absolute top-16 left-[18%] w-48 h-48 bg-[hsl(216_100%_50%_/_0.07)] rounded-full blur-[80px]" />
        
        <div className="max-w-6xl mx-auto relative z-10">
          <ScrollRevealSection>
            <div className="text-center mb-12">
              <Badge className="mb-4 rounded-full bg-[hsl(60_4%_10%_/_0.06)] text-[hsl(60_4%_20%)] border-[hsl(60_4%_10%_/_0.15)] uppercase tracking-[0.12em] text-[11px] font-semibold">
                <Zap className="w-3 h-3 mr-1" />
                Core Capabilities
              </Badge>
              <h2 className="font-display tracking-[-0.02em] text-2xl sm:text-3xl text-foreground mb-3">
                Powered by <span className="text-[hsl(216_100%_40%)]">Communication Science</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Every feature is designed around how people actually make decisions.
              </p>
            </div>
          </ScrollRevealSection>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5" aria-label="CampusVoice feature list">
            {features.map((feature, index) => {
              const cardColors = [
                { bg: 'bg-card', border: 'border-border', iconBg: 'bg-[hsl(216_100%_50%_/_0.1)]', iconColor: 'text-[hsl(216_100%_40%)]', hoverBorder: 'hover:border-[hsl(216_100%_50%_/_0.5)]' },
                { bg: 'bg-card', border: 'border-border', iconBg: 'bg-[hsl(60_4%_10%_/_0.07)]', iconColor: 'text-[hsl(60_4%_20%)]', hoverBorder: 'hover:border-[hsl(60_4%_10%_/_0.3)]' },
              ];
              const colors = cardColors[index % 2];
              return (
                <li key={feature.title} className="list-none opacity-0 animate-reveal-up" style={{ animationDelay: `${index * 80}ms` }}>
                  <Link 
                    to={feature.link}
                    className={`group ${colors.bg} ${colors.border} border rounded-xl p-6 ${colors.hoverBorder} hover:shadow-[var(--shadow-lg)] hover:-translate-y-1 transition-all duration-300 ease-out cursor-pointer block h-full`}
                    style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}
                  >
                    <div className={`p-2.5 rounded-lg ${colors.iconBg} w-fit mb-4 group-hover:scale-105 transition-transform`}>
                      <feature.icon className={`w-6 h-6 ${colors.iconColor}`} />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                    <div className="mt-4 flex items-center gap-1 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: colors.iconColor.replace('text-[', '').replace(']', '') }}>
                      <span className={colors.iconColor}>Learn more</span>
                      <ArrowRight className={`w-4 h-4 ${colors.iconColor}`} />
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        
        {/* Wave transition to pricing section */}
        <div className="absolute -bottom-px left-0 right-0">
          <svg 
            viewBox="0 0 1440 80" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto block"
            preserveAspectRatio="none"
          >
            <path 
              d="M0 80L60 65C120 50 240 20 360 15C480 10 600 30 720 40C840 50 960 50 1080 45C1200 40 1320 30 1380 25L1440 20V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0Z" 
              className="fill-background"
            />
          </svg>
        </div>
      </section>

      {/* Pricing Signal */}
      <ScrollRevealSection>
        <PricingSignalSection />
      </ScrollRevealSection>

      <aside className="border-y border-border bg-muted/30 px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-5xl flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <p className="text-sm text-muted-foreground">Leading a brand team outside higher education?</p>
          <Button asChild variant="link" className="h-auto justify-start p-0 text-accent">
            <Link to="/for-enterprise">Explore Fieldmark for Enterprise <ArrowRight className="size-4" /></Link>
          </Button>
        </div>
      </aside>

      {/* Secondary CTA Section - Vibrant Purple */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-[hsl(51_22%_93%)] border-y border-border">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-8 right-[12%] w-72 h-72 bg-[hsl(216_100%_50%_/_0.08)] rounded-full blur-[100px]" />
        </div>
        
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="font-display tracking-[-0.02em] text-2xl sm:text-3xl text-foreground mb-4">
            Bring your next campus message. <span className="text-accent">Start there.</span>
          </h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Create an account and explore at your own pace. Start with a public-facing email or campaign brief, and leave private student information out.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              asChild
              size="lg"
              className="h-12 rounded-lg bg-accent text-accent-foreground hover:bg-accent/90 shadow-elevated px-8 font-semibold transition-colors border-0"
            >
              <Link to="/login?signup=1">
                Create Your Account
              </Link>
            </Button>
            <Button
              asChild
              variant="ghost"
              size="lg"
              className="h-12 px-8 text-foreground hover:text-foreground hover:bg-muted rounded-lg border border-border bg-card"
            >
              <Link to="/try-copywriter">
                Try It Free
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <LandingFooter variant="dark" />
    </div>
  );
}
