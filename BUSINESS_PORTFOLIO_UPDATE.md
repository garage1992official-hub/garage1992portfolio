# Business Portfolio Update (`BUSINESS_PORTFOLIO_UPDATE.md`)

**Last Updated:** 2026-12-15  
**Business Identity:** **Garage 1992** (`GARAGE` / `EST 1992`) — Pre-Owned Automobile Seller, Established 1992  
**Core Message:** *"Trusted Through Generations. Driven by Experience. Established Since 1992."*

---

## 1. Pages & Routes Updated

| Route | Status | Purpose & Content Summary |
|---|---|---|
| `/` ([app/page.tsx](file:///d:/PROJECT%20FOLDER/BUSINESS%20PORTFOLIOS/CAR%20BUSINESS%20PORTFOLIO/app/page.tsx)) | **Rewritten** | Full 8-section Pre-Owned Automobile Business Portfolio: Hero (`"Your Next Car. Backed by Three Decades of Experience."`), Our Legacy (`"Three Decades. One Passion for Automobiles."` + 3 highlights), What We Do (4 category cards: `Pre-Owned Cars`, `Premium Automobiles`, `Luxury Vehicles`, `SUVs and Family Cars`), Why Choose Us (`01`–`04`), Explore Our Brands CTA linking to `/builds/`, Our Journey (`1992`–`Today` timeline), Customer Trust, and Final CTA (`SiteFooter`). |
| `/builds/` ([app/builds/page.tsx](file:///d:/PROJECT%20FOLDER/BUSINESS%20PORTFOLIOS/CAR%20BUSINESS%20PORTFOLIO/app/builds/page.tsx)) | **Preserved** | Dedicated 22-manufacturer SVG brand showcase (`10` Luxury first, `12` Indian manufacturers second), big brushed-metallic center-back canvas emblems (`ForgeBrandCanvas.tsx`), smooth scroll transitions, transparent header, no top-left phone or IG/FB links, no diagonal hero crack stroke, and no bottom dock. |
| `/contact/` ([app/contact/page.tsx](file:///d:/PROJECT%20FOLDER/BUSINESS%20PORTFOLIOS/CAR%20BUSINESS%20PORTFOLIO/app/contact/page.tsx)) | **Prepared** | `"Get in Touch With Us."` with structured pending slots in `businessDetails` (`lib/content.ts`) for Phone, WhatsApp, Email, Address, Operating Hours, Google Maps Location, and Social Profiles, plus the 5-field `EnquiryForm` (`Name`, `Phone Number`, `Email`, `Vehicle Interest`, `Message`). |
| `/about/` ([app/about/page.tsx](file:///d:/PROJECT%20FOLDER/BUSINESS%20PORTFOLIOS/CAR%20BUSINESS%20PORTFOLIO/app/about/page.tsx)) | **Created** | `"An Automotive Journey That Began in 1992."` covering `Our Story`, `Our Philosophy`, `Our Vision`, and `Our Mission`, with direct links to `/builds/` and `/contact/`. |
| `/what-we-do/` ([app/what-we-do/page.tsx](file:///d:/PROJECT%20FOLDER/BUSINESS%20PORTFOLIOS/CAR%20BUSINESS%20PORTFOLIO/app/what-we-do/page.tsx)) | **Created** | `"Discover the World of Pre-Owned Automobiles."` covering `Pre-Owned Automobile Sales`, `Premium and Luxury Automobiles`, `Customer Assistance`, and the 4 vehicle categories (no fabricated financing/insurance/warranties/repairs). |
| `/experience/` ([app/experience/page.tsx](file:///d:/PROJECT%20FOLDER/BUSINESS%20PORTFOLIOS/CAR%20BUSINESS%20PORTFOLIO/app/experience/page.tsx)) | **Created** | `"Established in 1992. Driven by Experience."` detailing the `1992`–`Today` timeline and `01`–`04` experience pillars. |

- **Homepage Section Order & Hero Refinements ([app/page.tsx](file:///d:/PROJECT%20FOLDER/BUSINESS%20PORTFOLIOS/CAR%20BUSINESS%20PORTFOLIO/app/page.tsx), [SiteHeader.tsx](file:///d:/PROJECT%20FOLDER/BUSINESS%20PORTFOLIOS/CAR%20BUSINESS%20PORTFOLIO/components/SiteHeader.tsx), [globals.css](file:///d:/PROJECT%20FOLDER/BUSINESS%20PORTFOLIOS/CAR%20BUSINESS%20PORTFOLIO/app/globals.css)):** Tightened `.hero-portfolio` vertical spacing so all Hero CTAs fit comfortably above the fold, moved the subtle monochrome manufacturer logo links into `.header-left` (`.header-brands`, hidden below `960px`, every logo linking directly to the top of `/builds/`), and elevated **Explore the Brands We Work With** (`.feature-brands-spotlight`, enlarged `78svh` stage) directly beneath **Our Legacy** ahead of What We Do, Why Choose Us, Our Journey, and Customer Trust.

- **Standalone Header Wordmark Logo ([public/logo/](file:///d:/PROJECT%20FOLDER/BUSINESS%20PORTFOLIOS/CAR%20BUSINESS%20PORTFOLIO/public/logo/)):** Exported exact `GARAGE` (`Instrument Serif`) + `EST 1992` (`Inter`) header wordmark SVGs into `public/logo/` (`garage-1992-logo.svg`, `garage-1992-logo-dark.svg`, `garage-1992-logo-framed.svg`).
- **Founder & Confirmed Contact Details ([app/about/page.tsx](file:///d:/PROJECT%20FOLDER/BUSINESS%20PORTFOLIOS/CAR%20BUSINESS%20PORTFOLIO/app/about/page.tsx), [app/contact/page.tsx](file:///d:/PROJECT%20FOLDER/BUSINESS%20PORTFOLIOS/CAR%20BUSINESS%20PORTFOLIO/app/contact/page.tsx), [lib/content.ts](file:///d:/PROJECT%20FOLDER/BUSINESS%20PORTFOLIOS/CAR%20BUSINESS%20PORTFOLIO/lib/content.ts)):** Added Founder feature for **Khader Maideen M** at the top of `/about/` detailing three decades of one-man stewardship built on utmost trust, and populated Contact Name (`Khader Maideen M`), Phone (`9884600304`), and Email (`garage1992official@gmail.com`) on `/contact/`.

---

## 2. Branding, Header & Navigation Updates

- **Brand Rename (`GARAGE / EST 1992`):** Updated `SiteHeader.tsx`, `SiteNav.tsx`, `Media.tsx`, `lib/content.ts`, `app/layout.tsx`, and all route metadata titles/Open Graph tags to `Garage 1992` while preserving the exact `Instrument Serif` + tracked uppercase typography in `.logo`.
- **Enlarged `EST 1992` Sub-Label & Mobile Fit:** Enlarged `.logo em` (`0.82rem` mobile / `0.94rem` tablet / `1.08rem` desktop) and adjusted `< 640px` `.logo strong` and `.nav-toggle` spacing in `app/globals.css` so the wordmark stays centered without crowding `Navigate` on `390px` viewports.
- **Clean Transparent Header:** Removed phone/contact number and `LI / IG / FB` social links from `.site-header` and `#site-menu`; header remains transparent (`background: transparent; border-bottom: 0;`) across scroll.
- **Navigation Overlay (`#site-menu` & `SiteNav`):** Scoped `navigation` in `lib/content.ts` to `Home` (`/`), `Brands` (`/builds/`), and `Contact` (`/contact/`), and replaced the red overlay gradient with a deep obsidian-charcoal palette (`#0b0c0e` → `#141518` → `#08080a`) so items never clip or clash.

---

## 3. Imagery Status & Quota Limitation Disclosure

- **Current State:** Fresh category-specific image generation via `image-generator` returned `RESOURCE_EXHAUSTED (HTTP 429)` (quota reset ~2h55m) for all 10 new prompts.
- **Interim Visuals Used:** Rather than leaving empty grey placeholder boxes or fabricating stock/reference photos, unique existing session AI-generated studio images in `public/images/builds/` (`fa001-2.jpg`, `fa002-2.jpg`, `fa005-1.jpg`, `fa005-2.jpg`, `fa006-2.jpg`, `fa007-1.jpg`, `fa007-2.jpg`, `fa008-1.jpg`, `fa008-2.jpg`, `fa009-1.jpg`, `fa010-1.jpg`) are mapped cleanly without repeating across sections, and `/builds/` uses zero car photos (`22` authentic manufacturer SVGs only).
- **Recommended Next Image Pass:** Once `image-generator` quota resets (or custom photography is supplied), generate/drop the dedicated assets into `public/images/portfolio/` and update the `src` paths in `lib/content.ts`.

---

## 4. Contact Information Still Required

Update `businessDetails` in [lib/content.ts](file:///d:/PROJECT%20FOLDER/BUSINESS%20PORTFOLIOS/CAR%20BUSINESS%20PORTFOLIO/lib/content.ts) when ready:
1. Business phone number (`phone.value` & `phone.href`)
2. WhatsApp number (`whatsapp.value` & `whatsapp.href`)
3. Business email (`email.value` & `email.href`)
4. Business street address (`address.value`)
5. Google Maps embed URL (`maps.embedUrl`)
6. Business operating hours (`hours.value`)
7. Official social media profile URLs (`social[].href`)
8. Live form submission endpoint/webhook inside [components/EnquiryForm.tsx](file:///d:/PROJECT%20FOLDER/BUSINESS%20PORTFOLIOS/CAR%20BUSINESS%20PORTFOLIO/components/EnquiryForm.tsx) (currently validates client-side in Preview Mode only).

---

## 5. Verification Results

- **`npx tsc --noEmit`:** Passed (`exit code 0`, 0 TypeScript errors).
- **Rendered Route Checks (`http://localhost:3000`):** Verified HTTP `200`, `<strong>GARAGE</strong><em>EST 1992</em>`, and zero Next.js error overlays across `/`, `/about/`, `/what-we-do/`, `/builds/`, `/experience/`, and `/contact/`.
- **Chrome Browser Subagent Limitation:** Earlier live Chrome DevTools inspection (`9dc547f0-225c-453c-a298-662097a3ac3b`) verified `/builds/` clean at `1440×900` and `390×844` (0 console errors, 0 horizontal overflow, transparent header, no dock, no hero crack stroke). Subsequent live multi-viewport screenshot capture hit `browser` subagent quota (`RESOURCE_EXHAUSTED 429`, resets ~2h32m).
