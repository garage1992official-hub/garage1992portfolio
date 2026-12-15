import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { Media } from "@/components/Media";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { homeContent, whatWeDoPageContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "What We Do | Pre-Owned Automobiles | Garage 1992",
  description: whatWeDoPageContent.intro,
  openGraph: {
    title: "What We Do | Discover the World of Pre-Owned Automobiles | Garage 1992",
    description: whatWeDoPageContent.intro,
    type: "website",
  },
};

export default function WhatWeDoPage() {
  const { whatWeDo, exploreBrands } = homeContent;

  return (
    <>
      <header className="page-head page-head-editorial grid">
        <div style={{ gridColumn: "1 / -1" }}>
          <Reveal>
            <p className="label">{whatWeDoPageContent.eyebrow}</p>
            <h1 className="mt-sm">{whatWeDoPageContent.heading}</h1>
          </Reveal>

          <div className="page-intro">
            <Reveal delay={0.08}>
              <p className="label">Focus</p>
            </Reveal>
            <Reveal delay={0.12}>
              <div>
                <p className="lead">{whatWeDoPageContent.intro}</p>
                <div className="hero-actions mt-l">
                  <ButtonLink href="/contact/">Get in Touch</ButtonLink>
                  <ButtonLink href="/builds/" className="btn-ghost">
                    Explore Our Brands
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </header>

      <section className="section grid" aria-labelledby="pillars-heading">
        <div style={{ gridColumn: "1 / -1" }}>
          <Reveal>
            <p className="label">Core Approach</p>
            <h2 className="h2 mt-sm" id="pillars-heading">
              How We Work With Buyers
            </h2>
          </Reveal>

          <ul className="legacy-highlights mt-xl">
            {whatWeDoPageContent.pillars.map((pillar, idx) => (
              <Reveal
                as="li"
                className="legacy-highlight"
                key={pillar.title}
                delay={idx * 0.06}
              >
                <span className="label">{pillar.index}</span>
                <h3 className="highlight-value">{pillar.title}</h3>
                <p className="body">{pillar.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section grid" aria-labelledby="categories-heading">
        <div style={{ gridColumn: "1 / -1" }}>
          <div className="section-header-split">
            <Reveal>
              <div>
                <p className="label">Vehicle Categories</p>
                <h2 className="h2 mt-sm" id="categories-heading">
                  Four Segments Across Our Focus
                </h2>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="lead">{whatWeDo.description}</p>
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

      <section className="feature" aria-labelledby="what-we-do-brands-heading">
        <Media
          src={exploreBrands.visual.src}
          alt={exploreBrands.visual.alt}
          label="Automobile Manufacturer Portfolio"
          mark=""
        />
        <div className="feature-inner">
          <Reveal>
            <p className="label">{exploreBrands.eyebrow}</p>
            <h2 className="h2 mt-sm" id="what-we-do-brands-heading">
              {exploreBrands.heading}
            </h2>
            <p className="body mt-m">{exploreBrands.description}</p>
            <div className="mt-l">
              <ButtonLink href={exploreBrands.ctaHref}>
                {exploreBrands.ctaLabel}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
