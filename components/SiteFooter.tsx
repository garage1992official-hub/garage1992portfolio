"use client";

import { ArrowUp } from "lucide-react";
import { homeContent } from "@/lib/content";
import { ButtonLink } from "./ButtonLink";
import { Media } from "./Media";

export function SiteFooter({
  cta = homeContent.finalCta.ctaLabel,
  noMedia = false,
}: {
  cta?: string;
  noMedia?: boolean;
}) {
  return (
    <footer className={`footer-cta${noMedia ? " footer-cta-clean" : ""}`}>
      {!noMedia && (
        <Media
          label="Showroom bay at dusk"
          src="/images/builds/fa005-2.jpg"
          alt="Pre-owned automobile bay illuminated under calm architectural lighting"
          mark=""
        />
      )}
      <div className="grid">
        <div style={{ gridColumn: "1 / -1" }}>
          <p className="label">{homeContent.finalCta.eyebrow}</p>
          <h2 className="mt-sm">{homeContent.finalCta.heading}</h2>
          <p className="lead mt-m" style={{ maxWidth: "56ch" }}>
            {homeContent.finalCta.description}
          </p>
          <div className="footer-line">
            <ButtonLink href={homeContent.finalCta.ctaHref}>{cta}</ButtonLink>
            <button
              type="button"
              className="back-to-top"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <ArrowUp size={14} strokeWidth={1.4} aria-hidden="true" />
              Back to Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
