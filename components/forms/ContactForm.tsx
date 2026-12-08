"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { CheckIcon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";
import { Field, inputClasses, textareaClasses } from "./Field";

export type ServiceOption = { id: string; title: string };

type ContactFormProps = {
  /** Maria's enquiry address — the message is addressed here. */
  email: string;
  services: ServiceOption[];
  /** Pre-ticked service from `/contact?service=<id>`. */
  initialService?: string;
};

type Values = { name: string; email: string; company: string; timeline: string; message: string };
type Errors = Partial<Record<"name" | "email" | "message", string>>;

const EMPTY: Values = { name: "", email: "", company: "", timeline: "", message: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(v: Values): Errors {
  const errors: Errors = {};
  if (!v.name.trim()) errors.name = "Please enter your name.";
  if (!v.email.trim()) errors.email = "Please enter your email.";
  else if (!EMAIL_RE.test(v.email.trim())) errors.email = "Please enter a valid email address.";
  if (v.message.trim().length < 10) errors.message = "Please tell me a little about the project.";
  return errors;
}

/**
 * Enquiry form (DESIGN.md §12.3 v2): three numbered steps — about you, the project, the
 * message — with underlined inputs. No email provider is connected yet, so sending opens
 * the visitor's own email app with the message filled in and addressed to Maria —
 * nothing is stored or sent by the site.
 */
export function ContactForm({ email, services, initialService }: ContactFormProps) {
  const [values, setValues] = useState<Values>(EMPTY);
  const [picked, setPicked] = useState<string[]>(
    services.some((s) => s.id === initialService) ? [initialService!] : [],
  );
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const set = (key: keyof Values) => (value: string) =>
    setValues((prev) => ({ ...prev, [key]: value }));

  // Validate a field once the visitor leaves it (not while typing).
  const blur = (key: keyof Errors) => () =>
    setErrors((prev) => ({ ...prev, [key]: validate(values)[key] }));

  const toggle = (id: string) =>
    setPicked((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]));

  const options = [...services, { id: "not-sure", title: "Not sure yet" }];

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = (["name", "email", "message"] as const).find((k) => found[k]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#contact-${first}`)?.focus();
      return;
    }
    const titles = options.filter((s) => picked.includes(s.id)).map((s) => s.title);
    const details = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      values.company.trim() && `Company: ${values.company.trim()}`,
      titles.length > 0 && `Interested in: ${titles.join(", ")}`,
      values.timeline.trim() && `Timeline: ${values.timeline.trim()}`,
    ].filter(Boolean);
    const subject = `New project enquiry from ${values.name.trim()}`;
    const body = [...details, "", values.message.trim()].join("\n");
    window.location.assign(
      `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    );
    setSent(true);
  };

  if (sent) {
    return (
      <div role="status" className="flex flex-col items-start gap-(--stack-md)">
        <span
          aria-hidden="true"
          className="inline-flex size-14 items-center justify-center rounded-pill bg-fg text-canvas"
        >
          <CheckIcon size={24} />
        </span>
        <p className="text-h2">Almost there. Check your email app.</p>
        <p className="max-w-[52ch] text-body text-fg-soft">
          Your message has been written out in a new email to Maria. Press send there to deliver it.
          If nothing opened, copy the address and email directly:
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <a href={`mailto:${email}`} className="link-draw text-lead">
            {email}
          </a>
          <CopyEmailButton email={email} />
        </div>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="min-h-11 link-draw text-small font-medium"
        >
          ← Back to the form
        </button>
      </div>
    );
  }

  const invalid = (key: keyof Errors) =>
    errors[key] ? { "aria-invalid": true, "aria-describedby": `contact-${key}-error` } : {};

  return (
    <form ref={formRef} noValidate onSubmit={submit} className="flex flex-col gap-(--stack-lg)">
      <Step number="01" title="About you">
        <Field id="contact-name" label="Name" required error={errors.name}>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => set("name")(e.target.value)}
            onBlur={blur("name")}
            className={inputClasses}
            {...invalid("name")}
          />
        </Field>
        <Field id="contact-email" label="Email" required error={errors.email}>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => set("email")(e.target.value)}
            onBlur={blur("email")}
            className={inputClasses}
            {...invalid("email")}
          />
        </Field>
        <Field id="contact-company" label="Company / brand" className="md:col-span-2">
          <input
            id="contact-company"
            name="company"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => set("company")(e.target.value)}
            className={inputClasses}
          />
        </Field>
      </Step>

      <Step number="02" title="The project">
        <fieldset className="md:col-span-2">
          <legend className="text-small font-medium text-fg">
            What do you need? <span className="font-normal text-fg-muted">(optional)</span>
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {options.map((s) => {
              const checked = picked.includes(s.id);
              return (
                <label
                  key={s.id}
                  className={cn(
                    "group/chip inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-pill border-[1.5px] border-border-strong pr-5 pl-3 text-small font-medium text-fg",
                    "transition-[background-color,color,border-color] duration-300 ease-out-quint hover:border-fg",
                    "has-checked:border-fg has-checked:bg-fg has-checked:text-canvas",
                    "has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-focus",
                  )}
                >
                  <input
                    type="checkbox"
                    name="services"
                    value={s.id}
                    checked={checked}
                    onChange={() => toggle(s.id)}
                    className="sr-only"
                  />
                  {/* Fixed-size indicator, so the pill never changes width when ticked. */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "inline-flex size-6 items-center justify-center rounded-pill border-[1.5px] transition-[background-color,border-color,color] duration-300 ease-out-quint",
                      checked
                        ? "border-canvas bg-canvas text-fg"
                        : "border-border-strong text-transparent group-hover/chip:border-fg",
                    )}
                  >
                    <CheckIcon size={14} />
                  </span>
                  {s.title}
                </label>
              );
            })}
          </div>
        </fieldset>
        <Field id="contact-timeline" label="Timeline" className="md:col-span-2">
          <input
            id="contact-timeline"
            name="timeline"
            placeholder="e.g. launching in spring"
            value={values.timeline}
            onChange={(e) => set("timeline")(e.target.value)}
            className={inputClasses}
          />
        </Field>
      </Step>

      <Step number="03" title="Tell me more">
        <Field
          id="contact-message"
          label="About the project"
          required
          error={errors.message}
          className="md:col-span-2"
        >
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            required
            placeholder="Your brand, what you need, and anything that helps me understand it."
            value={values.message}
            onChange={(e) => set("message")(e.target.value)}
            onBlur={blur("message")}
            className={cn(textareaClasses, "mt-2")}
            {...invalid("message")}
          />
        </Field>
      </Step>

      <div className="flex flex-col-reverse gap-4 border-t border-border pt-(--stack-md) md:flex-row md:items-center md:justify-between">
        <p className="max-w-[40ch] text-small text-fg-muted">
          Opens your email app with your message ready to send. Nothing is stored on this site.
        </p>
        <Button type="submit" variant="primary" size="lg" icon className="shrink-0">
          Send enquiry
        </Button>
      </div>
    </form>
  );
}

/** A numbered group of fields: "01 — About you" label, fields in two columns on md+. */
function Step({ number, title, children }: { number: string; title: string; children: ReactNode }) {
  return (
    <fieldset>
      <legend className="flex w-full items-center gap-3 text-label text-fg-muted uppercase">
        <span className="tabular text-fg">{number}</span>
        <span aria-hidden="true" className="h-px w-6 bg-border-strong" />
        {title}
      </legend>
      <div className="mt-(--stack-md) grid gap-x-(--gutter) gap-y-(--stack-md) md:grid-cols-2">
        {children}
      </div>
    </fieldset>
  );
}
