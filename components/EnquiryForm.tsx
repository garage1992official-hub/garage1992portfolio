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

type MailLinks = {
  mailtoUrl: string;
  gmailUrl: string;
  outlookUrl: string;
};

const RECIPIENT = "garage1992official@gmail.com";

const vehicleCategories = [
  "Pre-Owned Cars",
  "Premium Automobiles",
  "Luxury Vehicles",
  "SUVs and Family Cars",
  "General Enquiry",
];

function buildMailLinks(values: EnquiryValues): MailLinks {
  const subjectText = `Garage 1992 Enquiry: ${values.vehicleInterest} — ${values.fullName}`;
  const bodyText = [
    `Name: ${values.fullName}`,
    `Phone: ${values.phone}`,
    `Email: ${values.email}`,
    `Vehicle Interest: ${values.vehicleInterest}`,
    "",
    values.message?.trim() ? `Message:\n${values.message.trim()}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const subject = encodeURIComponent(subjectText);
  const body = encodeURIComponent(bodyText);

  return {
    mailtoUrl: `mailto:${RECIPIENT}?subject=${subject}&body=${body}`,
    gmailUrl: `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(RECIPIENT)}&su=${subject}&body=${body}`,
    outlookUrl: `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(RECIPIENT)}&subject=${subject}&body=${body}`,
  };
}

/**
 * Direct email-redirect enquiry form targeting garage1992official@gmail.com
 * via default mail client (Outlook / Mail) with Gmail & Outlook web options.
 */
export function EnquiryForm({
  variant = "contact",
  subject,
}: {
  variant?: "contact" | "stock";
  subject?: string;
}) {
  const [mailLinks, setMailLinks] = useState<MailLinks | null>(null);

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

  const onSubmit = (values: EnquiryValues) => {
    const links = buildMailLinks(values);
    setMailLinks(links);
    window.location.href = links.mailtoUrl;
  };

  if (mailLinks) {
    return (
      <div className="form-panel form-panel-decorated" role="status" aria-live="polite">
        <p className="label" style={{ color: "#c5a064" }}>
          Ready to Send
        </p>
        <h3 className="h2">Opening your email app to send to Garage 1992.</h3>
        <p className="body">
          Your enquiry is pre-addressed to{" "}
          <strong style={{ color: "var(--brand-bc5)", fontWeight: 500 }}>
            {RECIPIENT}
          </strong>
          . If your mail app did not open automatically, choose an option below:
        </p>
        <div className="hero-actions">
          <a className="btn" href={mailLinks.mailtoUrl}>
            <span className="btn-label">Open Mail / Outlook</span>
          </a>
          <a
            className="btn-ghost"
            href={mailLinks.gmailUrl}
            target="_blank"
            rel="noreferrer"
          >
            Send via Gmail Web
          </a>
          <a
            className="btn-ghost"
            href={mailLinks.outlookUrl}
            target="_blank"
            rel="noreferrer"
          >
            Send via Outlook Web
          </a>
        </div>
        <div>
          <button
            type="button"
            className="fine"
            style={{ textDecoration: "underline", cursor: "pointer" }}
            onClick={() => {
              form.reset();
              setMailLinks(null);
            }}
          >
            Start another enquiry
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
            Garage 1992 · Est. 1992 · Sends via your email app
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

      <div className="form-panel-foot">
        <button className="btn" type="submit" aria-label="Send Email">
          <span className="btn-label">
            {"Send Email".split("").map((char, i) => (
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
