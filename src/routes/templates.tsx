import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { templates, templateCategories } from "@/lib/mock-data";
import * as PhosphorIcons from "@phosphor-icons/react";
import { Sparkle } from "@phosphor-icons/react";
import { motion } from "framer-motion";

const Icons = PhosphorIcons as unknown as Record<
  string,
  React.ComponentType<{ size?: number; weight?: string }>
>;

export const Route = createFileRoute("/templates")({
  component: TemplatesPage,
  head: () => ({
    meta: [
      { title: "Templates — MailCraft Jobs" },
      {
        name: "description",
        content: "12+ professional email templates across every job-seeking scenario.",
      },
    ],
  }),
});

function TemplatesPage() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? templates : templates.filter((t) => t.category === active);
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-primary">
            Templates
          </span>
          <h1 className="mt-4 font-display text-5xl font-extrabold leading-tight text-heading">
            Templates for every stage.
          </h1>
          <p className="mt-4 text-lg text-body">
            Applying, following up, negotiating — we've got you.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {templateCategories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                active === c
                  ? "border-transparent bg-primary text-primary-foreground"
                  : "border-border bg-surface text-body hover:bg-accent"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((t, i) => {
            const Icon = Icons[t.icon] ?? Sparkle;
            return (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="group flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-soft"
              >
                <span className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl bg-primary-soft text-primary group-hover:gradient-primary group-hover:text-white">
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
      </section>
      <Footer />
    </div>
  );
}
