import type { Metadata } from "next";
import { Mail, Phone, User } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Marquee } from "@/components/Marquee";
import { Media } from "@/components/Media";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { aboutContent, businessDetails, contactPageContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact | Get in Touch With Us | Garage 1992",
  description: contactPageContent.description,
  openGraph: {
    title: "Get in Touch With Us | Garage 1992",
    description: contactPageContent.description,
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <>
      <header className="page-head page-head-editorial contact-hero grid">
        <div style={{ gridColumn: "1 / -1" }}>
          <Reveal>
            <p className="label">{contactPageContent.eyebrow}</p>
            <h1 className="mt-sm">{contactPageContent.heading}</h1>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="lead mt-m" style={{ maxWidth: "56ch" }}>
              {contactPageContent.description}
            </p>
            <div className="mt-l">
              <ButtonLink href="#enquiry">Send an Enquiry</ButtonLink>
            </div>
          </Reveal>

          {/* Founder Overview at Top of Contact */}
          <div
            className="legacy-layout mt-xl"
            style={{
              paddingTop: "var(--gap-l)",
              borderTop: "1px solid color-mix(in srgb, var(--brand-bc5) 14%, transparent)",
            }}
          >
            <Reveal>
              <div>
                <p className="label">{aboutContent.founder.eyebrow}</p>
                <h2 className="h2 mt-sm">{aboutContent.founder.name}</h2>
                <p className="h3 mt-m" style={{ color: "#c5a064" }}>
                  {aboutContent.founder.headline}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="legacy-copy">
                {aboutContent.founder.paragraphs.map((text) => (
                  <p className="lead" key={text}>
                    {text}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Direct Contact Directory (Name, Phone, Email) */}
          <div className="contact-prep-grid" aria-label="Business contact information">
            <div className="info-item">
              <p className="label">
                <User size={13} strokeWidth={1.5} aria-hidden="true" style={{ marginRight: "0.6rem" }} />
                {businessDetails.contactPerson.label}
              </p>
              <p className="info-value">{businessDetails.contactPerson.value}</p>
              <p className="fine">{businessDetails.contactPerson.note}</p>
            </div>

            <div className="info-item">
              <p className="label">
                <Phone size={13} strokeWidth={1.5} aria-hidden="true" style={{ marginRight: "0.6rem" }} />
                {businessDetails.phone.label}
              </p>
              <a className="info-value" href={businessDetails.phone.href}>
                {businessDetails.phone.value}
              </a>
              <p className="fine">Call or WhatsApp directly</p>
            </div>

            <div className="info-item">
              <p className="label">
                <Mail size={13} strokeWidth={1.5} aria-hidden="true" style={{ marginRight: "0.6rem" }} />
                {businessDetails.email.label}
              </p>
              <a className="info-value" href={businessDetails.email.href}>
                {businessDetails.email.value}
              </a>
              <p className="fine">{businessDetails.email.note}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="mt-xl">
        <Marquee />
      </div>

      <section className="section grid" id="enquiry">
        <div style={{ gridColumn: "1 / -1" }}>
          <div className="contact-enquiry-layout">
            <div className="contact-enquiry-intro">
              <p className="label">Enquiry Form</p>
              <h2 className="h2 mt-sm">Start a Conversation</h2>
              <p className="lead mt-m">
                Share your contact information and the category or vehicle you are exploring.
              </p>
              <p className="fine mt-s">
                Enquiries are directed to {businessDetails.email.value} for personal review
                by {businessDetails.founderName}.
              </p>
              <div className="contact-enquiry-media mt-l">
                <Media
                  src={contactPageContent.visual.src}
                  alt={contactPageContent.visual.alt}
                  label="Showroom consultation bay"
                  ratio="4 / 3"
                />
              </div>
            </div>

            <EnquiryForm variant="contact" />
          </div>
        </div>
      </section>

      <section className="section grid">
        <div style={{ gridColumn: "1 / -1" }}>
          <Reveal>
            <p className="label">How We Engage</p>
            <h2 className="h2 mt-sm">A Straightforward Process Built on Trust</h2>
          </Reveal>
          <ol className="process">
            {contactPageContent.process.map((item, index) => (
              <Reveal as="li" className="process-step" key={item.step} delay={index * 0.06}>
                <span className="step-count">{item.step}</span>
                <h3 className="h3">{item.title}</h3>
                <p className="body">{item.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
