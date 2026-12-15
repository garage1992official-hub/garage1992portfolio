"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Enter your name."),
  phone: z
    .string()
    .trim()
    .min(6, "Enter a valid phone number.")
    .max(24, "Phone number is too long."),
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address.")
    .email("Enter a valid email address."),
  vehicleInterest: z.string().trim().min(2, "Select or enter your vehicle interest."),
  message: z.string().trim().optional(),
});

type EnquiryValues = z.infer<typeof enquirySchema>;

type SubmitResult =
  | { mode: "smtp"; recipient: string }
  | { mode: "mailto-fallback"; recipient: string; mailtoUrl: string };

const vehicleCategories = [
  "Pre-Owned Cars",
  "Premium Automobiles",
  "Luxury Vehicles",
  "SUVs and Family Cars",
  "General Enquiry",
];

/**
 * Enquiry form connected to POST /api/enquiry (Gmail SMTP when GMAIL_APP_PASSWORD
 * is configured, or pre-filled mailto:garage1992official@gmail.com fallback).
 */
export function EnquiryForm({
  variant = "contact",
  subject,
}: {
  variant?: "contact" | "stock";
  subject?: string;
}) {
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<EnquiryValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      vehicleInterest: subject ?? "",
      message: "",
    },
    mode: "onSubmit",
  });

  const errors = form.formState.errors;
  const isSubmitting = form.formState.isSubmitting;

  const onSubmit = async (values: EnquiryValues) => {
    setServerError(null);
    try {
      const response = await fetch("/api/enquiry/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        setServerError(data.error ?? "Unable to send enquiry. Please try again.");
        return;
      }

      if (data.mode === "smtp") {
        setResult({ mode: "smtp", recipient: data.recipient });
      } else {
        setResult({
          mode: "mailto-fallback",
          recipient: data.recipient,
          mailtoUrl: data.mailtoUrl,
        });
      }
    } catch {
      setServerError("Network error while sending enquiry. Please call 9884600304.");
    }
  };

  if (result) {
    return (
      <div className="form-panel" role="status" aria-live="polite">
        <p className="label">
          {result.mode === "smtp" ? "Enquiry Sent" : "Enquiry Prepared"}
        </p>
        <h3 className="h2">
          {result.mode === "smtp"
            ? "Thank you — your enquiry has been sent."
            : "Open your email client to complete sending."}
        </h3>
        <p className="body">
          {result.mode === "smtp"
            ? `Your message has been delivered to ${result.recipient}. Khader Maideen M will review your enquiry and respond directly.`
            : `Direct Gmail SMTP credentials (GMAIL_APP_PASSWORD) are not configured on this server yet. Click below to send your pre-filled enquiry directly to ${result.recipient}, or call 9884600304.`}
        </p>
        <div className="hero-actions">
          {result.mode === "mailto-fallback" && (
            <a className="btn" href={result.mailtoUrl}>
              <span className="btn-label">Send via Email App</span>
            </a>
          )}
          <button
            type="button"
            className="btn-ghost"
            onClick={() => {
              form.reset();
              setResult(null);
            }}
          >
            Send Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      className="form-panel form-panel-decorated"
      onSubmit={form.handleSubmit(onSubmit)}
      data-variant={variant}
      noValidate
    >
      <div className="form-panel-head">
        <div>
          <p className="label" style={{ color: "#c5a064" }}>
            Direct Vehicle Enquiry
          </p>
          <p className="fine" style={{ marginTop: "0.4rem" }}>
            Garage 1992 · Est. 1992 · Personal Review
          </p>
        </div>
      </div>

      <div className="form-row-2">
        <div className="field" data-invalid={errors.fullName ? "true" : undefined}>
          <label className="label" htmlFor="fullName">
            Name
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            {...form.register("fullName")}
            aria-invalid={Boolean(errors.fullName)}
          />
          {errors.fullName && <p className="error">{errors.fullName.message}</p>}
        </div>

        <div className="field" data-invalid={errors.phone ? "true" : undefined}>
          <label className="label" htmlFor="phone">
            Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="Your contact phone number"
            {...form.register("phone")}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && <p className="error">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="form-row-2">
        <div className="field" data-invalid={errors.email ? "true" : undefined}>
          <label className="label" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            {...form.register("email")}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <p className="error">{errors.email.message}</p>}
        </div>

        <div className="field" data-invalid={errors.vehicleInterest ? "true" : undefined}>
          <label className="label" htmlFor="vehicleInterest">
            Vehicle Interest
          </label>
          <select
            id="vehicleInterest"
            {...form.register("vehicleInterest")}
            aria-invalid={Boolean(errors.vehicleInterest)}
          >
            <option value="">Choose a vehicle category</option>
            {vehicleCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.vehicleInterest && (
            <p className="error">{errors.vehicleInterest.message}</p>
          )}
        </div>
      </div>

      <div className="field">
        <label className="label" htmlFor="message">
          Message <span className="optional">optional</span>
        </label>
        <textarea
          id="message"
          rows={4}
          placeholder="Share preferred vehicle type, model interest, or questions..."
          {...form.register("message")}
        />
      </div>

      {serverError && <p className="error">{serverError}</p>}

      <div className="form-panel-foot">
        <button
          className="btn"
          type="submit"
          disabled={isSubmitting}
          aria-label="Submit Enquiry"
        >
          <span className="btn-label">
            {(isSubmitting ? "Sending..." : "Submit Enquiry")
              .split("")
              .map((char, i) => (
                <span className="ch" style={{ transitionDelay: `${i * 0.02}s` }} key={i}>
                  {char === " " ? "\u00a0" : char}
                </span>
              ))}
          </span>
        </button>
      </div>
    </form>
  );
}
