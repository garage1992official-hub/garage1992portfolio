import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";

const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Enter your name."),
  phone: z.string().trim().min(6, "Enter a valid phone number.").max(24),
  email: z.string().trim().email("Enter a valid email address."),
  vehicleInterest: z.string().trim().min(2, "Select or enter your vehicle interest."),
  message: z.string().trim().max(2000).optional(),
});

const RECIPIENT = process.env.GMAIL_USER || "garage1992official@gmail.com";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = enquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: parsed.error.issues[0]?.message ?? "Invalid enquiry details.",
        },
        { status: 400 },
      );
    }

    const { fullName, phone, email, vehicleInterest, message } = parsed.data;
    const appPassword = process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASS;

    if (appPassword) {
      const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: {
          user: RECIPIENT,
          pass: appPassword,
        },
      });

      const textBody = [
        "New Vehicle Enquiry — Garage 1992",
        "----------------------------------------",
        `Name:             ${fullName}`,
        `Phone:            ${phone}`,
        `Email:            ${email}`,
        `Vehicle Interest: ${vehicleInterest}`,
        "",
        "Message:",
        message?.trim() ? message.trim() : "(No additional message provided)",
      ].join("\n");

      await transporter.sendMail({
        from: `"Garage 1992 Website" <${RECIPIENT}>`,
        to: RECIPIENT,
        replyTo: email,
        subject: `Garage 1992 Enquiry: ${vehicleInterest} — ${fullName}`,
        text: textBody,
      });

      return NextResponse.json({
        ok: true,
        mode: "smtp",
        recipient: RECIPIENT,
      });
    }

    const subject = encodeURIComponent(
      `Garage 1992 Enquiry: ${vehicleInterest} — ${fullName}`,
    );
    const mailBody = encodeURIComponent(
      [
        `Name: ${fullName}`,
        `Phone: ${phone}`,
        `Email: ${email}`,
        `Vehicle Interest: ${vehicleInterest}`,
        "",
        message?.trim() ? `Message:\n${message.trim()}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    );

    return NextResponse.json({
      ok: true,
      mode: "mailto-fallback",
      recipient: RECIPIENT,
      mailtoUrl: `mailto:${RECIPIENT}?subject=${subject}&body=${mailBody}`,
    });
  } catch (error) {
    console.error("[/api/enquiry] Error handling enquiry:", error);
    return NextResponse.json(
      { ok: false, error: "Unable to process enquiry right now. Please call 9884600304." },
      { status: 500 },
    );
  }
}
