import { createFileRoute } from "@tanstack/react-router";
import { weeklyActivity, monthlyActivity, templateUsage } from "@/lib/mock-data";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

export const Route = createFileRoute("/dashboard/analytics")({
  component: Analytics,
});

const COLORS = [
  "var(--color-primary)",
  "var(--color-primary-light)",
  "var(--color-warning)",
  "var(--color-success)",
  "var(--color-error)",
];

function Analytics() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-heading">Analytics</h1>
        <p className="mt-1 text-sm text-body">
          Track your email activity and template performance.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Total Emails", value: "312" },
          { label: "This Month", value: "71" },
          { label: "Avg. Response", value: "34%" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-surface p-5">
            <p className="text-xs text-subtle">{s.label}</p>
            <p className="mt-2 font-display text-3xl font-extrabold text-heading">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Weekly activity">
          <BarChart data={weeklyActivity}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
            <XAxis
              dataKey="day"
              tick={{ fill: "var(--color-subtle)", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "var(--color-subtle)", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: 12,
                fontSize: 12,
              }}
              cursor={{ fill: "var(--color-primary-soft)" }}
            />
            <Bar dataKey="emails" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ChartCard>

        <ChartCard title="Monthly trend">
          <LineChart data={monthlyActivity}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fill: "var(--color-subtle)", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "var(--color-subtle)", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: 12,
                fontSize: 12,
              }}
            />
            <Line
              type="monotone"
              dataKey="emails"
              stroke="var(--color-primary)"
              strokeWidth={3}
              dot={{ fill: "var(--color-primary)", r: 4 }}
            />
          </LineChart>
        </ChartCard>

        <ChartCard title="Most used templates" className="lg:col-span-2">
          <PieChart>
            <Pie
              data={templateUsage}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={4}
            >
              {templateUsage.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: 12,
                fontSize: 12,
              }}
            />
            <Legend wrapperStyle={{ fontSize: 12, color: "var(--color-body)" }} />
          </PieChart>
        </ChartCard>
      </div>
    </div>
  );
}

function ChartCard({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactElement;
  className?: string;
}) {
  return (
    <div className={`rounded-3xl border border-border bg-surface p-6 ${className}`}>
      <h3 className="font-display text-lg font-bold text-heading">{title}</h3>
      <div className="mt-6 h-72">
        <ResponsiveContainer>{children}</ResponsiveContainer>
      </div>
    </div>
  );
}
