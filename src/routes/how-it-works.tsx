import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import {
  Sparkle,
  PaperPlaneTilt,
  Lightning,
  DownloadSimple,
  ArrowRight,
} from "@phosphor-icons/react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/how-it-works")({
  component: HowItWorksPage,
  head: () => ({
    meta: [
      { title: "How it works — MailCraft Jobs" },
      {
        name: "description",
        content: "Four simple steps from blank page to recruiter-ready email.",
      },
    ],
  }),
});

const steps = [
  {
    title: "Choose an email type",
    desc: "Pick from 12+ purpose-built templates covering every scenario.",
    icon: Sparkle,
  },
  {
    title: "Enter your details",
    desc: "Role, company, experience, tone — the essentials, nothing more.",
    icon: PaperPlaneTilt,
  },
  {
    title: "Generate your email",
    desc: "See a fully drafted, recruiter-ready message in seconds.",
    icon: Lightning,
  },
  {
    title: "Copy or download",
    desc: "Ship as PDF, DOCX, TXT — or copy to clipboard.",
    icon: DownloadSimple,
  },
];

function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-primary">
            How it works
          </span>
          <h1 className="mt-4 font-display text-5xl font-extrabold leading-tight text-heading">
            Four steps. Fifty seconds. One great email.
          </h1>
        </div>

        <div className="mt-16 space-y-6">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col gap-6 rounded-3xl border border-border bg-surface p-8 sm:flex-row sm:items-center"
              >
                <span className="grid h-16 w-16 flex-shrink-0 place-items-center rounded-2xl gradient-primary text-white shadow-elegant">
                  <Icon size={28} weight="duotone" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold uppercase tracking-widest text-primary">
                    Step {i + 1}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-heading">{s.title}</h3>
                  <p className="mt-2 text-body">{s.desc}</p>
                </div>
                <ArrowRight size={22} className="hidden text-subtle sm:block" />
              </motion.div>
            );
          })}
        </div>
      </section>
      <Footer />
    </div>
  );
}
