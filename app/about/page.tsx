import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { Media } from "@/components/Media";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { aboutContent, homeContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us | Khader Maideen M | Established Since 1992 | Garage 1992",
  description: aboutContent.intro,
  openGraph: {
    title: "About Us | An Automotive Journey That Began in 1992 | Garage 1992",
    description: aboutContent.intro,
    type: "website",
  },
};

export default function AboutPage() {
  const { founder } = aboutContent;

  return (
    <>
      <header className="page-head page-head-editorial grid">
        <div style={{ gridColumn: "1 / -1" }}>
          <Reveal>
            <p className="label">{aboutContent.eyebrow}</p>
            <h1 className="mt-sm">{aboutContent.heading}</h1>
          </Reveal>

          <div className="page-intro">
            <Reveal delay={0.08}>
              <p className="label">Three Decades</p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="lead">{aboutContent.intro}</p>
            </Reveal>
          </div>
        </div>
      </header>

      {/* Founder Feature (Top of About) --------------------------------- */}
      <section className="section grid" style={{ paddingTop: 0 }} aria-labelledby="founder-heading">
        <div style={{ gridColumn: "1 / -1" }}>
          <div className="legacy-layout">
            <Reveal>
              <div>
                <p className="label">{founder.eyebrow}</p>
                <h2 className="h2 mt-sm" id="founder-heading">
                  {founder.name}
                </h2>
                <p className="h3 mt-m" style={{ color: "#c5a064" }}>
                  {founder.headline}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="legacy-copy">
                {founder.paragraphs.map((text) => (
                  <p className="lead" key={text}>
                    {text}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section grid" style={{ paddingTop: 0 }}>
        <div style={{ gridColumn: "1 / -1" }}>
          <Reveal>
            <Media
              src={aboutContent.heroVisual.src}
              alt={aboutContent.heroVisual.alt}
              label="Automotive heritage studio gallery"
              ratio="16 / 9"
              priority
            />
          </Reveal>
        </div>
      </section>

      <section className="section grid" aria-label="Story, Philosophy, Vision and Mission">
        <div style={{ gridColumn: "1 / -1" }}>
          <div className="chapter-grid">
            {aboutContent.sections.map((chapter, idx) => (
              <Reveal as="article" className="chapter-card" key={chapter.title} delay={idx * 0.06}>
                <span className="pillar-num">{chapter.index}</span>
                <h2 className="h2">{chapter.title}</h2>
                {chapter.paragraphs.map((text) => (
                  <p className="lead" key={text}>
                    {text}
                  </p>
                ))}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="feature" aria-labelledby="about-brands-heading">
        <Media
          src={homeContent.exploreBrands.visual.src}
          alt={homeContent.exploreBrands.visual.alt}
          label="Explore Automobile Manufacturers"
          mark=""
        />
        <div className="feature-inner">
          <Reveal>
            <p className="label">{homeContent.exploreBrands.eyebrow}</p>
            <h2 className="h2 mt-sm" id="about-brands-heading">
              {homeContent.exploreBrands.heading}
            </h2>
            <p className="body mt-m">{homeContent.exploreBrands.description}</p>
            <div className="hero-actions mt-l">
              <ButtonLink href="/builds/">Explore Our Brands</ButtonLink>
              <ButtonLink href="/contact/" className="btn-ghost">
                Get in Touch
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
