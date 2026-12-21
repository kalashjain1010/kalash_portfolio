import { useState } from "react";
import { EMAIL, socials } from "../constants";
import { copyEmail } from "../lib";
import { Magnetic, Reveal, SectionHead } from "./Motion";
import { useToast } from "./Toast";

/** Web3Forms access key — safe to use client-side (aliases your inbox). */
const WEB3FORMS_ACCESS_KEY = "9c976351-9290-4d33-b38e-d32e566f8ed5";
const EMPTY = { name: "", email: "", message: "", website: "" };

const fieldClass =
  "w-full rounded-2xl border border-line/15 bg-bg px-4 py-3 text-text-primary outline-none transition-colors placeholder:text-text-muted focus:border-accent disabled:opacity-60";

function validate(values) {
  const next = {};
  if (!values.name.trim()) next.name = "Please tell me your name.";
  if (!values.email.trim()) next.email = "Please add your email so I can reply.";
  else if (!/\S+@\S+\.\S+/.test(values.email)) next.email = "That email doesn't look right.";
  if (!values.message.trim()) next.message = "Please write a short message.";
  return next;
}

export default function Contact() {
  const toast = useToast();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      toast.error("Please fix the highlighted fields.");
      return;
    }
    if (form.website) {
      toast.success("Thanks! I'll get back to you soon.");
      setForm(EMPTY);
      return;
    }

    setLoading(true);
    try {
      const payload = {
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `Portfolio message from ${form.name.trim()}`,
        from_name: form.name.trim(),
        name: form.name.trim(),
        email: form.email.trim(),
        replyto: form.email.trim(),
        message: form.message.trim(),
      };

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      const ok = res.ok && (data.success === true || data.success === "true");
      if (!ok) throw new Error(data.message || `Request failed (${res.status})`);

      // Best-effort GitHub backup (does not block success)
      fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        }),
      }).catch(() => {});

      setForm(EMPTY);
      toast.success("Thanks! I'll get back to you soon.");
    } catch (err) {
      console.error(err);
      toast.error(`Couldn't send right now. Please email me at ${EMAIL} instead.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHead index="04" label="Contact" title="Let's build something" accent="together." />

      <div className="mt-14 grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="text-lg leading-relaxed text-text-secondary">
            I'm open to full-stack and product-engineering roles. If you're hiring, or just want to
            talk shop, email is the fastest way to reach me.
          </p>
          <button
            type="button"
            onClick={() => copyEmail(toast)}
            className="group mt-8 block text-left"
            aria-label={`Copy ${EMAIL} to the clipboard`}
          >
            <span className="label">Email · click to copy</span>
            <span className="mt-2 block break-all font-display text-2xl font-semibold tracking-tight underline decoration-accent decoration-2 underline-offset-8 transition-colors group-hover:text-accent sm:text-3xl">
              {EMAIL}
            </span>
          </button>
          <ul className="mt-10 flex flex-wrap gap-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="btn-ghost min-h-[40px] px-4 text-xs">
                  {s.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <form onSubmit={handleSubmit} noValidate className="card relative space-y-5 p-6 sm:p-8">
            <input
              type="text"
              name="website"
              value={form.website}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              className="pointer-events-none absolute h-0 w-0 opacity-0"
              aria-hidden="true"
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Your name" error={errors.name} id="name">
                <input id="name" name="name" type="text" autoComplete="name" value={form.name} onChange={handleChange} placeholder="Jane Doe" className={fieldClass} disabled={loading} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
              </Field>
              <Field label="Your email" error={errors.email} id="email">
                <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} placeholder="jane@company.com" className={fieldClass} disabled={loading} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
              </Field>
            </div>
            <Field label="Message" error={errors.message} id="message">
              <textarea id="message" name="message" rows={5} value={form.message} onChange={handleChange} placeholder="Tell me about the role or the project." className={`${fieldClass} resize-none`} disabled={loading} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} />
            </Field>
            <Magnetic>
              <button type="submit" disabled={loading} className="btn-primary disabled:cursor-not-allowed disabled:opacity-60">
                {loading ? "Sending…" : "Send message"} <span aria-hidden="true">→</span>
              </button>
            </Magnetic>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, error, id, children }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-accent">
          {error}
        </p>
      ) : null}
    </div>
  );
}
