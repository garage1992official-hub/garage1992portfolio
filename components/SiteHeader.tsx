"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { businessDetails, manufacturerBrands, navigation } from "@/lib/content";

const headerBrandSlugs = new Set([
  "rolls-royce",
  "mercedes-benz",
  "audi",
  "lexus",
  "jaguar",
  "tata-motors",
  "mahindra",
  "toyota",
]);

const headerBrands = manufacturerBrands.filter((b) => headerBrandSlugs.has(b.slug));

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Signals that interactive handlers are attached.
    document.documentElement.dataset.hydrated = "true";
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = overlayRef.current?.querySelector<HTMLElement>("a");
    first?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <>
      <header className="site-header" data-scrolled={scrolled ? "true" : "false"}>
        <div className="header-left">
          <nav className="header-brands" aria-label="Automobile manufacturers">
            {headerBrands.map((brand) => (
              <Link
                key={brand.slug}
                href="/builds/"
                className="header-brand-chip"
                aria-label={`${brand.name} — explore brands`}
                title={`Explore ${brand.name} on Brands page`}
              >
                <img src={brand.logo} alt={brand.name} loading="eager" />
              </Link>
            ))}
          </nav>
        </div>

        <Link className="logo" href="/" aria-label="Garage 1992 home">
          <strong>GARAGE</strong>
          <em>EST 1992</em>
        </Link>

        <button
          ref={toggleRef}
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? "Close navigation" : "Navigate"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Navigate"}
        </button>
      </header>

      <div
        id="site-menu"
        ref={overlayRef}
        className="nav-overlay"
        data-open={open ? "true" : "false"}
        aria-hidden={!open}
      >
        <nav aria-label="Main">
          <ul className="nav-list">
            {navigation.map((item, index) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  tabIndex={open ? 0 : -1}
                  aria-current={
                    pathname?.replace(/\/$/, "") === item.href.replace(/\/$/, "")
                      ? "page"
                      : undefined
                  }
                >
                  <small>{String(index + 1).padStart(2, "0")}</small>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-foot">
          <div>
            <p className="label">Heritage</p>
            <p className="h3">Established Since {businessDetails.establishedYear}</p>
          </div>
          <div>
            <p className="label">Portfolio</p>
            <p className="body">{businessDetails.tagline}</p>
          </div>
          <div>
            <Link className="btn-ghost" href="/contact/" tabIndex={open ? 0 : -1}>
              Get in Touch
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
