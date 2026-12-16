"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ManufacturerBrand } from "@/lib/content";
import { buildsPageCopy } from "@/lib/content";
import { ForgeBrandCanvas } from "./ForgeBrandCanvas";

type CategoryFilter = "all" | "luxury" | "indian";

type SplitHeadingProps = {
  as: "h1" | "h2";
  text: string;
  className?: string;
  initialEntered?: boolean;
};

/**
 * Mirrors Forge Automotive's SplitText .line / .char reveal:
 * characters rise out of an inset clip-path while --fill-pos sweeps
 * a crimson-to-white linear gradient across the glyph fill.
 */
function ForgeSplitHeading({ as: Tag, text, className, initialEntered = false }: SplitHeadingProps) {
  let charIndex = 0;
  const words = text.split(" ");

  return (
    <Tag
      className={`forge-split-heading${className ? ` ${className}` : ""}`}
      data-entered={initialEntered ? "true" : undefined}
      aria-label={text}
    >
      <span className="forge-line" aria-hidden="true">
        {words.map((word, wIdx) => (
          <span className="forge-word" key={`${word}-${wIdx}`}>
            {word.split("").map((ch, cIdx) => {
              const delay = charIndex * 0.022;
              charIndex += 1;
              return (
                <span
                  className="forge-char"
                  key={`${wIdx}-${cIdx}`}
                  style={{ transitionDelay: `${delay}s` }}
                >
                  {ch}
                </span>
              );
            })}
            {wIdx < words.length - 1 ? "\u00a0" : ""}
          </span>
        ))}
      </span>
    </Tag>
  );
}

/**
 * Exact Forge .gjuatN button: CSS Houdini conic border shine +
 * 0.02s per-character vertical slide hover.
 */
function ForgeActionButton({
  href,
  label,
  active = true,
  ariaLabel,
  onClick,
}: {
  href: string;
  label: string;
  active?: boolean;
  ariaLabel?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="forge-cta"
      data-active={active ? "true" : "false"}
      aria-label={ariaLabel ?? label}
    >
      <i aria-hidden="true" />
      <span aria-hidden="true">
        {label.split("").map((char, i) => (
          <span key={i} style={{ transitionDelay: `${i * 0.02}s` }}>
            {char === " " ? "\u00a0" : char}
          </span>
        ))}
      </span>
    </Link>
  );
}

