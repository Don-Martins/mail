import { createFileRoute } from "@tanstack/react-router";
import { pricingPlans } from "@/lib/mock-data";
import { CheckCircle } from "@phosphor-icons/react";

export const Route = createFileRoute("/dashboard/subscription")({
  component: Subscription,
});

function Subscription() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-heading">Subscription</h1>
        <p className="mt-1 text-sm text-body">Manage your plan and billing preferences.</p>
      </div>

      <div className="rounded-3xl gradient-primary p-6 text-white shadow-elegant">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-white/80">
              Current plan
            </p>
            <p className="mt-1 font-display text-3xl font-extrabold">Pro · $12/month</p>
            <p className="mt-1 text-sm text-white/85">Renews on August 4, 2026</p>
          </div>
          <div className="flex gap-2">
            <button className="rounded-full bg-white/95 px-5 py-2.5 text-sm font-semibold text-primary">
              Manage billing
            </button>
            <button className="rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10">
              Cancel
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {pricingPlans.map((p) => (
          <div
            key={p.name}
            className="flex flex-col rounded-3xl border border-border bg-surface p-6"
          >
            <p className="font-display text-xl font-bold text-heading">{p.name}</p>
            <p className="mt-2 font-display text-3xl font-extrabold text-heading">
              ${p.price}
              <span className="text-sm font-medium text-subtle">/mo</span>
            </p>
            <p className="mt-1 text-sm text-body">{p.tagline}</p>
            <ul className="mt-4 flex-1 space-y-2">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-body">
                  <CheckCircle weight="fill" size={16} className="flex-shrink-0 text-primary" />
                  {f}
                </li>
              ))}
            </ul>
            <button className="mt-5 rounded-full border border-border py-2.5 text-sm font-semibold text-heading hover:bg-accent">
              {p.name === "Pro" ? "Current plan" : `Switch to ${p.name}`}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
