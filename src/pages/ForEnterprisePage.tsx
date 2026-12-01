import { Link } from "@/lib/router-compat";
import { CampusHero } from "@/components/landing/CampusHero";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Factory,
  Globe,
  Heart,
  Building2,
  Landmark,
  Shield,
  Layers,
  CheckCircle2,
  BarChart3,
  Lock,
  Palette,
  Eye,
  ImageIcon,
  ChevronRight,
  AlertTriangle,
} from "lucide-react";
import { RequestDemoDialog } from "@/components/landing/RequestDemoDialog";
import { SEOHead } from "@/components/SEOHead";
import EnterpriseShowcases from "@/components/enterprise/EnterpriseShowcases";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const industries = [
  {
    icon: Factory,
    title: "Franchise & Reseller Networks",
    pain: "Local dealers creating off-brand ads, translating taglines incorrectly, using outdated logos.",
    example: "Automotive, QSR, retail franchises",
  },
  {
    icon: Globe,
    title: "Global Enterprises",
    pain: "Regional offices in 40+ countries adapting campaigns without brand guardrails.",
    example: "CPG, tech, manufacturing",
  },
  {
    icon: Heart,
    title: "Nonprofits & NGOs",
    pain: "Chapters and affiliates diluting the mission message with inconsistent tone and imagery.",
    example: "United Way, Red Cross, advocacy orgs",
  },
  {
    icon: Building2,
    title: "Healthcare Systems",
    pain: "Individual hospitals and clinics creating inconsistent patient communications.",
    example: "Hospital networks, insurance groups",
  },
  {
    icon: Landmark,
    title: "Financial Services",
    pain: "Branch offices and advisors going rogue on messaging, risking compliance.",
    example: "Banks, insurance, wealth management",
  },
];

const howItWorks = [
  {
    step: "01",
    title: "Define Your Brand DNA",
    description:
      "Upload brand guidelines, voice samples, and approved messaging. Our AI learns your exact tone, terminology, and visual standards.",
    icon: Palette,
  },
  {
    step: "02",
    title: "Distribute & Govern",
    description:
      "Regional teams generate content within your guardrails. Every output is scored against your brand standard before it goes live.",
    icon: Shield,
  },
  {
    step: "03",
    title: "Monitor & Enforce",
    description:
      "A central dashboard shows brand adherence scores across all regions and affiliates. Flag off-brand content before it reaches customers.",
    icon: Eye,
  },
];

const enterpriseFeatures = [
  {
    icon: Layers,
    title: "Multi-Tier Brand Hierarchies",
    description: "HQ → Region → Local. Each level inherits the parent brand and can customize within approved bounds.",
  },
  {
    icon: BarChart3,
    title: "Brand Adherence Scoring",
    description: "Every asset gets a real-time brand score. Spot drift before it becomes a crisis.",
  },
  {
    icon: CheckCircle2,
    title: "Approval Workflows",
    description: "Route content through HQ review before publish. Configurable by region, channel, or risk level.",
  },
  {
    icon: Lock,
    title: "Voice Enforcement Across Languages",
    description: "Content DNA ensures your brand sounds right in every market, every language.",
  },
  {
    icon: ImageIcon,
    title: "Locked Brand Overlays",
    description: "AI Image Studio with approved templates, color palettes, and logo placement rules baked in.",
  },
  {
    icon: Eye,
    title: "Compliance Audit Dashboard",
    description: "Full visibility into brand health across your entire network. Exportable reports for leadership.",
  },
];

const stats = [
  { value: "19+", label: "Channel Formats" },
  { value: "Real-Time", label: "Brand Scoring" },
  { value: "Multi-Level", label: "Governance" },
  { value: "AI-Powered", label: "Voice Enforcement" },
];

/* ------------------------------------------------------------------ */
/*  Brand Degradation Diagram                                          */
/* ------------------------------------------------------------------ */

