import { Outlet, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  House,
  Sparkle,
  FileText,
  EnvelopeOpen,
  Heart,
  ChartLineUp,
  CreditCard,
  Gear,
  Question,
  List,
  X,
  EnvelopeSimple,
  Bell,
  MagnifyingGlass,
} from "@phosphor-icons/react";
import { motion, AnimatePresence } from "framer-motion";

type NavItem = { to: string; label: string; icon: typeof House; exact?: boolean };
const nav: NavItem[] = [
  { to: "/dashboard", label: "Dashboard", icon: House, exact: true },
  { to: "/dashboard/generate", label: "Generate Email", icon: Sparkle },
  { to: "/dashboard/templates", label: "Templates", icon: FileText },
  { to: "/dashboard/my-emails", label: "My Emails", icon: EnvelopeOpen },
  { to: "/dashboard/favorites", label: "Favorites", icon: Heart },
  { to: "/dashboard/analytics", label: "Analytics", icon: ChartLineUp },
  { to: "/dashboard/subscription", label: "Subscription", icon: CreditCard },
  { to: "/dashboard/settings", label: "Settings", icon: Gear },
  { to: "/dashboard/help", label: "Help Center", icon: Question },
];

export function DashboardLayout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar - desktop */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-sidebar-border bg-sidebar lg:block">
        <SidebarContent onClick={() => {}} />
      </aside>

      {/* Sidebar - mobile */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/40 lg:hidden"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", damping: 22 }}
              className="fixed inset-y-0 left-0 z-50 w-64 border-r border-sidebar-border bg-sidebar lg:hidden"
            >
              <SidebarContent onClick={() => setOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="lg:pl-64">
        {/* Topbar */}
        <header className="sticky top-0 z-30 border-b border-border bg-surface/80 backdrop-blur-xl">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
            <button
              onClick={() => setOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-full border border-border lg:hidden"
              aria-label="Open sidebar"
            >
              <List size={18} />
            </button>

            <div className="hidden max-w-md flex-1 md:block">
              <div className="flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2">
                <MagnifyingGlass size={16} className="text-subtle" />
                <input
                  placeholder="Search templates, emails…"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-subtle"
                />
              </div>
            </div>

            <div className="ml-auto flex items-center gap-2">
              <button className="grid h-10 w-10 place-items-center rounded-full border border-border">
                <Bell size={18} />
              </button>
              <div className="flex items-center gap-3 rounded-full border border-border bg-surface py-1 pl-1 pr-4">
                <span className="grid h-8 w-8 place-items-center rounded-full gradient-primary text-xs font-bold text-white">
                  AO
                </span>
                <div className="hidden text-left sm:block">
                  <p className="text-xs font-semibold text-heading leading-tight">Amaka O.</p>
                  <p className="text-[10px] text-subtle leading-tight">Pro plan</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function SidebarContent({ onClick }: { onClick: () => void }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-5">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg gradient-primary text-white">
            <EnvelopeSimple weight="fill" size={16} />
          </span>
          <span className="font-display text-base font-extrabold text-heading">MailCraft</span>
        </Link>
        <button
          onClick={onClick}
          className="grid h-8 w-8 place-items-center rounded-full lg:hidden"
        >
          <X size={16} />
        </button>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {nav.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={onClick}
              activeOptions={{ exact: item.exact ?? false }}
              className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-body transition-colors hover:bg-sidebar-accent hover:text-heading [&.active]:bg-primary [&.active]:text-primary-foreground [&.active]:shadow-elegant"
            >
              <Icon size={18} weight="duotone" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-sidebar-border p-3">
        <div className="rounded-2xl gradient-primary p-4 text-white">
          <p className="text-xs font-semibold opacity-90">Upgrade to Team</p>
          <p className="mt-1 text-[11px] opacity-80">Collaborate with your career coach.</p>
          <button className="mt-3 w-full rounded-full bg-white/95 py-1.5 text-xs font-semibold text-primary">
            See plans
          </button>
        </div>
      </div>
    </div>
  );
}
