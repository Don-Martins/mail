import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import * as PhosphorIcons from "@phosphor-icons/react";
import {
  Sparkle,
  ArrowRight,
  CheckCircle,
  Lightning,
  ShieldCheck,
  Clock,
  DeviceMobile,
  Star,
  PaperPlaneTilt,
  Copy,
  DownloadSimple,
  Quotes,
  CaretDown,
} from "@phosphor-icons/react";
import { useState } from "react";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import {
  features,
  testimonials,
  pricingPlans,
  faqs,
  trustedLogos,
  templates,
} from "@/lib/mock-data";

type IconMap = Record<
  string,
  React.ComponentType<{
    size?: number;
    weight?: "duotone" | "fill" | "regular" | "bold" | "light" | "thin";
  }>
>;
const Icons = PhosphorIcons as unknown as IconMap;

export const Route = createFileRoute("/")({
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <TrustedBy />
      <Features />
      <TemplatesPreview />
      <HowItWorks />
      <WhyChoose />
      <Testimonials />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 gradient-soft" />
      <div className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-16 sm:px-6 lg:px-8 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-4 py-1.5 text-xs font-semibold text-primary">
              <Sparkle weight="fill" size={14} /> The email co-pilot for job seekers
            </span>
            <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-heading sm:text-6xl lg:text-7xl">
              Create Professional <br /> Job Application <br />
              <span className="bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
                Emails in Minutes.
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-body">
              MailCraft Jobs turns your details into recruiter-ready emails — with the right tone,
              subject line, and structure. No writer's block. No copy-paste guesswork.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/dashboard/generate"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-elegant transition-all hover:bg-primary-hover hover:shadow-xl"
              >
                Start crafting{" "}
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/templates"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3.5 text-sm font-semibold text-heading hover:bg-accent"
              >
                Browse templates
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6 text-xs text-subtle">
              <span className="flex items-center gap-1.5">
                <CheckCircle weight="fill" size={16} className="text-success" /> No credit card
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle weight="fill" size={16} className="text-success" /> 12+ templates
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle weight="fill" size={16} className="text-success" /> Free forever plan
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative"
          >
            <EmailPreviewCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function EmailPreviewCard() {
  const [activeTab, setActiveTab] = useState<"generate" | "templates" | "analytics">("generate");
  const [company, setCompany] = useState<"notion" | "linear" | "figma">("notion");
  const [tone, setTone] = useState<"bold" | "warm" | "analytical">("warm");
  const [copied, setCopied] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSelectCompany = (comp: "notion" | "linear" | "figma") => {
    if (comp === company) return;
    setIsGenerating(true);
    setCompany(comp);
    setTimeout(() => setIsGenerating(false), 500);
  };

  const handleSelectTone = (t: "bold" | "warm" | "analytical") => {
    if (t === tone) return;
    setIsGenerating(true);
    setTone(t);
    setTimeout(() => setIsGenerating(false), 500);
  };

  const currentEmail = DEMO_EMAILS[company];
  const emailData = currentEmail[tone];

  const handleCopy = () => {
    const textToCopy = `Subject: ${emailData.subject}\n\n${emailData.body.join("\n\n")}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative">
      {/* Background ambient glowing spheres */}
      <div className="absolute -right-12 -top-12 h-72 w-72 rounded-full bg-primary/20 opacity-30 blur-3xl" />
      <div className="absolute -bottom-16 -left-16 h-80 w-80 rounded-full bg-primary-light/20 opacity-25 blur-3xl" />

      {/* Main Glassmorphic Workspace Window */}
      <div className="relative overflow-hidden rounded-[2.5rem] border border-border/80 bg-surface/90 shadow-2xl backdrop-blur-md">
        {/* Window Chrome Header */}
        <div className="flex items-center justify-between border-b border-border/50 bg-background/45 px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-red-400/80 transition-colors hover:bg-red-500" />
            <span className="h-3 w-3 rounded-full bg-yellow-400/80 transition-colors hover:bg-yellow-500" />
            <span className="h-3 w-3 rounded-full bg-green-400/80 transition-colors hover:bg-green-500" />
            <div className="ml-4 flex items-center gap-1.5 rounded-full bg-background/50 px-3 py-1 text-[10px] font-mono text-subtle border border-border/30">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              <span>mailcraft-copilot-v2.0</span>
            </div>
          </div>

          {/* Glass Navbar Tabs */}
          <div className="flex rounded-full bg-background/70 p-0.5 border border-border/40">
            <button
              onClick={() => setActiveTab("generate")}
              className={`flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                activeTab === "generate"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-body hover:text-heading"
              }`}
            >
              <Sparkle weight={activeTab === "generate" ? "fill" : "regular"} size={13} />
              Craft
            </button>
            <button
              onClick={() => setActiveTab("templates")}
              className={`flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                activeTab === "templates"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-body hover:text-heading"
              }`}
            >
              <PaperPlaneTilt weight={activeTab === "templates" ? "fill" : "regular"} size={13} />
              Templates
            </button>
            <button
              onClick={() => setActiveTab("analytics")}
              className={`flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                activeTab === "analytics"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-body hover:text-heading"
              }`}
            >
              <Star weight={activeTab === "analytics" ? "fill" : "regular"} size={13} />
              Analytics
            </button>
          </div>
        </div>

        {/* Tab content space */}
        <div className="p-6 min-h-[410px] bg-gradient-to-b from-background/10 to-background/30 flex flex-col justify-between">
          {activeTab === "generate" && (
            <div className="space-y-6 flex-1 flex flex-col justify-between">
              {/* Dynamic Interactive controls row */}
              <div className="grid gap-4 sm:grid-cols-2">
                {/* Company target picker */}
                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-subtle block">
                    Target Company
                  </span>
                  <div className="flex gap-2 bg-background/50 p-1 rounded-xl border border-border/40">
                    <button
                      onClick={() => handleSelectCompany("notion")}
                      className={`flex-1 flex items-center justify-center gap-1 rounded-lg py-1.5 text-xs font-semibold transition-all ${
                        company === "notion"
                          ? "bg-surface text-heading shadow-sm ring-1 ring-border/50"
                          : "text-subtle hover:text-body"
                      }`}
                    >
                      <span className="w-2 h-2 rounded-full bg-neutral-900" />
                      Notion
                    </button>
                    <button
                      onClick={() => handleSelectCompany("linear")}
                      className={`flex-1 flex items-center justify-center gap-1 rounded-lg py-1.5 text-xs font-semibold transition-all ${
                        company === "linear"
                          ? "bg-indigo-950 text-indigo-200 shadow-sm ring-1 ring-indigo-500/30"
                          : "text-subtle hover:text-body"
                      }`}
                    >
                      <span className="w-2 h-2 rounded-full bg-indigo-500" />
                      Linear
                    </button>
                    <button
                      onClick={() => handleSelectCompany("figma")}
                      className={`flex-1 flex items-center justify-center gap-1 rounded-lg py-1.5 text-xs font-semibold transition-all ${
                        company === "figma"
                          ? "bg-amber-950 text-amber-200 shadow-sm ring-1 ring-amber-500/30"
                          : "text-subtle hover:text-body"
                      }`}
                    >
                      <span className="w-2 h-2 rounded-full bg-amber-500" />
                      Figma
                    </button>
                  </div>
                </div>

                {/* Tone picker */}
                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-subtle block">
                    Recruiter Tone
                  </span>
                  <div className="flex gap-1.5 bg-background/50 p-1 rounded-xl border border-border/40">
                    <button
                      onClick={() => handleSelectTone("bold")}
                      className={`flex-1 rounded-lg py-1.5 text-xs font-semibold transition-all ${
                        tone === "bold"
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "text-subtle hover:text-body"
                      }`}
                    >
                      Bold ⚡
                    </button>
                    <button
                      onClick={() => handleSelectTone("warm")}
                      className={`flex-1 rounded-lg py-1.5 text-xs font-semibold transition-all ${
                        tone === "warm"
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "text-subtle hover:text-body"
                      }`}
                    >
                      Warm 🌱
                    </button>
                    <button
                      onClick={() => handleSelectTone("analytical")}
                      className={`flex-1 rounded-lg py-1.5 text-xs font-semibold transition-all ${
                        tone === "analytical"
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "text-subtle hover:text-body"
                      }`}
                    >
                      Data 📊
                    </button>
                  </div>
                </div>
              </div>

              {/* Live Email Draft Pane */}
              <div className="relative rounded-2xl border border-border/50 bg-surface/95 p-5 shadow-inner flex-1 mt-4">
                {isGenerating ? (
                  /* High Fidelity Loading skeleton simulating AI writing */
                  <div className="space-y-4 py-3 animate-pulse">
                    <div className="h-4 bg-primary-soft/40 rounded-full w-2/3" />
                    <div className="space-y-2.5 pt-4">
                      <div className="h-3.5 bg-muted/60 rounded-full w-1/4" />
                      <div className="h-3.5 bg-muted/60 rounded-full w-11/12" />
                      <div className="h-3.5 bg-muted/60 rounded-full w-10/12" />
                      <div className="h-3.5 bg-muted/60 rounded-full w-5/6" />
                    </div>
                    <div className="h-3.5 bg-muted/60 rounded-full w-1/3 pt-4" />
                  </div>
                ) : (
                  /* Rendered Email content */
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-bold uppercase tracking-widest text-subtle">
                          Subject Line
                        </span>
                        <span className="inline-flex items-center gap-1 rounded bg-success/15 px-2 py-0.5 text-[9px] font-semibold text-success border border-success/20">
                          98% Recruiter Match
                        </span>
                      </div>
                      <p className="mt-1 font-display font-extrabold text-heading text-sm md:text-base border-b border-border/30 pb-3">
                        {emailData.subject}
                      </p>
                    </div>

                    <div className="space-y-2 text-xs md:text-sm text-body leading-relaxed max-h-[160px] overflow-y-auto pr-1">
                      {emailData.body.map((para, pIdx) => (
                        <p key={pIdx} className={pIdx === 1 ? "text-heading font-medium" : ""}>
                          {para}
                        </p>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Bottom Interactive Workspace Action Bar */}
              <div className="flex items-center justify-between pt-3 border-t border-border/30 mt-4">
                <div className="flex items-center gap-4 text-[11px] text-subtle font-mono">
                  <span>
                    Target: <strong className="text-body font-semibold">{currentEmail.role}</strong>
                  </span>
                  <span className="hidden sm:inline">•</span>
                  <span className="hidden sm:inline">
                    Context: <strong className="text-body font-semibold">Grounded AI</strong>
                  </span>
                </div>

                <button
                  onClick={handleCopy}
                  className={`flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold transition-all shadow-md active:scale-95 ${
                    copied
                      ? "bg-success text-white shadow-success/10"
                      : "bg-primary text-primary-foreground hover:bg-primary-hover hover:shadow-primary/20"
                  }`}
                >
                  {copied ? (
                    <>
                      <CheckCircle weight="fill" size={15} />
                      Copied Draft!
                    </>
                  ) : (
                    <>
                      <Copy size={15} />
                      Copy to Clipboard
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {activeTab === "templates" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4 flex-1 flex flex-col justify-between"
            >
              <div>
                <h4 className="font-display font-extrabold text-heading text-base">
                  Explore Pre-Designed Pipelines
                </h4>
                <p className="text-xs text-subtle mt-0.5">
                  Quickly select a framework based on your job application cycle.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 mt-2">
                {[
                  {
                    title: "Direct Warm Outreach",
                    desc: "For pitching yourself directly to recruiters or department leads.",
                    rate: "76% Open",
                    icon: Sparkle,
                  },
                  {
                    title: "The Referral Request",
                    desc: "Polite, structured templates to ask secondary connections for a warm intro.",
                    rate: "84% Reply",
                    icon: Star,
                  },
                  {
                    title: "Post-Interview Thank You",
                    desc: "Sustain your momentum with professional follow-ups that reinforce value.",
                    rate: "92% Score",
                    icon: PaperPlaneTilt,
                  },
                  {
                    title: "The Counter Offer",
                    desc: "Structured blueprints to confidently negotiate compensation matrices.",
                    rate: "89% Match",
                    icon: Clock,
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="group border border-border/60 bg-surface/80 p-4 rounded-xl hover:border-primary/40 hover:bg-surface transition-all cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 text-[9px] font-bold text-primary uppercase tracking-wider">
                          <item.icon size={11} weight="fill" />
                          Template 0{i + 1}
                        </span>
                        <span className="text-[10px] font-semibold text-success bg-success/10 px-1.5 py-0.25 rounded">
                          {item.rate}
                        </span>
                      </div>
                      <h5 className="font-display font-bold text-heading text-sm mt-1.5 group-hover:text-primary transition-colors">
                        {item.title}
                      </h5>
                      <p className="text-[11px] text-body mt-1 leading-snug">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center pt-2">
                <Link
                  to="/templates"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                >
                  Browse all 12+ premium templates <ArrowRight size={13} />
                </Link>
              </div>
            </motion.div>
          )}

          {activeTab === "analytics" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6 flex-1 flex flex-col justify-between"
            >
              <div>
                <h4 className="font-display font-extrabold text-heading text-base">
                  Outreach Performance Suite
                </h4>
                <p className="text-xs text-subtle mt-0.5 font-sans">
                  Visualizing response rate growths against traditional blank-page pitches.
                </p>
              </div>

              {/* Graphical Trend Line and Stats */}
              <div className="grid gap-4 sm:grid-cols-3 mt-1">
                <div className="border border-border/50 bg-surface p-4 rounded-xl text-center">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-subtle">
                    Average Response Rate
                  </span>
                  <div className="font-display font-black text-heading text-3xl mt-1 text-primary">
                    84.6%
                  </div>
                  <span className="text-[9px] text-success font-semibold bg-success/15 px-1.5 py-0.5 rounded-full mt-2 inline-block">
                    +24.2% boost
                  </span>
                </div>
                <div className="border border-border/50 bg-surface p-4 rounded-xl text-center">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-subtle">
                    Recruiter Wait Time
                  </span>
                  <div className="font-display font-black text-heading text-3xl mt-1">2.1 Hrs</div>
                  <span className="text-[9px] text-indigo-500 font-semibold bg-indigo-500/15 px-1.5 py-0.5 rounded-full mt-2 inline-block">
                    Instant response
                  </span>
                </div>
                <div className="border border-border/50 bg-surface p-4 rounded-xl text-center">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-subtle">
                    Job Opportunities Won
                  </span>
                  <div className="font-display font-black text-heading text-3xl mt-1 text-success">
                    14 Won
                  </div>
                  <span className="text-[9px] text-amber-500 font-semibold bg-amber-500/15 px-1.5 py-0.5 rounded-full mt-2 inline-block">
                    100% hiring score
                  </span>
                </div>
              </div>

              {/* SVG Sparkline Graph */}
              <div className="border border-border/40 bg-surface/70 rounded-xl p-4 flex-1 flex flex-col justify-between min-h-[110px] mt-2">
                <div className="flex justify-between items-center text-[10px] text-subtle font-mono">
                  <span>Weekly outreach engagement scale (Last 30 Days)</span>
                  <span className="text-primary font-semibold">Active Campaign Live</span>
                </div>

                {/* Simulated Chart */}
                <div className="h-16 w-full mt-2 flex items-end">
                  <svg className="w-full h-full" viewBox="0 0 400 60" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {/* Fill */}
                    <path
                      d="M 0 55 Q 50 45 100 35 T 200 48 T 300 15 T 400 5 L 400 60 L 0 60 Z"
                      fill="url(#chartGradient)"
                    />
                    {/* Line */}
                    <path
                      d="M 0 55 Q 50 45 100 35 T 200 48 T 300 15 T 400 5"
                      fill="none"
                      stroke="var(--color-primary)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    {/* Glowing point at end */}
                    <circle cx="400" cy="5" r="4.5" fill="var(--color-primary)" />
                    <circle
                      cx="400"
                      cy="5"
                      r="9"
                      fill="none"
                      stroke="var(--color-primary)"
                      strokeWidth="1.5"
                      className="animate-ping"
                    />
                  </svg>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Floating annotation: AI Optimization Indicator */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-6 -left-8 hidden md:block rounded-2xl border border-border bg-surface p-4 shadow-xl z-20"
      >
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-success/15 text-success">
            <CheckCircle weight="fill" size={20} />
          </span>
          <div>
            <p className="text-xs font-extrabold text-heading">Verified Recruiter Grade</p>
            <p className="text-[10px] text-subtle">ATS-proof structure</p>
          </div>
        </div>
      </motion.div>

      {/* Floating annotation: A/B Open-Rate Score Card */}
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute -right-8 -bottom-10 hidden md:block rounded-2xl border border-border bg-surface/95 px-4 py-3.5 shadow-xl max-w-[200px] z-20 backdrop-blur-sm"
      >
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-bold text-primary uppercase tracking-widest">
              A/B Optimizer
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          </div>
          <p className="text-[11px] font-bold text-heading leading-snug">
            "Request for brief chat"
          </p>
          <div className="flex items-center justify-between pt-1">
            <span className="text-[9px] text-subtle">Open Rate score</span>
            <span className="text-xs font-black text-success">94% score</span>
          </div>
        </div>
      </motion.div>

      {/* Pointer Indicators (Like the Chatly reference UI) */}
      <div className="absolute -left-12 top-1/3 hidden lg:flex items-center gap-2 text-subtle text-xs bg-background/80 border border-border/40 px-3 py-1.5 rounded-full shadow-sm">
        <Sparkle weight="fill" className="text-primary" size={13} />
        <span>Grounded Recruiter AI</span>
      </div>

      <div className="absolute -right-16 top-1/4 hidden lg:flex items-center gap-2 text-subtle text-xs bg-background/80 border border-border/40 px-3 py-1.5 rounded-full shadow-sm">
        <Lightning weight="fill" className="text-amber-500" size={13} />
        <span>Instantly Rewritable</span>
      </div>
    </div>
  );
}

const DEMO_EMAILS = {
  notion: {
    name: "Notion",
    logoColor: "text-neutral-900 bg-neutral-100",
    role: "Product Designer",
    bold: {
      subject: "Shaking up product design at Notion",
      body: [
        "Dear Notion Design Team,",
        "I'm not here to write another generic pitch. I've spent the last 48 hours auditing your block editor interactions and identified three design opportunities to reduce block creation friction by 14%.",
        "With 4 years building tactile SaaS design systems, I thrive where productivity meets craft. Let's leap beyond documents into fully ambient creation spaces.",
        "When can we jump on a brief 10-minute critique of my Notion prototypes?",
        "Warmly,",
        "Amaka Okafor",
      ],
    },
    warm: {
      subject: "A lifelong power-user's case for Notion's design team",
      body: [
        "Dear Ms. Chen,",
        "Every single day of my professional life starts and ends inside a Notion workspace. Contributing to the canvas that helps millions structure their thoughts would be an absolute honor.",
        "As a Product Designer with 4 years of experience crafting collaborative document environments, I understand how to design with deep empathy for heavy workflows.",
        "I would welcome the opportunity to connect and discuss how my blend of passion and production design experience can elevate Notion's next chapter.",
        "With respect and admiration,",
        "Amaka Okafor",
      ],
    },
    analytical: {
      subject: "UX Audit: Solving block drag-and-drop latency (Designer Application)",
      body: [
        "Dear Notion Recruiting Team,",
        "I analyzed user feedback on your latest web app release and noticed a recurrent theme around mobile block indentation. I modeled a spring-physics drop interaction that handles this natively.",
        "Over the last 4 years at Linear & Figma, my metrics-driven design work resulted in a 22% uplift in workspace retention. I'd love to apply this analytical rigor to Notion.",
        "Let me know when you are available for a brief introductory call next week.",
        "Best regards,",
        "Amaka Okafor",
      ],
    },
  },
  linear: {
    name: "Linear",
    logoColor: "text-indigo-400 bg-indigo-950",
    role: "Senior Product Designer",
    bold: {
      subject: "Uncompromising speed: Application for Senior Product Designer",
      body: [
        "Hi Karri,",
        "Linear is the absolute gold standard of software craftsmanship. I don't build bloatware; I build fast, high-fidelity developer tools designed for keyboard-first efficiency.",
        "I have 4 years of experience scaling productivity apps and am ready to start shipping world-class interfaces from day one. Let's make issue tracking feel like playing an instrument.",
        "Let me know if you are open to reviewing my designs for custom developer timelines.",
        "Uncompromisingly,",
        "Amaka Okafor",
      ],
    },
    warm: {
      subject: "Sustaining craftsmanship: Why I want to design Linear",
      body: [
        "Dear Linear Design Team,",
        "Your dedication to details—from keyboard shortcuts to perfect dark mode contrasts—inspired me to rethink what professional software can be.",
        "With 4 years shaping high-performance SaaS tools, I've learned that great design isn't decorated; it's engineered with profound care. I'd love to join your small, highly-aligned design group.",
        "I'd love to share my portfolio and chat about the future of keyboard-driven collaboration.",
        "With great appreciation,",
        "Amaka Okafor",
      ],
    },
    analytical: {
      subject: "Optimizing sprint backlog rendering performance by 30% (Designer Application)",
      body: [
        "Dear Linear Team,",
        "I mapped the interaction cycle of engineering managers planning sprints. By introducing progressive rendering of list states, we can cut load-state friction by 30%.",
        "Having led technical product design at Figma, I specialize in complex workspaces with extreme data density. Let's collaborate to make professional tools even faster.",
        "I would love to walk you through my backlog UX study at your earliest convenience.",
        "Best,",
        "Amaka Okafor",
      ],
    },
  },
  figma: {
    name: "Figma",
    logoColor: "text-amber-500 bg-amber-950",
    role: "Figma Community Designer",
    bold: {
      subject: "Extending the canvas: Let's design Figma's multiplayer ecosystem",
      body: [
        "Hi Dylan,",
        "Figma made design collaborative, but the future lies in extending the canvas to entirely new modes of real-time engineering. I want to build that bridge.",
        "I've built 3 community plugins that are currently used by over 24,000 active creators worldwide. I know your API, your design system, and your user base like my own.",
        "Can we connect for 10 minutes to talk about the future of Figma plugins?",
        "Let's create,",
        "Amaka Okafor",
      ],
    },
    warm: {
      subject: "Shaping the canvas of my dreams — Figma Application",
      body: [
        "Dear Figma Design Team,",
        "Figma is where my ideas turn into reality. It's more than a utility; it's a home for my creativity. Contributing back to the canvas itself would be the pinnacle of my career.",
        "I bring 4 years of experience designing visual multiplayer apps and would bring immense dedication, respect, and warm collaboration to your design community team.",
        "I hope to connect soon to discuss my passion and how I can help design Figma.",
        "Warmest regards,",
        "Amaka Okafor",
      ],
    },
    analytical: {
      subject: "Solving multiplayer mouse cursor collision fatigue — Figma Study",
      body: [
        "Dear Figma Team,",
        "In document workspaces with 20+ active collaborators, cursor collision is a major visual distractor. I designed a smart magnetic cursor clustering algorithm that decreases sensory overload.",
        "I combine visual design with deep interaction engineering, achieving high usability scores for real-time collaboration. I'd love to bring this focus to Figma.",
        "Let's connect next week to discuss visual performance metrics in design platforms.",
        "Sincerely,",
        "Amaka Okafor",
      ],
    },
  },
};

function TrustedBy() {
  return (
    <section className="border-y border-border bg-surface/60 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-subtle">
          Trusted by job seekers heading to
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {trustedLogos.map((logo) => (
            <span
              key={logo}
              className="font-display text-lg font-bold text-subtle/70 grayscale transition hover:text-heading hover:grayscale-0"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Features"
          title="Everything you need to sound like a pro."
          subtitle="A focused toolkit designed around one thing: getting you a reply."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = Icons[f.icon];
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group rounded-3xl border border-border bg-surface p-7 shadow-card transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-elegant"
              >
                <span className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-primary-soft text-primary transition-colors group-hover:gradient-primary group-hover:text-white">
                  {Icon && <Icon size={22} weight="duotone" />}
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-heading">{f.title}</h3>
                <p className="mt-2 text-sm text-body">{f.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TemplatesPreview() {
  return (
    <section className="bg-surface/60 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Templates"
          title="The right template for every moment."
          subtitle="From your first internship to your next promotion."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {templates.slice(0, 6).map((t, i) => {
            const Icon = Icons[t.icon] ?? Sparkle;
            return (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 hover:border-primary/30"
              >
                <span className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                  <Icon size={20} weight="duotone" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-primary">
                    {t.category}
                  </p>
                  <h4 className="mt-1 font-display font-bold text-heading">{t.title}</h4>
                  <p className="mt-1 text-sm text-body">{t.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
        <div className="mt-10 text-center">
          <Link
            to="/templates"
            className="inline-flex items-center gap-2 font-semibold text-primary hover:gap-3"
          >
            View all templates <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      title: "Choose an email type",
      desc: "Pick from 12+ purpose-built templates.",
      icon: Sparkle,
    },
    {
      title: "Enter your details",
      desc: "Role, company, experience, tone — the essentials.",
      icon: PaperPlaneTilt,
    },
    {
      title: "Generate your email",
      desc: "See a fully drafted, recruiter-ready message.",
      icon: Lightning,
    },
    {
      title: "Copy or download",
      desc: "Ship as PDF, DOCX, TXT — or straight to clipboard.",
      icon: DownloadSimple,
    },
  ];
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="How it works" title="From blank page to inbox in 4 steps." />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="relative rounded-3xl border border-border bg-surface p-6"
              >
                <span className="absolute -top-4 left-6 grid h-8 w-8 place-items-center rounded-full gradient-primary text-xs font-bold text-white shadow-elegant">
                  0{i + 1}
                </span>
                <Icon size={28} weight="duotone" className="mt-2 text-primary" />
                <h4 className="mt-4 font-display text-lg font-bold text-heading">{s.title}</h4>
                <p className="mt-1 text-sm text-body">{s.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function WhyChoose() {
  const items = [
    {
      icon: Star,
      title: "Professional quality",
      desc: "Every email reads like it was written by a senior recruiter.",
    },
    {
      icon: Lightning,
      title: "Fast generation",
      desc: "Under 60 seconds from form to finished email.",
    },
    {
      icon: DeviceMobile,
      title: "Mobile-friendly",
      desc: "Craft emails on the go — everything works on a phone.",
    },
    { icon: Clock, title: "Time-saving", desc: "Stop rewriting the same email 20 different ways." },
    {
      icon: ShieldCheck,
      title: "Modern interface",
      desc: "Delightful, accessible, and never in your way.",
    },
    { icon: Sparkle, title: "Easy to use", desc: "Fill a form, review, copy. That's it." },
  ];
  return (
    <section className="relative overflow-hidden bg-surface/60 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Why choose us"
          title="Built for job seekers, obsessed with quality."
        />
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => {
            const Icon = it.icon;
            return (
              <div key={it.title} className="rounded-2xl border border-border bg-surface p-6">
                <Icon size={26} weight="duotone" className="text-primary" />
                <h4 className="mt-4 font-display font-bold text-heading">{it.title}</h4>
                <p className="mt-1 text-sm text-body">{it.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [activeCategory, setActiveCategory] = useState<
    "all" | "design" | "engineering" | "marketing" | "grads"
  >("all");

  const categories: {
    id: "all" | "design" | "engineering" | "marketing" | "grads";
    label: string;
  }[] = [
    { id: "all", label: "All Stories" },
    { id: "design", label: "Designers" },
    { id: "engineering", label: "Engineers" },
    { id: "marketing", label: "Marketing & PM" },
    { id: "grads", label: "Recent Grads" },
  ];

  const CUSTOM_TESTIMONIALS = [
    {
      name: "Amaka Okafor",
      role: "Product Designer",
      category: "design",
      handle: "@amaka.design",
      quote:
        "MailCraft turned my scattered, text-heavy drafts into a crisp, high-signal case study pitch. I applied to Notion and landed a principal recruiter screen within 48 hours. The team explicitly complimented how high-signal and tailored the email was.",
      avatar: "AO",
      avatarBg: "from-pink-500 to-rose-500",
      rating: 5,
      outcome: "Landed Notion Screen",
      outcomeColor:
        "bg-zinc-950/5 text-zinc-900 border-zinc-950/10 dark:bg-zinc-100/15 dark:text-zinc-100 dark:border-zinc-100/10",
      featured: true,
    },
    {
      name: "David Kalu",
      role: "Senior Frontend Dev",
      category: "engineering",
      handle: "@david_k_codes",
      quote:
        "I stopped copying boilerplate off Google. With MailCraft's 'Bold' tone, it keeps my raw technical voice but polishes the edges perfectly. Landed interview rounds with both Linear and Vercel in the same week.",
      avatar: "DK",
      avatarBg: "from-blue-500 to-indigo-500",
      rating: 5,
      outcome: "Landed Vercel & Linear rounds",
      outcomeColor:
        "bg-indigo-500/10 text-indigo-600 border-indigo-500/20 dark:text-indigo-400 dark:bg-indigo-500/15",
      featured: false,
    },
    {
      name: "Zara Mbachu",
      role: "Growth Marketer",
      category: "marketing",
      handle: "@zaramarketing",
      quote:
        "The tone controller is absolute magic. I switched from 'Friendly' to 'Analytical' and watched my recruiter reply-rate jump by 35%. Pitching to busy CMOs and growth leads suddenly feels like an unfair advantage.",
      avatar: "ZM",
      avatarBg: "from-teal-500 to-emerald-500",
      rating: 5,
      outcome: "+35% Reply-rate surge",
      outcomeColor:
        "bg-emerald-500/10 text-emerald-600 border-emerald-500/20 dark:text-emerald-400 dark:bg-emerald-500/15",
      featured: false,
    },
    {
      name: "Sarah Parker",
      role: "Lead Product Manager",
      category: "marketing", // Maps to marketing & PM category tab
      handle: "@sarah_pm",
      quote:
        "The Counter Offer negotiator template paid for itself instantly. It helped me structure my salary counter-proposal with precise business metrics. Secured a 15% increase above the initial base salary without any awkward back-and-forth friction.",
      avatar: "SP",
      avatarBg: "from-purple-500 to-violet-500",
      rating: 5,
      outcome: "+15% Salary boost negotiated",
      outcomeColor:
        "bg-purple-500/10 text-purple-600 border-purple-500/20 dark:text-purple-400 dark:bg-purple-500/15",
      featured: true,
    },
    {
      name: "Tunde Adebayo",
      role: "NYSC Corper / Graduate",
      category: "grads",
      handle: "@tunde_ao",
      quote:
        "As a recent graduate, I had no idea how to pitch myself without sounding desperate. MailCraft helped me frame my NYSC local project metrics beautifully. Applied to 12 companies, got 4 immediate callbacks.",
      avatar: "TA",
      avatarBg: "from-amber-500 to-orange-500",
      rating: 5,
      outcome: "4 Immediate callbacks",
      outcomeColor:
        "bg-amber-500/10 text-amber-600 border-amber-500/20 dark:text-amber-400 dark:bg-amber-500/15",
      featured: false,
    },
    {
      name: "Marcus Leung",
      role: "Creative Director",
      category: "design",
      handle: "@marcus_creative",
      quote:
        "I am extremely obsessed with visual details. The pristine structure, tracking, and layout of the generated email copy match the level of craftsmanship I expect in elite design teams. Truly a masterpiece.",
      avatar: "ML",
      avatarBg: "from-rose-500 to-red-500",
      rating: 5,
      outcome: "100% Craftsmanship score",
      outcomeColor:
        "bg-rose-500/10 text-rose-600 border-rose-500/20 dark:text-rose-400 dark:bg-rose-500/15",
      featured: false,
    },
  ];

  const filteredTestimonials =
    activeCategory === "all"
      ? CUSTOM_TESTIMONIALS
      : CUSTOM_TESTIMONIALS.filter((t) => t.category === activeCategory);

  return (
    <section className="relative overflow-hidden py-24 bg-gradient-to-b from-background via-surface/30 to-background">
      {/* Decorative vector meshes in background to simulate Dribbble/Framer showcases */}
      <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl opacity-40 pointer-events-none" />
      <div className="absolute right-10 bottom-10 h-72 w-72 rounded-full bg-primary-light/10 blur-3xl opacity-30 pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <SectionHeader
            eyebrow="Wall of Love"
            title="Job seekers who found their words."
            subtitle="Read real stories from designers, engineers, and creators who transformed their outreach."
          />
        </div>

        {/* Beautiful Dribbble-style filter tabs bar */}
        <div className="mt-10 flex justify-center">
          <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-border/80 bg-surface/80 p-1.5 shadow-soft backdrop-blur-sm">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative rounded-full px-5 py-2 text-xs font-bold transition-all ${
                  activeCategory === cat.id
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-body hover:text-heading hover:bg-background/60"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Bento Grid layout representing the modern Framer design */}
        <motion.div layout className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredTestimonials.map((t, i) => (
            <motion.div
              layout
              key={t.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className={`group relative rounded-[2rem] border border-border/80 bg-surface p-8 transition-all hover:border-primary/40 hover:shadow-elegant ${
                t.featured ? "lg:col-span-2" : "lg:col-span-1"
              }`}
            >
              {/* Quotes graphic mark */}
              <div className="absolute right-8 top-8 opacity-10 text-primary transition-transform duration-300 group-hover:scale-110">
                <Quotes size={48} weight="fill" />
              </div>

              {/* Card content */}
              <div className="space-y-6">
                {/* Visual tags & rating */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="flex gap-0.5">
                    {[...Array(t.rating)].map((_, idx) => (
                      <Star key={idx} weight="fill" size={13} className="text-amber-400" />
                    ))}
                  </div>

                  {/* Verified outcome pills */}
                  <span className="inline-flex items-center gap-1 rounded-full bg-success/10 border border-success/15 px-2.5 py-0.5 text-[9px] font-extrabold tracking-widest text-success uppercase">
                    <span className="h-1 w-1 rounded-full bg-success animate-pulse" />
                    Verified Outcome
                  </span>

                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${t.outcomeColor}`}
                  >
                    {t.outcome}
                  </span>
                </div>

                {/* Testimonial text */}
                <p
                  className={`font-display text-heading tracking-tight font-medium ${
                    t.featured ? "text-base md:text-lg leading-relaxed" : "text-sm leading-relaxed"
                  }`}
                >
                  "{t.quote}"
                </p>

                {/* User author bio line */}
                <div className="flex items-center gap-3 pt-4 border-t border-border/30">
                  <span
                    className={`grid h-11 w-11 place-items-center rounded-full bg-gradient-to-tr ${t.avatarBg} text-xs font-black text-white shadow-sm`}
                  >
                    {t.avatar}
                  </span>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="text-sm font-extrabold text-heading">{t.name}</p>
                      <span className="h-1 w-1 rounded-full bg-muted-foreground/30" />
                      <p className="text-[11px] font-mono text-subtle">{t.handle}</p>
                    </div>
                    <p className="text-xs text-subtle font-medium mt-0.5">{t.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="bg-surface/60 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Pricing"
          title="Simple, transparent pricing."
          subtitle="No contracts. No surprise fees."
        />
        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-3xl border p-8 ${
                plan.popular
                  ? "gradient-primary border-transparent text-white shadow-elegant lg:-translate-y-4 lg:scale-105"
                  : "border-border bg-surface"
              }`}
            >
              {plan.popular && (
                <span className="absolute right-6 top-6 rounded-full bg-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur">
                  Most popular
                </span>
              )}
              <div className="flex items-baseline gap-1">
                <span
                  className={`font-display text-5xl font-extrabold ${plan.popular ? "text-white" : "text-heading"}`}
                >
                  ${plan.price}
                </span>
                <span className={`text-sm ${plan.popular ? "text-white/80" : "text-subtle"}`}>
                  /month
                </span>
              </div>
              <h3
                className={`mt-6 font-display text-2xl font-bold ${plan.popular ? "text-white" : "text-heading"}`}
              >
                {plan.name}
              </h3>
              <p className={`mt-1 text-sm ${plan.popular ? "text-white/85" : "text-body"}`}>
                {plan.tagline}
              </p>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li
                    key={f}
                    className={`flex items-start gap-2 text-sm ${plan.popular ? "text-white/95" : "text-body"}`}
                  >
                    <CheckCircle
                      weight="fill"
                      size={18}
                      className={
                        plan.popular ? "text-white flex-shrink-0" : "text-primary flex-shrink-0"
                      }
                    />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={`mt-8 w-full rounded-full py-3 text-sm font-semibold ${
                  plan.popular
                    ? "bg-white text-primary hover:bg-white/95"
                    : "bg-primary text-primary-foreground hover:bg-primary-hover"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [openIdx, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="FAQ" title="Frequently asked questions." />
        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="rounded-2xl border border-border bg-surface">
              <button
                onClick={() => setOpen(openIdx === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-display font-semibold text-heading">{f.q}</span>
                <CaretDown
                  size={18}
                  className={`transition-transform ${openIdx === i ? "rotate-180" : ""}`}
                />
              </button>
              {openIdx === i && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="px-6 pb-5 text-sm text-body"
                >
                  {f.a}
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl gradient-primary p-10 shadow-elegant sm:p-16">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="relative max-w-2xl">
            <h2 className="font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
              Your next opportunity is one email away.
            </h2>
            <p className="mt-4 text-lg text-white/90">
              Join thousands of job seekers writing emails that get replies. Start free — no card
              required.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/dashboard/generate"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-primary hover:bg-white/95"
              >
                Start crafting free <ArrowRight size={16} />
              </Link>
              <Link
                to="/pricing"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                See pricing
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-primary">
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-4xl font-extrabold leading-tight text-heading sm:text-5xl">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-lg text-body">{subtitle}</p>}
    </div>
  );
}
