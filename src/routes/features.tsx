import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { features } from "@/lib/mock-data";
import * as PhosphorIcons from "@phosphor-icons/react";
import { Sparkle } from "@phosphor-icons/react";
import { motion } from "framer-motion";

const Icons = PhosphorIcons as unknown as Record<
  string,
  React.ComponentType<{ size?: number; weight?: string }>
>;

export const Route = createFileRoute("/features")({
  component: FeaturesPage,
  head: () => ({
    meta: [
      { title: "Features — MailCraft Jobs" },
      {
        name: "description",
        content:
          "Explore every MailCraft Jobs feature: templates, tone control, subject lines, exports, and more.",
      },
    ],
  }),
});

function FeaturesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-primary">
            Features
          </span>
          <h1 className="mt-4 font-display text-5xl font-extrabold leading-tight text-heading">
            Every tool for a professional email.
          </h1>
          <p className="mt-4 text-lg text-body">
            Purpose-built features so you spend less time writing and more time interviewing.
          </p>
        </div>
        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = Icons[f.icon] ?? Sparkle;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-3xl border border-border bg-surface p-7 shadow-card"
              >
                <span className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-primary-soft text-primary">
                  <Icon size={22} weight="duotone" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-heading">{f.title}</h3>
                <p className="mt-2 text-sm text-body">{f.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>
      <Footer />
    </div>
  );
}
