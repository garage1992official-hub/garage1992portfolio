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

const vehicleCategories = [
  "Pre-Owned Cars",
  "Premium Automobiles",
  "Luxury Vehicles",
  "SUVs and Family Cars",
  "General Enquiry",
];

/**
 * Prepared enquiry form (Name, Phone number, Email, Vehicle interest, Message).
 * Client-side validation runs in browser; live submission endpoint will be
 * connected once confirmed business contact routing is supplied.
 */
export function EnquiryForm({
  variant = "contact",
  subject,
}: {
  variant?: "contact" | "stock";
  subject?: string;
}) {
  const [submitted, setSubmitted] = useState(false);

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

  const onSubmit = () => {
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="form-panel" role="status" aria-live="polite">
        <p className="label">Enquiry Validated (Preview Mode)</p>
        <h3 className="h2">Your enquiry fields passed validation.</h3>
        <p className="body">
          Direct form submission has not been connected to an external inbox yet—this
          portfolio form currently validates locally in your browser until confirmed
          business contact endpoints are supplied.
        </p>
        <div>
          <button
            type="button"
            className="btn"
            onClick={() => {
              form.reset();
              setSubmitted(false);
            }}
          >
            <span className="btn-label">Reset Form</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      className="form-panel"
      onSubmit={form.handleSubmit(onSubmit)}
      data-variant={variant}
      noValidate
    >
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
          <option value="">Choose a vehicle category or interest</option>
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

      <div>
        <button className="btn" type="submit" aria-label="Submit Enquiry">
          <span className="btn-label">
            {"Submit Enquiry".split("").map((char, i) => (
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
