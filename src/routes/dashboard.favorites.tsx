import { createFileRoute } from "@tanstack/react-router";
import { templates } from "@/lib/mock-data";
import * as PhosphorIcons from "@phosphor-icons/react";
import { Heart, Sparkle } from "@phosphor-icons/react";

const Icons = PhosphorIcons as unknown as Record<
  string,
  React.ComponentType<{ size?: number; weight?: string }>
>;

export const Route = createFileRoute("/dashboard/favorites")({
  component: Favorites,
});

function Favorites() {
  const favs = templates.slice(0, 4);
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-heading">Favorites</h1>
        <p className="mt-1 text-sm text-body">Templates and emails you've bookmarked.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {favs.map((t) => {
          const Icon = Icons[t.icon] ?? Sparkle;
          return (
            <div
              key={t.id}
              className="flex items-start gap-4 rounded-2xl border border-border bg-surface p-5"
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
              <Heart size={18} weight="fill" className="flex-shrink-0 text-error" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
