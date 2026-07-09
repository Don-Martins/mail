import { createFileRoute } from "@tanstack/react-router";
import { recentEmails } from "@/lib/mock-data";
import { Copy, DownloadSimple, PencilSimple, Eye } from "@phosphor-icons/react";

export const Route = createFileRoute("/dashboard/my-emails")({
  component: MyEmails,
});

function MyEmails() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-heading">My Emails</h1>
        <p className="mt-1 text-sm text-body">Every email you've generated, ready to reuse.</p>
      </div>
      <div className="overflow-hidden rounded-3xl border border-border bg-surface">
        <ul className="divide-y divide-border">
          {recentEmails.map((e) => (
            <li
              key={e.id}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 p-5 sm:flex sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <p className="truncate font-display font-bold text-heading">{e.subject}</p>
                <p className="mt-1 flex flex-wrap gap-x-2 text-xs text-subtle">
                  <span className="font-semibold text-primary">{e.company}</span> · {e.template} ·{" "}
                  {e.tone} · {e.date}
                </p>
              </div>
              <div className="flex shrink-0 gap-1">
                {[Eye, PencilSimple, Copy, DownloadSimple].map((Icon, i) => (
                  <button
                    key={i}
                    className="grid h-9 w-9 place-items-center rounded-full border border-border hover:bg-accent"
                  >
                    <Icon size={16} />
                  </button>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
