import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { faqs } from "@/lib/mock-data";
import { CaretDown, ChatCircleText, BookOpen, LifebuoyIcon } from "@phosphor-icons/react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/dashboard/help")({
  component: Help,
});

function Help() {
  const [openIdx, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-heading">Help Center</h1>
        <p className="mt-1 text-sm text-body">Guides, FAQs, and ways to reach us.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { icon: BookOpen, title: "User Guide", desc: "Learn the basics in 5 minutes." },
          { icon: ChatCircleText, title: "Live Chat", desc: "Chat with a real human, weekdays." },
          {
            icon: LifebuoyIcon,
            title: "Support",
            desc: "Email us any time — we reply within 24h.",
          },
        ].map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.title} className="rounded-3xl border border-border bg-surface p-6">
              <span className="inline-grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary">
                <Icon size={20} weight="duotone" />
              </span>
              <h3 className="mt-4 font-display font-bold text-heading">{c.title}</h3>
              <p className="mt-1 text-sm text-body">{c.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="rounded-3xl border border-border bg-surface p-6">
        <h2 className="font-display text-lg font-bold text-heading">Frequently asked</h2>
        <div className="mt-5 space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="rounded-2xl border border-border">
              <button
                onClick={() => setOpen(openIdx === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="font-semibold text-heading">{f.q}</span>
                <CaretDown
                  size={18}
                  className={`transition-transform ${openIdx === i ? "rotate-180" : ""}`}
                />
              </button>
              {openIdx === i && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="px-5 pb-4 text-sm text-body"
                >
                  {f.a}
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
