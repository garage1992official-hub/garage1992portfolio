# Website Audit Log (`WEBSITE_AUDIT_LOG.md`)

**Last Updated:** 2026-12-15

## Scope & User Directives
1. Prioritise the `/builds/` index and `/builds/[slug]/` individual build experience.
2. Remove `/legal/`, `/sitemap/`, and `/stock/` routes and navigation links per user instruction.
3. Build an advanced, distinctive Builds experience inspired by Forge Automotive rather than a flat copy.

## Changes Logged Across Site
- **Removed Routes:** Deleted `app/legal/`, `app/sitemap/`, and `app/stock/` (including `app/stock/[slug]/`).
- **Updated Data & Navigation (`lib/content.ts`):**
  - Removed `stockCars`, `getStock`, `legalDocuments`, and `forSale`.
  - Scoped `navigation` to `Home` (`/`), `Builds` (`/builds/`), and `Contact` (`/contact/`).
  - Enriched `Build` entries with verified `marque`, `finish`, `highlights`, `prev`, `heroImage`, and `mediaGallery`.
- **Cleaned Duplicate Footers:** Removed redundant `<SiteNav />` calls from `app/builds/page.tsx`, `app/builds/[slug]/page.tsx`, `app/contact/page.tsx`, and `app/not-found.tsx` (handled once in `app/layout.tsx`).
- **Cleaned Homepage (`app/page.tsx`):** Removed `Available Stock` band and hidden `/sitemap/` link.
- **Updated Tests (`tests/routes.ts`, `tests/site.spec.ts`, `tests/screenshots.spec.ts`):** Updated route lists and assertions to reflect the scoped navigation.
- **Asset Exclusion Compliance (`docs/ASSET_EXCLUSION.md`):** Updated with 21 official manufacturer SVG logos in `public/images/brands/` (`simple-icons` + Wikimedia Commons / `logo.wine` authentic SVGs) and `app/icon.svg`.
- **Builds Page Manufacturer Showcase (`app/builds/page.tsx`, `components/BuildsShowcase.tsx`):** Replaced car imagery on `/builds/` with the 22 official Luxury and Indian manufacturer SVG logos (`10` Luxury first, `12` Indian second) while preserving the animations, typography, and `100dvh` scroll cadence.
- **Garage 1992 Portfolio Transformation (`BUSINESS_PORTFOLIO_UPDATE.md`):** Renamed user-facing brand identity to **Garage 1992** (`GARAGE` / `EST 1992` wordmark with enlarged `EST 1992`), rewrote `/`, added `/about/`, `/what-we-do/`, `/experience/`, prepared `/contact/` slots and 5-field `EnquiryForm`, and scoped navigation to `Home`, `Brands`, `Contact` on an obsidian-charcoal `.nav-overlay` (replacing red).
- **Metadata & Favicon (`app/layout.tsx`, `app/icon.svg`):** Added `metadataBase` and custom geometric SVG icon (`app/icon.svg`), eliminating Next.js metadata warnings and browser `/favicon.ico` 404s.
