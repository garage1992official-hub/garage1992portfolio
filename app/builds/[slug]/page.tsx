import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Grid2x2 } from "lucide-react";
import { BackToTopButton } from "@/components/BackToTopButton";
import {
  BuildGalleryLightbox,
  BuildMotionStudyButton,
} from "@/components/BuildGalleryLightbox";
import { ButtonLink } from "@/components/ButtonLink";
import { Media } from "@/components/Media";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { builds, getBuild } from "@/lib/content";

export function generateStaticParams() {
  return builds.map((build) => ({ slug: build.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const build = getBuild(slug);
  if (!build) return { title: "Build not found | Garage 1992" };
  return {
    title: `${build.title} (#${build.id}) | ${build.makeModel} | Garage 1992`,
    description: build.tagline,
    openGraph: {
      title: `${build.title} — ${build.makeModel} | Garage 1992`,
      description: build.tagline,
      images: [{ url: build.heroImage }],
    },
  };
}

/** Renders the reference's *asterisk* emphasis as italics. */
function withEmphasis(text: string) {
  return text.split(/\*(.+?)\*/g).map((part, i) =>
    i % 2 === 1 ? <em key={i}>{part}</em> : part,
  );
}

export default async function BuildPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const build = getBuild(slug);
  if (!build) notFound();

  const prev = getBuild(build.prev) ?? builds[builds.length - 1];
  const next = getBuild(build.next) ?? builds[0];

  return (
    <>
      {/* Top Editorial Header (Reference-inspired architectural split) --- */}
      <header className="build-detail-head">
        <div className="grid">
          <div style={{ gridColumn: "1 / -1" }}>
            <div className="build-crumb-row">
              <Link className="build-back-link" href="/builds/">
                <ArrowLeft size={13} strokeWidth={1.6} aria-hidden="true" />
                All Builds
              </Link>
              <span className="pill-badge">#{build.id}</span>
            </div>

            <div className="build-head-grid">
              <div className="build-head-left">
                <h1>{build.title}</h1>
                <p className="build-head-tagline">{build.tagline}</p>
              </div>

              <dl className="build-head-specs">
                <div>
                  <dt>Make &amp; Model</dt>
                  <dd>{build.makeModel}</dd>
                </div>
                <div>
                  <dt>Vehicle Status</dt>
                  <dd>{build.status}</dd>
                </div>
                <div>
                  <dt>Finish</dt>
                  <dd style={{ color: "var(--brand-bc4)" }}>{build.finish}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </header>

      {/* Full-Bleed Hero Frame ----------------------------------------- */}
      <section className="build-hero-stage" aria-label={`${build.title} hero view`}>
        <Media
          label={`${build.id} hero — ${build.title}`}
          src={build.heroImage}
          alt={`${build.makeModel} — ${build.finish}`}
          objectPosition={build.heroPosition ?? "50% 50%"}
          priority
        />
        <div className="build-hero-stage-veil" aria-hidden="true" />
      </section>

      {/* Centered Editorial Narrative + Craft Scope -------------------- */}
      <section className="build-narrative-section grid" aria-label="Build overview">
        <div style={{ gridColumn: "1 / -1" }}>
          <div className="build-narrative-inner">
            <Reveal>
              <p className="build-narrative-copy">
                {withEmphasis(build.description)}
              </p>
            </Reveal>

            <ul className="craft-pills build-detail-pills" aria-label="Craft highlights">
              {build.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="build-narrative-actions">
              {build.hasVideo && (
                <BuildMotionStudyButton
                  id={build.id}
                  title={build.title}
                  items={build.mediaGallery}
                />
              )}
              <ButtonLink href="/contact/" className="btn-ghost">
                Enquire About a Similar Build
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Alternating Editorial Gallery + Lightbox ---------------------- */}
      <section className="grid section-tight" aria-label={`${build.title} gallery`}>
        <div style={{ gridColumn: "1 / -1" }}>
          <div className="gallery-header">
            <div>
              <p className="label">Build Study</p>
              <h2 className="h3 mt-s">Atelier Plates — Click any frame to inspect</h2>
            </div>
            <span className="fine">
              {String(build.mediaGallery.length).padStart(2, "0")} Plates
            </span>
          </div>

          <BuildGalleryLightbox title={build.title} items={build.mediaGallery} />
        </div>
      </section>

      {/* Ambient Next & Previous Build Navigator ----------------------- */}
      <section className="build-pager" aria-label="Adjacent builds">
        <div className="build-pager-glow" aria-hidden="true" />
        <div className="grid">
          <div style={{ gridColumn: "1 / -1" }}>
            <div className="build-pager-grid">
              <Link className="pager-card prev" href={`/builds/${prev.slug}/`}>
                <span className="pager-eyebrow">
                  <ArrowLeft size={13} strokeWidth={1.6} aria-hidden="true" />
                  Previous Build · #{prev.id}
                </span>
                <span className="pager-title">{prev.title}</span>
                <span className="fine">{prev.finish}</span>
              </Link>

              <Link className="pager-card next" href={`/builds/${next.slug}/`}>
                <span className="pager-eyebrow">
                  Next Build · #{next.id}
                  <ArrowRight size={13} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span className="pager-title">{next.title}</span>
                <span className="fine">{next.finish}</span>
              </Link>
            </div>

            <div className="build-pager-foot">
              <Link className="link-arrow" href="/builds/">
                <Grid2x2 size={13} strokeWidth={1.5} aria-hidden="true" />
                Back to All Builds
              </Link>
              <BackToTopButton />
            </div>
          </div>
        </div>
      </section>

      <SiteFooter cta="Start Your Project" />
    </>
  );
}
