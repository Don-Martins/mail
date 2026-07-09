import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { pricingPlans } from "@/lib/mock-data";
import { CheckCircle } from "@phosphor-icons/react";

export const Route = createFileRoute("/pricing")({
  component: PricingPage,
  head: () => ({
    meta: [
      { title: "Pricing — MailCraft Jobs" },
      {
        name: "description",
        content: "Simple, transparent plans. Start free — upgrade when you're ready.",
      },
    ],
  }),
});

function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary-soft px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-primary">
            Pricing
          </span>
          <h1 className="mt-4 font-display text-5xl font-extrabold leading-tight text-heading">
            Simple, transparent pricing.
          </h1>
          <p className="mt-4 text-lg text-body">No contracts. No surprise fees.</p>
        </div>

        <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-3">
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
                <span className="absolute right-6 top-6 rounded-full bg-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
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
                      className={`flex-shrink-0 ${plan.popular ? "text-white" : "text-primary"}`}
                    />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={`mt-8 w-full rounded-full py-3 text-sm font-semibold ${plan.popular ? "bg-white text-primary hover:bg-white/95" : "bg-primary text-primary-foreground hover:bg-primary-hover"}`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
