import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { Media } from "@/components/Media";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { homeContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Experience | Established in 1992 | Garage 1992",
  description:
    "Over three decades of involvement in the evolving pre-owned automobile industry, built on steady understanding and customer confidence since 1992.",
  openGraph: {
    title: "Established in 1992. Driven by Experience. | Garage 1992",
    description:
      "Three decades of automotive industry perspective from 1992 through modern mobility.",
    type: "website",
  },
};

export default function ExperiencePage() {
  const { journey, legacy, whyChooseUs, exploreBrands } = homeContent;

  return (
    <>
      <header className="page-head page-head-editorial grid">
        <div style={{ gridColumn: "1 / -1" }}>
          <Reveal>
            <p className="label">{journey.eyebrow}</p>
            <h1 className="mt-sm">{journey.heading}</h1>
          </Reveal>

          <div className="page-intro">
            <Reveal delay={0.08}>
              <p className="label">Since 1992</p>
            </Reveal>
            <Reveal delay={0.12}>
              <div>
                <p className="lead">{legacy.paragraphs[0]}</p>
                <p className="lead mt-m">{legacy.paragraphs[1]}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </header>

      <section className="section grid" aria-labelledby="experience-timeline-heading">
        <div style={{ gridColumn: "1 / -1" }}>
          <div className="journey-split">
            <Reveal className="journey-visual">
              <div>
                <p className="label">Progression</p>
                <h2 className="h2 mt-sm" id="experience-timeline-heading">
                  {legacy.heading}
                </h2>
                <div className="mt-l">
                  <Media
                    src={journey.visual.src}
                    alt={journey.visual.alt}
                    label="Automotive industry timeline visual"
                    ratio="4 / 3"
                    priority
                  />
                </div>
              </div>
            </Reveal>

            <ol className="timeline-list">
              {journey.milestones.map((item, idx) => (
                <Reveal as="li" className="timeline-item" key={item.era} delay={idx * 0.06}>
                  <span className="timeline-era">{item.era}</span>
                  <div>
                    <h3 className="h3">{item.title}</h3>
                    <p className="body mt-sm">{item.description}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section grid" aria-labelledby="experience-confidence-heading">
        <div style={{ gridColumn: "1 / -1" }}>
          <div className="section-header-split">
            <Reveal>
              <div>
                <p className="label">{whyChooseUs.eyebrow}</p>
                <h2 className="h2 mt-sm" id="experience-confidence-heading">
                  {whyChooseUs.heading}
                </h2>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="lead">{whyChooseUs.intro}</p>
            </Reveal>
          </div>

          <ul className="pillar-grid mt-xl">
            {whyChooseUs.pillars.map((pillar, idx) => (
              <Reveal as="li" className="pillar-card" key={pillar.step} delay={idx * 0.06}>
                <span className="pillar-num">{pillar.step}</span>
                <h3 className="h3">{pillar.title}</h3>
                <p className="body">{pillar.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="feature" aria-labelledby="experience-brands-heading">
        <Media
          src={exploreBrands.visual.src}
          alt={exploreBrands.visual.alt}
          label="Explore Automobile Manufacturers"
          mark=""
        />
        <div className="feature-inner">
          <Reveal>
            <p className="label">{exploreBrands.eyebrow}</p>
            <h2 className="h2 mt-sm" id="experience-brands-heading">
              {exploreBrands.heading}
            </h2>
            <p className="body mt-m">{exploreBrands.description}</p>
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
