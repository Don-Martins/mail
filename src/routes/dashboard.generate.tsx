import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, DownloadSimple, Sparkle, CheckCircle, ArrowClockwise } from "@phosphor-icons/react";
import { tones, generateEmail, templates } from "@/lib/mock-data";

export const Route = createFileRoute("/dashboard/generate")({
  component: GeneratePage,
});

type FormState = {
  position: string;
  company: string;
  hiringManager: string;
  name: string;
  experience: string;
  skills: string;
  education: string;
  purpose: string;
  tone: string;
  notes: string;
};

function GeneratePage() {
  const [form, setForm] = useState<FormState>({
    position: "Product Designer",
    company: "Notion",
    hiringManager: "Ms. Chen",
    name: "Amaka Okafor",
    experience: "4 years designing scalable design systems",
    skills: "Figma, systems thinking, cross-functional collaboration",
    education: "B.Sc. in Human-Computer Interaction",
    purpose: templates[0].id,
    tone: "Professional",
    notes: "",
  });
  const [copied, setCopied] = useState(false);
  const email = generateEmail(form);

  const update = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setForm((f) => ({ ...f, [k]: v }));
  const copy = async () => {
    await navigator.clipboard.writeText(`${email.subject}\n\n${email.body}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-heading">Generate an email</h1>
        <p className="mt-1 text-sm text-body">
          Fill in your details — we'll draft a polished, professional email in real time.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        {/* Form */}
        <div className="rounded-3xl border border-border bg-surface p-6">
          <h2 className="font-display font-bold text-heading">Your details</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field
              label="Job Position"
              value={form.position}
              onChange={(v) => update("position", v)}
              placeholder="Product Designer"
            />
            <Field
              label="Company Name"
              value={form.company}
              onChange={(v) => update("company", v)}
              placeholder="Notion"
            />
            <Field
              label="Hiring Manager (Optional)"
              value={form.hiringManager}
              onChange={(v) => update("hiringManager", v)}
              placeholder="Ms. Chen"
            />
            <Field
              label="Applicant Name"
              value={form.name}
              onChange={(v) => update("name", v)}
              placeholder="Your name"
            />
            <Field
              label="Experience"
              value={form.experience}
              onChange={(v) => update("experience", v)}
              placeholder="4 years in…"
            />
            <Field
              label="Education"
              value={form.education}
              onChange={(v) => update("education", v)}
              placeholder="B.Sc. …"
            />
            <div className="sm:col-span-2">
              <Field
                label="Key Skills"
                value={form.skills}
                onChange={(v) => update("skills", v)}
                placeholder="Comma-separated skills"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-heading">Email Purpose</label>
              <select
                value={form.purpose}
                onChange={(e) => update("purpose", e.target.value)}
                className="mt-1 w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-primary"
              >
                {templates.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-heading">Tone</label>
              <select
                value={form.tone}
                onChange={(e) => update("tone", e.target.value)}
                className="mt-1 w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-primary"
              >
                {tones.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="text-xs font-semibold text-heading">Additional Notes</label>
              <textarea
                value={form.notes}
                onChange={(e) => update("notes", e.target.value)}
                rows={3}
                placeholder="Anything specific you'd like to mention…"
                className="mt-1 w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-primary"
              />
            </div>
          </div>

          <button
            onClick={() => setForm({ ...form })}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-elegant hover:bg-primary-hover"
          >
            <Sparkle weight="fill" size={16} /> Regenerate
          </button>
        </div>

        {/* Preview */}
        <motion.div
          layout
          className="sticky top-24 h-fit rounded-3xl border border-border bg-surface p-6 shadow-card"
        >
          <div className="flex items-center justify-between border-b border-border pb-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-primary">
                Live preview
              </p>
              <h3 className="font-display font-bold text-heading">Your email</h3>
            </div>
            <span className="rounded-full bg-primary-soft px-3 py-1 text-[10px] font-bold text-primary">
              {form.tone}
            </span>
          </div>

          <div className="mt-5">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-subtle">
              Subject
            </p>
            <p className="mt-1 font-display font-bold text-heading">{email.subject}</p>
          </div>

          <pre className="mt-4 max-h-[520px] overflow-y-auto whitespace-pre-wrap rounded-2xl bg-background p-5 font-sans text-sm leading-relaxed text-body">
            {email.body}
          </pre>

          <div className="mt-5 flex flex-wrap gap-2">
            <button
              onClick={copy}
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary-hover"
            >
              {copied ? (
                <>
                  <CheckCircle weight="fill" size={14} /> Copied
                </>
              ) : (
                <>
                  <Copy size={14} /> Copy
                </>
              )}
            </button>
            <button className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-semibold text-heading hover:bg-accent">
              <DownloadSimple size={14} /> PDF
            </button>
            <button className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-semibold text-heading hover:bg-accent">
              <DownloadSimple size={14} /> DOCX
            </button>
            <button className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-semibold text-heading hover:bg-accent">
              <DownloadSimple size={14} /> TXT
            </button>
            <button className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-semibold text-heading hover:bg-accent">
              <ArrowClockwise size={14} /> Refine
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="text-xs font-semibold text-heading">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1 w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-primary"
      />
    </div>
  );
}
