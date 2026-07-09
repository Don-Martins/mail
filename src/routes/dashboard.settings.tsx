import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/dashboard/settings")({
  component: Settings,
});

function Settings() {
  const [theme, setTheme] = useState("light");
  const [notif, setNotif] = useState({ email: true, product: false });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-heading">Settings</h1>
        <p className="mt-1 text-sm text-body">Personalize your MailCraft experience.</p>
      </div>

      <Section title="Profile">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name" defaultValue="Amaka Okafor" />
          <Field label="Email" defaultValue="amaka@example.com" />
          <Field label="Job title" defaultValue="Product Designer" />
          <Field label="Location" defaultValue="Lagos, Nigeria" />
        </div>
      </Section>

      <Section title="Theme">
        <div className="flex gap-3">
          {[
            { key: "light", label: "Light" },
            { key: "dark", label: "Dark" },
            { key: "system", label: "System" },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setTheme(t.key)}
              className={`rounded-full border px-5 py-2.5 text-sm font-semibold ${
                theme === t.key
                  ? "border-transparent bg-primary text-primary-foreground"
                  : "border-border bg-surface text-heading hover:bg-accent"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </Section>

      <Section title="Language">
        <select className="w-full max-w-xs rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-primary">
          <option>English (US)</option>
          <option>English (UK)</option>
          <option>Français</option>
          <option>Español</option>
        </select>
      </Section>

      <Section title="Notifications">
        <div className="space-y-3">
          <Toggle
            label="Product updates via email"
            checked={notif.email}
            onChange={(v) => setNotif({ ...notif, email: v })}
          />
          <Toggle
            label="New template announcements"
            checked={notif.product}
            onChange={(v) => setNotif({ ...notif, product: v })}
          />
        </div>
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-border bg-surface p-6">
      <h2 className="font-display text-lg font-bold text-heading">{title}</h2>
      <div className="mt-5">{children}</div>
    </div>
  );
}

function Field({ label, defaultValue }: { label: string; defaultValue?: string }) {
  return (
    <div>
      <label className="text-xs font-semibold text-heading">{label}</label>
      <input
        defaultValue={defaultValue}
        className="mt-1 w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-primary"
      />
    </div>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4">
      <span className="text-sm text-body">{label}</span>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 rounded-full transition-colors ${checked ? "bg-primary" : "bg-border"}`}
        aria-pressed={checked}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${checked ? "left-5" : "left-0.5"}`}
        />
      </button>
    </label>
  );
}
