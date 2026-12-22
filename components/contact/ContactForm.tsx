"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { Check, WhatsApp } from "@/components/ui/Icons";
import {
  CONTACT_EMAIL,
  buildWhatsAppUrl,
  WHATSAPP_MESSAGES,
} from "@/lib/constants/site";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactValues = z.infer<typeof contactSchema>;

const FIELDS = [
  {
    name: "name",
    label: "Full name",
    placeholder: "Your full name",
    type: "text",
  },
  {
    name: "email",
    label: "Email",
    placeholder: "you@example.com",
    type: "email",
  },
  {
    name: "subject",
    label: "Subject",
    placeholder: "What's this about?",
    type: "text",
  },
] as const;

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const onSubmit = async (values: ContactValues) => {
    setSubmitError(null);
    try {
      // Replace with your real endpoint — Resend, Formspree, a Route Handler, etc.
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Failed to send message");
      setSubmitted(true);
      reset();
      setTimeout(() => setSubmitted(false), 6000);
    } catch {
      setSubmitError(
        `Something went wrong. Try WhatsApp or email ${CONTACT_EMAIL}.`,
      );
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-8">
        <div className="w-14 h-14 rounded-full bg-accent text-white flex items-center justify-center mx-auto mb-4">
          <Check width={24} height={24} />
        </div>
        <h3 className="font-sans font-extrabold text-xl text-ink mb-2">
          Message sent.
        </h3>
        <p className="text-muted text-sm mb-6">
          Thanks for reaching out — Divinar will reply within a few hours.
        </p>
        <Button variant="secondary" onClick={() => setSubmitted(false)}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-5"
    >
      {FIELDS.map((f) => (
        <div key={f.name}>
          <label
            htmlFor={`contact-${f.name}`}
            className="block text-sm font-sans font-semibold text-ink mb-1.5"
          >
            {f.label}
          </label>
          <input
            id={`contact-${f.name}`}
            type={f.type}
            placeholder={f.placeholder}
            autoComplete={f.name === "email" ? "email" : "off"}
            aria-invalid={errors[f.name] ? "true" : "false"}
            aria-describedby={
              errors[f.name] ? `contact-${f.name}-error` : undefined
            }
            {...register(f.name)}
            className={`w-full px-4 py-3 rounded-xl border bg-card text-ink placeholder:text-muted/60 text-sm transition-colors focus:outline-none focus:ring-2 ${
              errors[f.name]
                ? "border-red-400 focus:ring-red-400"
                : "border-border focus:border-accent focus:ring-accent"
            }`}
          />
          {errors[f.name] && (
            <p
              id={`contact-${f.name}-error`}
              className="text-red-500 text-xs mt-1.5"
              role="alert"
            >
              {errors[f.name]?.message}
            </p>
          )}
        </div>
      ))}

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-sans font-semibold text-ink mb-1.5"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          placeholder="How can Divinar help?"
          aria-invalid={errors.message ? "true" : "false"}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
          {...register("message")}
          className={`w-full px-4 py-3 rounded-xl border bg-card text-ink placeholder:text-muted/60 text-sm transition-colors resize-none focus:outline-none focus:ring-2 ${
            errors.message
              ? "border-red-400 focus:ring-red-400"
              : "border-border focus:border-accent focus:ring-accent"
          }`}
        />
        {errors.message && (
          <p
            id="contact-message-error"
            className="text-red-500 text-xs mt-1.5"
            role="alert"
          >
            {errors.message.message}
          </p>
        )}
      </div>

      {submitError && (
        <p
          className="text-red-500 text-sm bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3"
          role="alert"
        >
          {submitError}
        </p>
      )}

      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        aria-disabled={isSubmitting}
        className={
          isSubmitting ? "opacity-70 cursor-wait pointer-events-none" : ""
        }
      >
        {isSubmitting ? "Sending…" : "Send message"}
      </Button>

      <p className="text-center text-xs text-muted">
        Prefer WhatsApp?{" "}
        <a
          href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent font-semibold hover:underline underline-offset-4 inline-flex items-center gap-1"
        >
          <WhatsApp width={12} height={12} />
          Message Divinar directly
        </a>
      </p>
    </form>
  );
}
