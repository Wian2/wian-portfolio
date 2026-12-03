"use client";

import { useMemo, useState, type FormEvent } from "react";
import { createSupabaseBrowserClient } from "@/app/lib/supabase";

const inputClass =
  "rounded-xl border border-subtle-border bg-field-background px-4 py-3 text-heading outline-none placeholder:text-muted-copy focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent";
const labelClass = "grid gap-2 text-sm text-body-copy";

export function ContactForm() {
  const config = useMemo(() => createSupabaseBrowserClient(), []);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(config.error);
  const [notice, setNotice] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!config.client || isSubmitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const website = String(formData.get("website") ?? "").trim();

    setError(null);
    setNotice(null);

    if (website) {
      form.reset();
      setNotice("Thanks for reaching out. Your message has been received.");
      return;
    }

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    setIsSubmitting(true);

    try {
      const { error: insertError } = await config.client
        .from("contact_messages")
        .insert({ name, email, message });

      if (insertError) {
        setError(`Could not send your message: ${insertError.message}`);
        return;
      }

      form.reset();
      setNotice("Thanks for reaching out. Your message has been sent.");
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? `Could not send your message: ${submitError.message}`
          : "Could not send your message. Please email me directly instead.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-subtle-border bg-surface p-8 shadow-2xl shadow-slate-950/50"
    >
      <h2 className="mb-5 text-2xl font-semibold text-white">Send me a message</h2>
      <div className="grid gap-5">
        <label className={labelClass}>
          Name
          <input
            name="name"
            autoComplete="name"
            required
            maxLength={120}
            className={inputClass}
            placeholder="Your name"
          />
        </label>

        <label className={labelClass}>
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={320}
            className={inputClass}
            placeholder="you@example.com"
          />
        </label>

        <label className={labelClass}>
          Message
          <textarea
            name="message"
            rows={5}
            required
            maxLength={5000}
            className={inputClass}
            placeholder="Tell me a bit about the role or project."
          />
        </label>

        <div
          aria-hidden="true"
          className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
        >
          <label>
            Leave this field empty
            <input
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </label>
        </div>

        {error ? (
          <p role="alert" className="text-sm text-danger">
            {error}
          </p>
        ) : null}
        {notice ? (
          <p role="status" className="text-sm text-success">
            {notice}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={isSubmitting || !config.client}
          className="mt-2 rounded-full bg-accent-button px-5 py-3 text-sm font-semibold text-accent-button-text transition hover:bg-accent-button-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:bg-disabled-background disabled:text-disabled-copy"
        >
          {isSubmitting ? "Sending…" : "Send message"}
        </button>
      </div>
    </form>
  );
}
