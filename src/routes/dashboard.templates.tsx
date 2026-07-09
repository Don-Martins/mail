import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { templates, templateCategories } from "@/lib/mock-data";
import * as PhosphorIcons from "@phosphor-icons/react";
import { Sparkle, Heart } from "@phosphor-icons/react";

const Icons = PhosphorIcons as unknown as Record<
  string,
  React.ComponentType<{ size?: number; weight?: string }>
>;

export const Route = createFileRoute("/dashboard/templates")({
  component: DashboardTemplates,
});

function DashboardTemplates() {
  const [active, setActive] = useState("All");
  const [favs, setFavs] = useState<Set<string>>(new Set(["job-app", "follow-up"]));
  const filtered = active === "All" ? templates : templates.filter((t) => t.category === active);
  const toggle = (id: string) =>
    setFavs((s) => {
      const n = new Set(s);
      if (n.has(id)) {
        n.delete(id);
      } else {
        n.add(id);
      }
      return n;
    });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-heading">Templates</h1>
        <p className="mt-1 text-sm text-body">Ready-to-use email templates for every scenario.</p>
      </div>
      <div className="flex flex-wrap gap-2">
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
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((t) => {
          const Icon = Icons[t.icon] ?? Sparkle;
          const isFav = favs.has(t.id);
          return (
            <div
              key={t.id}
              className="group flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 hover:border-primary/30 hover:shadow-soft"
            >
              <span className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                <Icon size={20} weight="duotone" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-primary">
                  {t.category}
                </p>
                <h4 className="mt-1 font-display font-bold text-heading">{t.title}</h4>
                <p className="mt-1 text-sm text-body">{t.description}</p>
              </div>
              <button
                onClick={() => toggle(t.id)}
                className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full hover:bg-accent"
                aria-label="Favorite"
              >
                <Heart
                  size={18}
                  weight={isFav ? "fill" : "regular"}
                  className={isFav ? "text-error" : "text-subtle"}
                />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
