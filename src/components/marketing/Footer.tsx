import { Link } from "@tanstack/react-router";
import { EnvelopeSimple, TwitterLogo, LinkedinLogo, GithubLogo } from "@phosphor-icons/react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl gradient-primary text-white">
                <EnvelopeSimple weight="fill" size={20} />
              </span>
              <span className="font-display text-lg font-extrabold text-heading">
                MailCraft <span className="text-primary">Jobs</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-body">
              Professional job application emails in minutes. Land the interview with words that
              work.
            </p>
            <div className="mt-6 flex gap-2">
              {[TwitterLogo, LinkedinLogo, GithubLogo].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-9 w-9 place-items-center rounded-full border border-border text-body hover:bg-accent"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <FooterCol
            title="Product"
            links={[
              { to: "/features", label: "Features" },
              { to: "/templates", label: "Templates" },
              { to: "/pricing", label: "Pricing" },
              { to: "/how-it-works", label: "How it works" },
            ]}
          />
          <FooterCol
            title="Company"
            links={[
              { to: "/", label: "About" },
              { to: "/faq", label: "FAQ" },
              { to: "/", label: "Careers" },
              { to: "/", label: "Contact" },
            ]}
          />
          <FooterCol
            title="Legal"
            links={[
              { to: "/", label: "Privacy" },
              { to: "/", label: "Terms" },
              { to: "/", label: "Cookies" },
            ]}
          />
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-subtle">
            © {new Date().getFullYear()} MailCraft Jobs. Crafted for job seekers everywhere.
          </p>
          <p className="text-xs text-subtle">Made with care · Frontend demo</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { to: string; label: string }[] }) {
  return (
    <div>
      <h4 className="font-display text-sm font-bold text-heading">{title}</h4>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <Link to={l.to} className="text-sm text-body hover:text-primary">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
