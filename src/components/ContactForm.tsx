"use client";

import React, { useState } from "react";
import { Mail, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

interface ContactFormProps {
  showTimeline?: boolean;
  submitLabel?: string;
}

interface FormState {
  name: string;
  email: string;
  service: string;
  timeline: string;
  message: string;
  website: string; // honeypot
}

export function ContactForm({
  showTimeline = false,
  submitLabel = "Request Free Consultation",
}: ContactFormProps) {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    service: "billing",
    timeline: "immediate",
    message: "",
    website: "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState<string>("");
  const [referenceId, setReferenceId] = useState<string>("");
  const [cooldownUntil, setCooldownUntil] = useState<number>(0);

  function validateClient(): Record<string, string> {
    const errors: Record<string, string> = {};
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (name.length < 2 || name.length > 100) {
      errors.name = "Enter your full name (2–100 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      errors.email = "Enter a valid work email address.";
    }
    if (message.length < 10 || message.length > 2000) {
      errors.message = "Share at least 10 characters about your project goals.";
    }
    return errors;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting" || Date.now() < cooldownUntil) {
      return;
    }
    const errors = validateClient();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setStatus("error");
      setFeedback("Please fix the highlighted fields before submitting.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          service: form.service,
          timeline: showTimeline ? form.timeline : undefined,
          message: form.message,
          website: form.website,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setStatus("error");
        setFeedback(data.error || "Unable to submit your request.");
        return;
      }

      setStatus("success");
      setCooldownUntil(Date.now() + 5000);
      setReferenceId(data.referenceId || "");
      setFeedback(
        data.message ||
          "Thank you! Our engineering lead will reply within one business day."
      );
      setForm({
        name: "",
        email: "",
        service: "billing",
        timeline: "immediate",
        message: "",
        website: "",
      });
      setFieldErrors({});
    } catch {
      setStatus("error");
      setFeedback("Network error while sending your request. Please try again.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="p-gutter-xl rounded-md bg-surface-card border border-border-subtle flex flex-col gap-gutter-lg"
    >
      {/* Honeypot field for spam protection */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
        <label className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-ivory-subtle">Full name</span>
          <input
            type="text"
            name="name"
            required
            placeholder="Arjun Mehta"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            aria-invalid={Boolean(fieldErrors.name)}
            className="w-full px-gutter-md py-3 rounded bg-surface-elevated border border-border-subtle text-warm-ivory placeholder-ivory-muted focus:border-champagne-gold focus:ring-1 focus:ring-champagne-gold focus:outline-none transition-colors duration-200 font-body text-body-md"
          />
          {fieldErrors.name && (
            <span className="font-body text-body-sm text-error">{fieldErrors.name}</span>
          )}
        </label>

        <label className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-ivory-subtle">Work email</span>
          <div className="relative flex items-center">
            <Mail
              aria-hidden="true"
              className="w-4 h-4 absolute left-gutter-md text-ivory-muted pointer-events-none"
            />
            <input
              type="email"
              name="email"
              required
              placeholder="arjun@company.com"
              inputMode="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              aria-invalid={Boolean(fieldErrors.email)}
              className="w-full pl-11 pr-gutter-md py-3 rounded bg-surface-elevated border border-border-subtle text-warm-ivory placeholder-ivory-muted focus:border-champagne-gold focus:ring-1 focus:ring-champagne-gold focus:outline-none transition-colors duration-200 font-body text-body-md"
            />
          </div>
          {fieldErrors.email && (
            <span className="font-body text-body-sm text-error">{fieldErrors.email}</span>
          )}
        </label>
      </div>

      <div className={`grid grid-cols-1 ${showTimeline ? "sm:grid-cols-2" : ""} gap-gutter-lg`}>
        <label className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-ivory-subtle">
            {showTimeline ? "Service or product" : "Service interest"}
          </span>
          <select
            name="service"
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className="w-full px-gutter-md py-3 rounded bg-surface-elevated border border-border-subtle text-warm-ivory focus:border-champagne-gold focus:ring-1 focus:ring-champagne-gold focus:outline-none transition-colors duration-200 font-body text-body-md"
          >
            <option value="billing">Billing &amp; ERP Software</option>
            <option value="web">Web Platform Development</option>
            <option value="app">Mobile App Development</option>
            <option value="automation">Workflow Automation</option>
            <option value="cloud">Cloud &amp; API Systems</option>
            <option value="hardware">Hardware, IoT &amp; Microcontroller Projects</option>
            <option value="other">Other / Custom Solution</option>
          </select>
        </label>

        {showTimeline && (
          <label className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-ivory-subtle">Target timeline</span>
            <select
              name="timeline"
              value={form.timeline}
              onChange={(e) => setForm({ ...form, timeline: e.target.value })}
              className="w-full px-gutter-md py-3 rounded bg-surface-elevated border border-border-subtle text-warm-ivory focus:border-champagne-gold focus:ring-1 focus:ring-champagne-gold focus:outline-none transition-colors duration-200 font-body text-body-md"
            >
              <option value="immediate">Immediate (2–4 weeks)</option>
              <option value="quarter">This quarter (1–3 months)</option>
              <option value="planning">Exploring &amp; budgeting</option>
            </select>
          </label>
        )}
      </div>

      <label className="flex flex-col gap-gutter-sm">
        <span className="font-label text-label-md text-ivory-subtle">Project brief</span>
        <textarea
          name="message"
          rows={4}
          required
          placeholder="Describe your current workflows, team size, and key goals..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          aria-invalid={Boolean(fieldErrors.message)}
          className="w-full px-gutter-md py-3 rounded bg-surface-elevated border border-border-subtle text-warm-ivory placeholder-ivory-muted focus:border-champagne-gold focus:ring-1 focus:ring-champagne-gold focus:outline-none transition-colors duration-200 font-body text-body-md"
        />
        {fieldErrors.message && (
          <span className="font-body text-body-sm text-error">{fieldErrors.message}</span>
        )}
      </label>

      {status === "success" && (
        <div
          role="status"
          aria-live="polite"
          className="p-gutter-md rounded bg-surface-elevated border border-gold-border flex items-start gap-gutter-sm text-warm-ivory"
        >
          <CheckCircle2 className="w-5 h-5 text-champagne-gold shrink-0 mt-0.5" />
          <div className="flex flex-col gap-0.5">
            <p className="font-body text-body-sm text-warm-ivory">{feedback}</p>
            {referenceId && (
              <span className="font-label text-label-md text-champagne-gold">
                Reference: {referenceId}
              </span>
            )}
          </div>
        </div>
      )}

      {status === "error" && feedback && (
        <div
          role="alert"
          aria-live="polite"
          className="p-gutter-md rounded bg-surface-elevated border border-error/50 flex items-start gap-gutter-sm text-error"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <p className="font-body text-body-sm">{feedback}</p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-xs">
        <span className="font-body text-body-sm text-ivory-muted">
          {showTimeline
            ? "Direct engineering review · Zero sales spam."
            : "NDA available upon request."}
        </span>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-champagne-gold text-on-champagne-gold hover:bg-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne-gold focus-visible:outline-offset-2 active:bg-gold-muted transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 font-label cursor-pointer"
        >
          {status === "submitting" && <Loader2 className="w-4 h-4 animate-spin" />}
          <span className="text-label-lg font-medium">
            {status === "submitting" ? "Sending..." : submitLabel}
          </span>
        </button>
      </div>
    </form>
  );
}