function BrandDegradationDiagram() {
  const levels = [
    {
      label: "HQ Brand Team",
      message: "Empowering communities through sustainable innovation and shared prosperity.",
      score: 100,
      color: "border-status-strong",
      bg: "bg-status-strong/8",
      scoreBg: "bg-status-strong text-status-strong-foreground",
    },
    {
      label: "Regional Marketing",
      message: "We help communities grow with innovative, sustainable solutions.",
      score: 72,
      color: "border-status-moderate",
      bg: "bg-status-moderate/8",
      scoreBg: "bg-status-moderate text-status-moderate-foreground",
    },
    {
      label: "Local Affiliate",
      message: "Great deals on services near you! Call now for a free quote!!",
      score: 23,
      color: "border-status-attention",
      bg: "bg-status-attention/8",
      scoreBg: "bg-status-attention text-status-attention-foreground",
    },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      {levels.map((level, i) => (
        <div key={level.label}>
          <div className={`rounded-lg border-2 ${level.color} ${level.bg} p-5 transition-all`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {level.label}
              </span>
              <Badge className={`${level.scoreBg} text-xs font-bold`}>
                {level.score}% on-brand
              </Badge>
            </div>
            <p className="text-foreground font-medium italic">"{level.message}"</p>
          </div>
          {i < levels.length - 1 && (
            <div className="flex items-center justify-center py-2 text-muted-foreground">
              <AlertTriangle className="h-4 w-4 mr-2 text-status-attention/60" />
              <span className="text-xs">Brand drift</span>
              <ChevronRight className="h-4 w-4 ml-1 rotate-90" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function ForEnterprisePage() {
  return (
    <>
      <SEOHead
        title="Enterprise Brand Control | CampusVoice.AI"
        description="One brand, every market, always on-voice. Control messaging across franchises, affiliates, regions, and chapters with AI-powered brand governance."
      />

      <div className="min-h-screen bg-background text-foreground">
        <CampusHero audience="industry" />

        {/* ---- THE PROBLEM ---- */}
        <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-muted/40">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-4">
              The Brand Degradation Problem
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Without centralized governance, your carefully crafted brand message
              degrades at every level — like a game of telephone with your reputation at stake.
            </p>
          </div>
          <BrandDegradationDiagram />
          <p className="text-center mt-8 text-sm text-muted-foreground max-w-lg mx-auto">
            Every layer of delegation introduces drift. By the time your message reaches the local level,
            it's unrecognizable — and your brand pays the price.
          </p>
        </section>

        {/* ---- HOW IT WORKS ---- */}
        <section id="how-it-works" className="relative py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-4">
                How Brand Governance Works
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Three steps to ensure every piece of content, in every market, sounds like it came from HQ.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {howItWorks.map((step) => (
                <div
                  key={step.step}
                  className="relative p-6 rounded-lg border border-border bg-card hover:bg-muted/40 transition-colors"
                >
                  <span className="text-5xl font-serif font-bold text-accent/15 absolute top-4 right-5 select-none">
                    {step.step}
                  </span>
                  <div className="p-3 rounded-lg bg-accent/10 w-fit mb-4">
                    <step.icon className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---- INDUSTRY USE CASES ---- */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/40">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-4">
                Built for Distributed Brands
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Any organization with decentralized teams creating content needs a brand command center.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {industries.map((ind) => (
                <Card
                  key={ind.title}
                  className="bg-card border-border hover:border-accent/30 transition-all group"
                >
                  <CardContent className="p-6">
                    <div className="p-3 rounded-lg bg-accent/10 w-fit mb-4">
                      <ind.icon className="h-6 w-6 text-accent" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{ind.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{ind.pain}</p>
                    <span className="text-xs text-muted-foreground italic">{ind.example}</span>
                  </CardContent>
                </Card>
              ))}

              {/* Extra CTA card */}
              <Card className="bg-muted/40 border-border border-dashed flex items-center justify-center min-h-[180px]">
                <CardContent className="p-6 text-center">
                  <p className="text-muted-foreground text-sm mb-4">
                    Don't see your industry? We work with any distributed organization.
                  </p>
                  <RequestDemoDialog
                    trigger={
                      <Button
                        size="sm"
                        className="font-semibold"
                      >
                        Talk to Us
                        <ArrowRight className="ml-2 h-3.5 w-3.5" />
                      </Button>
                    }
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* ---- PRODUCT SHOWCASES ---- */}
        <EnterpriseShowcases />

        {/* ---- ENTERPRISE FEATURES GRID ---- */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-4">
                Enterprise-Grade Brand Control
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Purpose-built features for organizations that can't afford brand inconsistency.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {enterpriseFeatures.map((feat) => (
                <div
                  key={feat.title}
                  className="p-6 rounded-lg border border-border bg-card hover:bg-muted/40 transition-colors"
                >
                  <div className="p-2.5 rounded-lg bg-primary/10 w-fit mb-3">
                    <feat.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-base mb-1.5">{feat.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feat.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---- STATS STRIP ---- */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 border-y border-border bg-muted/40">
          <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-2xl sm:text-3xl font-serif font-bold text-accent">
                  {s.value}
                </p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ---- FINAL CTA ---- */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-4">
              See It in Action for Your Industry
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
              Schedule a personalized demo and discover how CampusVoice gives your brand team
              complete control — no matter how distributed your organization.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/try-copywriter">
                <Button
                  size="lg"
                  className="font-semibold px-8 text-base"
                >
                  See It Write for Your Brand
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <RequestDemoDialog
                trigger={
                  <Button
                    size="lg"
                    variant="outline"
                    className="px-8 text-base"
                  >
                    Request a Demo
                  </Button>
                }
              />
              <Link to="/login?signup=1">
                <Button
                  size="lg"
                  variant="outline"
                  className="px-8 text-base"
                >
                  Create Your Account
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Footer */}
        <LandingFooter variant="light" />
      </div>
    </>
  );
}
