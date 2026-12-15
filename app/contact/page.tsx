import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageSquare, Phone, Share2, User } from "lucide-react";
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

          {/* Direct Contact Directory */}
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
              {businessDetails.phone.href ? (
                <a className="info-value" href={businessDetails.phone.href}>
                  {businessDetails.phone.value}
                </a>
              ) : (
                <p className="info-value">{businessDetails.phone.value}</p>
              )}
              <p className="fine">{businessDetails.phone.note}</p>
            </div>

            <div className="info-item">
              <p className="label">
                <MessageSquare size={13} strokeWidth={1.5} aria-hidden="true" style={{ marginRight: "0.6rem" }} />
                {businessDetails.whatsapp.label}
              </p>
              {businessDetails.whatsapp.href ? (
                <a className="info-value" href={businessDetails.whatsapp.href} target="_blank" rel="noreferrer">
                  {businessDetails.whatsapp.value}
                </a>
              ) : (
                <p className="info-value">{businessDetails.whatsapp.value}</p>
              )}
              <p className="fine">{businessDetails.whatsapp.note}</p>
            </div>

            <div className="info-item">
              <p className="label">
                <Mail size={13} strokeWidth={1.5} aria-hidden="true" style={{ marginRight: "0.6rem" }} />
                {businessDetails.email.label}
              </p>
              {businessDetails.email.href ? (
                <a className="info-value" href={businessDetails.email.href}>
                  {businessDetails.email.value}
                </a>
              ) : (
                <p className="info-value">{businessDetails.email.value}</p>
              )}
              <p className="fine">{businessDetails.email.note}</p>
            </div>

            <div className="info-item">
              <p className="label">
                <MapPin size={13} strokeWidth={1.5} aria-hidden="true" style={{ marginRight: "0.6rem" }} />
                {businessDetails.address.label}
              </p>
              <p className="info-value">{businessDetails.address.value}</p>
              <p className="fine">{businessDetails.address.note}</p>
            </div>

            <div className="info-item">
              <p className="label">
                <Clock size={13} strokeWidth={1.5} aria-hidden="true" style={{ marginRight: "0.6rem" }} />
                {businessDetails.hours.label}
              </p>
              <p className="info-value">{businessDetails.hours.value}</p>
              <p className="fine">{businessDetails.hours.note}</p>
            </div>

            <div className="info-item">
              <p className="label">
                <Share2 size={13} strokeWidth={1.5} aria-hidden="true" style={{ marginRight: "0.6rem" }} />
                Social Media Profiles
              </p>
              <div className="social-prep-list">
                {businessDetails.social.map((profile) =>
                  profile.href ? (
                    <a
                      key={profile.label}
                      className="social-prep-item"
                      href={profile.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {profile.label}
                    </a>
                  ) : (
                    <span key={profile.label} className="social-prep-item">
                      {profile.label}: Pending
                    </span>
                  ),
                )}
              </div>
              <p className="fine">Official social links ready to connect upon confirmation</p>
            </div>
          </div>

          <div className="map-slot" aria-label={businessDetails.maps.label}>
            <p className="label">{businessDetails.maps.label}</p>
            {businessDetails.maps.embedUrl ? (
              <iframe
                src={businessDetails.maps.embedUrl}
                title="Showroom Google Maps location"
                loading="lazy"
                style={{ width: "100%", height: "32rem", border: 0 }}
              />
            ) : (
              <p className="body">{businessDetails.maps.value}</p>
            )}
          </div>
        </div>
      </header>

      <div className="mt-xl">
        <Marquee />
      </div>

      <section className="section grid" id="enquiry">
        <div style={{ gridColumn: "1 / -1" }}>
          <div className="form-section" style={{ padding: 0 }}>
            <div>
              <p className="label">Enquiry Form</p>
              <h2 className="h2 mt-sm">Start a Conversation</h2>
              <p className="lead mt-m">
                Share your contact information and the category or vehicle you are exploring.
              </p>
              <p className="fine mt-m">
                Enquiries are directed to {businessDetails.email.value} for personal review
                by {businessDetails.founderName}.
              </p>
            </div>

            <div className="form-aside">
              <Media
                src={contactPageContent.visual.src}
                alt={contactPageContent.visual.alt}
                label="Showroom consultation bay"
                ratio="4 / 5"
              />
            </div>
          </div>

          <div className="mt-xl">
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
