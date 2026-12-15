import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { Marquee } from "@/components/Marquee";
import { Media } from "@/components/Media";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { homeContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Pre-Owned Automobiles Est. 1992 | Garage 1992",
  description:
    "Your next car backed by three decades of automotive experience. Trusted through generations since 1992 across everyday, premium, luxury and family vehicles.",
  openGraph: {
    title: "Your Next Car. Backed by Three Decades of Experience. | Garage 1992",
    description:
      "Trusted through generations. Established since 1992 — pre-owned everyday cars, premium automobiles, luxury vehicles and SUVs.",
    type: "website",
  },
};

export default function HomePage() {
  const {
    hero,
    legacy,
    whatWeDo,
    whyChooseUs,
    exploreBrands,
    journey,
    customerTrust,
  } = homeContent;

  return (
    <>
      {/* 1. Hero ---------------------------------------------------------- */}
      <section className="hero hero-portfolio">
        <div className="hero-bg" aria-hidden="true">
          <Media
            label="Pre-owned automobile bay"
            src={hero.visual.src}
            alt={hero.visual.alt}
            priority
            mark=""
          />
        </div>
        <div className="hero-veil" aria-hidden="true" />

        <div className="hero-inner grid">
          <div style={{ gridColumn: "1 / -1" }}>
            <Reveal>
              <p className="hero-eyebrow h3">{hero.supportingHeadline}</p>
            </Reveal>

            <Reveal delay={0.08}>
              <h1>{hero.headline}</h1>
            </Reveal>

            <div className="hero-meta">
              <Reveal delay={0.16}>
                <p className="lead">{hero.description}</p>
              </Reveal>
              <Reveal delay={0.22}>
                <div className="hero-actions">
                  <ButtonLink href={hero.primaryCta.href}>
                    {hero.primaryCta.label}
                  </ButtonLink>
                  <ButtonLink href={hero.secondaryCta.href} className="btn-ghost">
                    {hero.secondaryCta.label}
                  </ButtonLink>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our Legacy ---------------------------------------------------- */}
      <section className="section grid" id="our-legacy" aria-labelledby="legacy-heading">
        <div style={{ gridColumn: "1 / -1" }}>
          <div className="legacy-layout">
            <Reveal>
              <div>
                <p className="label">{legacy.eyebrow}</p>
                <h2 className="h2 mt-sm" id="legacy-heading">
                  {legacy.heading}
                </h2>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="legacy-copy">
                {legacy.paragraphs.map((text) => (
                  <p className="lead" key={text}>
                    {text}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>

          <ul className="legacy-highlights mt-xl">
            {legacy.highlights.map((item, idx) => (
              <Reveal
                as="li"
                className="legacy-highlight"
                key={item.label}
                delay={idx * 0.06}
              >
                <span className="label">{item.label}</span>
                <p className="highlight-value">{item.value}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Explore Our Brands (Elevated Larger Feature Band) ------------- */}
      <section
        className="feature feature-brands-spotlight"
        aria-labelledby="explore-brands-heading"
      >
        <Media
          src={exploreBrands.visual.src}
          alt={exploreBrands.visual.alt}
          label="Automobile Manufacturer Portfolio"
          mark=""
        />
        <div className="feature-inner">
          <Reveal>
            <p className="label">{exploreBrands.eyebrow}</p>
            <h2 className="h2 mt-sm" id="explore-brands-heading">
              {exploreBrands.heading}
            </h2>
            <p className="lead mt-m">{exploreBrands.description}</p>
            <div className="mt-l">
              <ButtonLink href={exploreBrands.ctaHref}>
                {exploreBrands.ctaLabel}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <Marquee />

      {/* 4. What We Do ---------------------------------------------------- */}
      <section className="section grid" id="what-we-do" aria-labelledby="what-we-do-heading">
        <div style={{ gridColumn: "1 / -1" }}>
          <div className="section-header-split">
            <Reveal>
              <div>
                <p className="label">{whatWeDo.eyebrow}</p>
                <h2 className="h2 mt-sm" id="what-we-do-heading">
                  {whatWeDo.heading}
                </h2>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div>
                <p className="lead">{whatWeDo.description}</p>
                <div className="mt-l">
                  <ButtonLink href="/what-we-do/" className="btn-ghost">
                    Explore Services
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="category-grid mt-huge">
            {whatWeDo.categories.map((cat, idx) => (
              <Reveal as="article" className="category-card" key={cat.title} delay={idx * 0.06}>
                <Media src={cat.image} alt={cat.alt} label={cat.title} ratio="4 / 3" />
                <div className="category-meta">
                  <span className="label">{cat.index} · Category</span>
                </div>
                <h3 className="h3">{cat.title}</h3>
                <p className="body">{cat.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us ------------------------------------------------- */}
      <section className="section grid" id="why-choose-us" aria-labelledby="why-choose-heading">
        <div style={{ gridColumn: "1 / -1" }}>
          <div className="section-header-split">
            <Reveal>
              <div>
                <p className="label">{whyChooseUs.eyebrow}</p>
                <h2 className="h2 mt-sm" id="why-choose-heading">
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

      {/* 6. Our Journey (1992 — Today) ------------------------------------ */}
      <section className="section grid" id="our-journey" aria-labelledby="journey-heading">
        <div style={{ gridColumn: "1 / -1" }}>
          <div className="journey-split">
            <Reveal className="journey-visual">
              <div>
                <p className="label">{journey.eyebrow}</p>
                <h2 className="h2 mt-sm" id="journey-heading">
                  {journey.heading}
                </h2>
                <div className="mt-l">
                  <Media
                    src={journey.visual.src}
                    alt={journey.visual.alt}
                    label="Three decades of automotive heritage"
                    ratio="4 / 3"
                  />
                </div>
                <div className="mt-m">
                  <ButtonLink href="/experience/" className="btn-ghost">
                    View Our Experience
                  </ButtonLink>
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

      {/* 7. Customer Trust ------------------------------------------------ */}
      <section className="section grid" id="customer-trust" aria-labelledby="trust-heading">
        <div style={{ gridColumn: "1 / -1" }}>
          <div className="trust-split">
            <Reveal>
              <Media
                src={customerTrust.visual.src}
                alt={customerTrust.visual.alt}
                label="Customer trust and automotive relationship"
                ratio="4 / 3"
              />
            </Reveal>

            <Reveal delay={0.1}>
              <div className="legacy-copy">
                <p className="label">{customerTrust.eyebrow}</p>
                <h2 className="h2" id="trust-heading">
                  {customerTrust.heading}
                </h2>
                {customerTrust.paragraphs.map((text) => (
                  <p className="lead" key={text}>
                    {text}
                  </p>
                ))}
                <div className="hero-actions mt-sm">
                  <ButtonLink href="/about/" className="btn-ghost">
                    About Us
                  </ButtonLink>
                  <ButtonLink href="/contact/">Get in Touch</ButtonLink>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. Final CTA ----------------------------------------------------- */}
      <SiteFooter />
    </>
  );
}
