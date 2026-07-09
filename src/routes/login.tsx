import { createFileRoute, Link } from "@tanstack/react-router";
import { EnvelopeSimple, ArrowRight } from "@phosphor-icons/react";

export const Route = createFileRoute("/login")({
  component: LoginPage,
  head: () => ({
    meta: [
      { title: "Log in — MailCraft Jobs" },
      { name: "description", content: "Log in to your MailCraft Jobs account." },
    ],
  }),
});

function LoginPage() {
  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-2">
      <div className="hidden gradient-primary p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <Link to="/" className="flex items-center gap-2 text-white">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/20 backdrop-blur">
            <EnvelopeSimple weight="fill" size={20} />
          </span>
          <span className="font-display text-lg font-extrabold">MailCraft Jobs</span>
        </Link>
        <div>
          <h2 className="font-display text-4xl font-extrabold leading-tight">
            Welcome back to your career co-pilot.
          </h2>
          <p className="mt-4 max-w-md text-white/85">
            Pick up where you left off — every email you've drafted is right where you need it.
          </p>
        </div>
        <p className="text-xs text-white/70">© {new Date().getFullYear()} MailCraft Jobs</p>
      </div>

      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm">
          <Link to="/" className="mb-8 flex items-center gap-2 lg:hidden">
            <span className="grid h-9 w-9 place-items-center rounded-xl gradient-primary text-white">
              <EnvelopeSimple weight="fill" size={20} />
            </span>
            <span className="font-display text-lg font-extrabold text-heading">MailCraft Jobs</span>
          </Link>
          <h1 className="font-display text-3xl font-extrabold text-heading">Log in</h1>
          <p className="mt-2 text-sm text-body">Enter your email and password to continue.</p>
          <form className="mt-8 space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="text-xs font-semibold text-heading">Email</label>
              <input
                type="email"
                placeholder="you@work.com"
                className="mt-1 w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-heading">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="mt-1 w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-primary"
              />
            </div>
            <Link
              to="/dashboard"
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-primary py-3 text-sm font-semibold text-primary-foreground shadow-elegant hover:bg-primary-hover"
            >
              Log in <ArrowRight size={16} />
            </Link>
          </form>
          <p className="mt-6 text-center text-xs text-subtle">
            New here?{" "}
            <Link to="/dashboard" className="font-semibold text-primary">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