export function BuildsShowcase({ brands }: { brands: ManufacturerBrand[] }) {
  const [filter, setFilter] = useState<CategoryFilter>("all");
  const activeKeyRef = useRef<string>("hero");
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  const luxuryBrands = useMemo(
    () => brands.filter((b) => b.category === "Premium & Luxury Manufacturer"),
    [brands],
  );
  const indianBrands = useMemo(
    () => brands.filter((b) => b.category === "Indian Automobile Manufacturer"),
    [brands],
  );

  const visibleBrands = useMemo(() => {
    if (filter === "luxury") return luxuryBrands;
    if (filter === "indian") return indianBrands;
    return brands;
  }, [brands, luxuryBrands, indianBrands, filter]);

  const sectionIds = useMemo(
    () => [
      "builds-hero-section",
      "automotive-brands",
      ...visibleBrands.map((b) => `brand-${b.slug}`),
    ],
    [visibleBrands],
  );

  const scrollToKey = useCallback((key: string) => {
    const el = sectionRefs.current[key];
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { duration: 1.05 });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  // Observe sections directly via DOM attributes — ZERO React re-renders during scroll!
  useEffect(() => {
    const keys = ["hero", "intro", ...visibleBrands.map((b) => b.slug)];

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          const key = el.getAttribute("data-section-key");
          if (!key) continue;
          if (entry.isIntersecting) {
            if (el.dataset.entered !== "true") el.dataset.entered = "true";
            if (entry.intersectionRatio >= 0.35 && activeKeyRef.current !== key) {
              const prevEl = sectionRefs.current[activeKeyRef.current];
              if (prevEl) prevEl.dataset.active = "false";
              el.dataset.active = "true";
              activeKeyRef.current = key;
            }
          }
        }
      },
      { threshold: [0.02, 0.35], rootMargin: "14% 0px 14% 0px" },
    );

    for (const k of keys) {
      const el = sectionRefs.current[k];
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [visibleBrands]);

  // Bottom 2px scroll progress bar updated directly via ref (0 React re-renders on scroll!)
  useEffect(() => {
    let raf = 0;
    const updateBar = () => {
      raf = 0;
      const fill = progressFillRef.current;
      if (!fill) return;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(1, Math.max(0.0005, window.scrollY / max)) : 0.0005;
      fill.style.transform = `scaleX(${pct})`;
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(updateBar);
    };
    updateBar();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [visibleBrands.length]);

  return (
    <div className="forge-builds-root">
      {/* Fixed 100vw x 100vh Big & Bold Metallic Center-Back Canvas */}
      <ForgeBrandCanvas
        allBrands={brands}
        visibleBrands={visibleBrands}
        sectionIds={sectionIds}
      />

      {/* 1. Hero Section (100dvh — crimson sculpture above, text below) */}
      <section
        id="builds-hero-section"
        ref={(el) => {
          sectionRefs.current.hero = el;
        }}
        data-section-key="hero"
        data-entered="true"
        data-active="true"
        className="forge-hero"
      >
        <div className="forge-hero-content">
          <div className="forge-grid">
            <div className="forge-hero-stack">
              <span className="forge-badge forge-experience-pill">
                {buildsPageCopy.experienceStatement}
              </span>

              <ForgeSplitHeading
                as="h1"
                text={buildsPageCopy.mainHeading}
                className="forge-hero-title"
                initialEntered
              />

              <p className="forge-hero-desc">{buildsPageCopy.supportingDescription}</p>

              <div className="forge-hero-cta">
                <ForgeActionButton
                  href="#automotive-brands"
                  label="Explore Brands"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToKey("intro");
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Section Intro ("Automotive Brands.", 100dvh) ----------------- */}
      <section
        id="automotive-brands"
        ref={(el) => {
          sectionRefs.current.intro = el;
        }}
        data-section-key="intro"
        className="forge-brand-band forge-intro-band"
        aria-labelledby="automotive-brands-heading"
      >
        <div className="forge-grid">
          <div className="forge-band-stack">
            <span className="forge-badge">
              01 — {String(brands.length).padStart(2, "0")} · AUTOMOBILE MANUFACTURERS
            </span>

            <ForgeSplitHeading
              as="h2"
              text={buildsPageCopy.sectionHeading}
              className="forge-band-title"
            />

            <p id="automotive-brands-heading" className="forge-band-desc">
              {buildsPageCopy.supportingStatement}
            </p>

            {/* Quick Category Filter Tabs */}
            <div className="forge-segment-tabs" role="group" aria-label="Filter manufacturer category">
              <button
                type="button"
                aria-pressed={filter === "all"}
                onClick={() => setFilter("all")}
              >
                All Brands ({String(brands.length).padStart(2, "0")})
              </button>
              <button
                type="button"
                aria-pressed={filter === "luxury"}
                onClick={() => setFilter("luxury")}
              >
                Premium &amp; Luxury ({String(luxuryBrands.length).padStart(2, "0")})
              </button>
              <button
                type="button"
                aria-pressed={filter === "indian"}
                onClick={() => setFilter("indian")}
              >
                Indian Manufacturers ({String(indianBrands.length).padStart(2, "0")})
              </button>
            </div>

            <div className="forge-band-actions">
              <ForgeActionButton
                href={`#brand-${visibleBrands[0]?.slug ?? "rolls-royce"}`}
                label={filter === "indian" ? "Explore Indian Brands" : "Explore Luxury Brands"}
                onClick={(e) => {
                  e.preventDefault();
                  if (visibleBrands[0]) scrollToKey(visibleBrands[0].slug);
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Proper Manufacturer Sections (Big Shiny Logo Centered Behind Text) */}
      <section aria-label="Automobile manufacturer showcase">
        <ul className="forge-brand-list">
          {visibleBrands.map((brand) => (
            <li
              key={brand.id}
              id={`brand-${brand.slug}`}
              ref={(el) => {
                sectionRefs.current[brand.slug] = el;
              }}
              data-section-key={brand.slug}
              className="forge-brand-band"
            >
              <img
                src={brand.logo}
                alt={`${brand.name} official logo`}
                className="visually-hidden"
                loading="eager"
              />

              <div className="forge-grid">
                <div className="forge-band-stack">
                  <span className="forge-badge">
                    #{brand.id} · {brand.category}
                  </span>

                  <ForgeSplitHeading
                    as="h2"
                    text={brand.name}
                    className="forge-band-title"
                  />

                  <p className="forge-band-desc">{brand.tagline}</p>

                  <div className="forge-band-actions">
                    <ForgeActionButton
                      href="/contact/"
                      label="Enquire Now"
                      ariaLabel={`Enquire about ${brand.name}`}
                    />
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Fixed Bottom 2px Scroll Progress Bar (exact Forge .cRgakU / .cKWHgz) */}
      <div className="forge-progress-track" aria-hidden="true">
        <div
          ref={progressFillRef}
          className="forge-progress-fill"
          style={{ transform: "scaleX(0.0005)" }}
        />
      </div>
    </div>
  );
}
