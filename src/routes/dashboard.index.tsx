import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  EnvelopeOpen,
  Heart,
  ChartLineUp,
  CreditCard,
  Sparkle,
  ArrowRight,
  PaperPlaneTilt,
  TrendUp,
} from "@phosphor-icons/react";
import { recentEmails, weeklyActivity } from "@/lib/mock-data";
import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip, CartesianGrid } from "recharts";

export const Route = createFileRoute("/dashboard/")({
  component: DashboardHome,
});

const stats = [
  {
    label: "Emails Generated",
    value: "127",
    change: "+12%",
    icon: EnvelopeOpen,
    color: "text-primary",
    bg: "bg-primary-soft",
  },
  {
    label: "Favorite Templates",
    value: "8",
    change: "+2",
    icon: Heart,
    color: "text-error",
    bg: "bg-error/10",
  },
  {
    label: "This Week",
    value: "42",
    change: "+8%",
    icon: ChartLineUp,
    color: "text-success",
    bg: "bg-success/10",
  },
  {
    label: "Current Plan",
    value: "Pro",
    change: "Active",
    icon: CreditCard,
    color: "text-warning",
    bg: "bg-warning/10",
  },
];

function DashboardHome() {
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <p className="text-sm text-subtle">Welcome back 👋</p>
          <h1 className="font-display text-3xl font-extrabold text-heading">
            Let's craft something great today.
          </h1>
        </div>
        <Link
          to="/dashboard/generate"
          className="inline-flex items-center gap-2 self-start rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-elegant hover:bg-primary-hover"
        >
          <Sparkle weight="fill" size={16} /> Generate email
        </Link>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-border bg-surface p-5"
            >
              <div className="flex items-center justify-between">
                <span className={`grid h-11 w-11 place-items-center rounded-xl ${s.bg} ${s.color}`}>
                  <Icon size={20} weight="duotone" />
                </span>
                <span className="rounded-full bg-success/10 px-2 py-0.5 text-[10px] font-bold text-success">
                  {s.change}
                </span>
              </div>
              <p className="mt-4 font-display text-3xl font-extrabold text-heading">{s.value}</p>
              <p className="text-xs text-subtle">{s.label}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-3xl border border-border bg-surface p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-bold text-heading">Weekly activity</h3>
              <p className="text-xs text-subtle">Emails generated over the last 7 days</p>
            </div>
            <span className="flex items-center gap-1 text-xs font-semibold text-success">
              <TrendUp size={14} /> +18%
            </span>
          </div>
          <div className="mt-6 h-64">
            <ResponsiveContainer>
              <BarChart data={weeklyActivity}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--color-border)"
                  vertical={false}
                />
                <XAxis
                  dataKey="day"
                  tick={{ fill: "var(--color-subtle)", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: "var(--color-primary-soft)" }}
                  contentStyle={{
                    background: "var(--color-surface)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 12,
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="emails" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-surface p-6">
          <h3 className="font-display text-lg font-bold text-heading">Quick actions</h3>
          <div className="mt-4 space-y-2">
            {[
              { to: "/dashboard/generate", label: "New email", icon: Sparkle },
              { to: "/dashboard/templates", label: "Browse templates", icon: PaperPlaneTilt },
              { to: "/dashboard/analytics", label: "See analytics", icon: ChartLineUp },
              { to: "/dashboard/subscription", label: "Manage plan", icon: CreditCard },
            ].map((a) => {
              const Icon = a.icon;
              return (
                <Link
                  key={a.label}
                  to={a.to}
                  className="group flex items-center justify-between rounded-xl border border-border p-3 hover:border-primary/30 hover:bg-accent"
                >
                  <span className="flex items-center gap-3 text-sm font-medium text-heading">
                    <Icon size={18} weight="duotone" className="text-primary" />
                    {a.label}
                  </span>
                  <ArrowRight size={14} className="text-subtle group-hover:translate-x-1" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-border bg-surface">
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <h3 className="font-display text-lg font-bold text-heading">Recent emails</h3>
          <Link to="/dashboard/my-emails" className="text-xs font-semibold text-primary">
            View all →
          </Link>
        </div>
        <ul className="divide-y divide-border">
          {recentEmails.slice(0, 5).map((e) => (
            <li
              key={e.id}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 py-4 sm:flex sm:justify-between"
            >
              <div className="min-w-0">
                <p className="truncate font-semibold text-heading">{e.subject}</p>
                <p className="mt-0.5 text-xs text-subtle">
                  {e.company} · {e.template} · {e.tone}
                </p>
              </div>
              <span className="shrink-0 text-xs text-subtle">{e.date}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
