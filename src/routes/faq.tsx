import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { faqs } from "@/lib/mock-data";
import { CaretDown } from "@phosphor-icons/react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/faq")({
  component: FAQPage,
  head: () => ({
    meta: [
      { title: "FAQ — MailCraft Jobs" },
      { name: "description", content: "Answers to common questions about MailCraft Jobs." },
    ],
  }),
});

function FAQPage() {
  const [openIdx, setOpen] = useState<number | null>(0);
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-primary">
            FAQ
          </span>
          <h1 className="mt-4 font-display text-5xl font-extrabold leading-tight text-heading">
            Questions, answered.
          </h1>
        </div>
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
      </section>
      <Footer />
    </div>
  );
}
