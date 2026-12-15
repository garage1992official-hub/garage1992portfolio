# Builds Page Audit (`BUILDS_PAGE_AUDIT.md`)

**Last Updated:** 2026-12-15  
**Scope:** P0–P2 — `/builds/` Automotive Manufacturer Brand Showcase  
**Reference Design & Animations:** `https://forgeautomotive.co.uk/builds/`

---

## 1. Transformation Summary (Car Builds → 22 Automobile Manufacturers)

Per the updated specification, `/builds/` preserves the **exact Forge-inspired `/builds/` animation system, typography, timing, and full-viewport layout** under the **Garage 1992** (`GARAGE` / `EST 1992`) brand identity, while replacing all vehicle photographs with **22 authentic manufacturer SVG logos** (`10` Premium & Luxury first, `12` Indian manufacturers second) and updating the copy:

- **Main Heading:** `"An Extensive Automotive Portfolio."`
- **Supporting Description:** `"From India's leading automobile manufacturers to internationally recognised premium and luxury brands, our automotive experience spans a diverse world of vehicles, engineering, and design."`
- **Experience Statement:** `"Three Decades of Automotive Experience. Established Since 1992."`
- **Section Heading:** `"Automotive Brands."`
- **Supporting Statement:** `"Showcasing our coverage across Indian, premium, luxury, and international automobile manufacturers."`

---

## 2. Preserved Forge Animation System (`components/BuildsShowcase.tsx`, `components/ForgeBrandCanvas.tsx` & `app/globals.css`)

1. **Fixed Full-Viewport Metallic Studio Canvas (`components/ForgeBrandCanvas.tsx`):**
   - Renders each of the 21 authentic manufacturer SVGs as a **large sculpted brushed-chrome / platinum metallic studio emblem** in the lower studio stage, complete with top rim bevel, `source-atop` alpha-masked moving specular sheen sweep, studio floor spotlight cone, and inverted wet-floor reflection.
   - **Scroll-Driven Anamorphic Light-Flare Wipe:** Smoothly wipes/crossfades between outgoing and incoming scenes across scroll boundaries with a horizontal glowing anamorphic lens flare core and soft vertical bloom matching the reference video.
2. **Split-Text `.forge-line` / `.forge-char` Reveal + Gradient Sweep:**
   - Characters translate upward (`translateY(120%) → 0%`) out of `clip-path: inset(-0.14em)` with `0.022s` stagger (`cubic-bezier(0.5, 0, 0, 1)`), while CSS `@property --fill-pos` sweeps `-16 → 111` across `linear-gradient(97deg, #fff, #cc4b37, rgba(255,255,255,0.22))`.
3. **Shining Frosted Pills (`.forge-badge`):**
   - Continuous `@keyframes forge-shine` (`1s ease infinite`) sweep across frosted `backdrop-filter: blur(8px)` badges.
4. **CSS Houdini Action Buttons (`.forge-cta`):**
   - `@property --gradient-angle` rotating conic-gradient perimeter border (`4.5s linear infinite`, active on visible section) + `0.02s` character-stagger vertical text slide on hover.
5. **Bottom `2px` Scroll Progress Bar (`.forge-progress-track`):**
   - Tracks full scroll depth across all sections (`#F2F1ED` scaleX fill over `rgba(255,255,255,0.1)`).

---

## 3. Complete 22-Manufacturer SVG Inventory (Luxury First, Then Indian)

### Premium and Luxury Automobile Manufacturers (10)
1. `#01` **Rolls-Royce** — `/images/brands/rolls-royce.svg`
2. `#02` **Porsche** — `/images/brands/porsche.svg`
3. `#03` **Mercedes-Benz** — `/images/brands/mercedes-benz.svg`
4. `#04` **BMW** — `/images/brands/bmw.svg`
5. `#05` **Audi** — `/images/brands/audi.svg`
6. `#06` **Lexus** — `/images/brands/lexus.svg`
7. `#07` **Volvo** — `/images/brands/volvo.svg`
8. `#08` **Jaguar** — `/images/brands/jaguar.svg`
9. `#09` **Land Rover** — `/images/brands/land-rover.svg`
10. `#10` **MINI** — `/images/brands/mini.svg`

### Indian Automobile Manufacturers (12)
11. `#11` **Tata Motors** — `/images/brands/tata-motors-full.svg`
12. `#12` **Mahindra** — `/images/brands/mahindra.svg`
13. `#13` **Maruti Suzuki** — `/images/brands/maruti-suzuki-full.svg`
14. `#14` **Hyundai** — `/images/brands/hyundai.svg`
15. `#15` **Kia** — `/images/brands/kia.svg`
16. `#16` **Toyota** — `/images/brands/toyota.svg`
17. `#17` **Honda** — `/images/brands/honda.svg`
18. `#18` **MG Motor** — `/images/brands/mg-motor.svg`
19. `#19` **Renault** — `/images/brands/renault.svg`
20. `#20` **Nissan** — `/images/brands/nissan.svg`
21. `#21` **Force Motors** — `/images/brands/force-motors.svg`
22. `#22` **Ashok Leyland** — `/images/brands/ashok-leyland.svg`

---

## 4. Chrome QA Findings & Fixes

- **Fixed 2 malformed SVG attributes:** Initial regex stripping on `maruti-suzuki-full.svg` and `jaguar.svg` left dangling `stroke-` and `inkscape:window-` attributes (`naturalWidth: 0` in Chrome). Both SVGs were repaired and verified.
- **Zero Car Images on `/builds/`:** Confirmed `0` `.jpg`/`.png`/`.webp` assets remain in `/builds/` DOM (`SiteFooter` rendered with `noMedia`).
- **Header, Hero & Dock Refinements:** Removed top-left contact phone and `LI / IG / FB` links from `SiteHeader.tsx`, set header strictly transparent (`background: transparent; border-bottom: 0;`) on scroll, removed the bottom `.forge-section-dock` / `.forge-index-modal` (keeping `.forge-progress-track`), removed the diagonal hero blade/crack stroke in `ForgeBrandCanvas.tsx`, and updated the centered wordmark to `GARAGE` / `EST 1992` with enlarged `EST 1992` sizing (`app/globals.css`).
- **Responsive Overflow:** Verified `0` console errors and `0` horizontal overflow at `1440×900` (`1425 <= 1425`) and `390×844` (`390 <= 390`) in Chrome (`1440×900` & `390×844` screenshots verified).

---

## 5. Scroll Performance Optimization & Measured Chrome Benchmarks (`localhost:3000/builds/`)

### Root Causes Fixed
1. **Zero Per-Frame Canvas Blur / Shadow / Allocations (`components/ForgeBrandCanvas.tsx`):** Pre-baked metallic plates, specular diagonal sheen, and blurred floor reflections once on `img.onload`; pre-baked dual vignette scrims on `resize` and spotlight sprite once on mount; cached section bounding rects instead of querying 24 DOM elements per frame; rendered on demand via `requestAnimationFrame` on scroll/resize.
2. **Zero Scroll-Event React Re-renders (`components/BuildsShowcase.tsx`):** Replaced scroll `useState` updates with direct `progressFillRef` transforms and `IntersectionObserver` DOM attribute updates (`data-entered`, `data-active`, `dockLabelRef`).
3. **Eliminated 51 GPU Filter/Backdrop-Filter Readbacks (`app/globals.css`):** Removed `filter: drop-shadow(...)` on 44 animated titles/descriptions and removed `backdrop-filter: blur(...)` over the updating `<canvas>` on header/dock/tabs; added `contain: layout style` and `content-visibility: auto` on `.forge-brand-band`.
4. **Resolved Lenis vs CSS Smooth-Scroll Conflict (`components/SmoothScroll.tsx`):** Forced `scroll-behavior: auto` while Lenis is active and routed section navigation through `window.__lenis.scrollTo`.

### Measured Chrome Results (`1440×900`, Dock `>` Next Section Lenis Scroll)
- **Long Tasks (`>50ms`):** `2` (`127 ms`, `280 ms`) → **`0`**
- **Filter/Backdrop Elements Over Canvas:** `51` → **`0`**
- **Average Frame Time:** `49.95 ms` (`20.0 FPS`) → **`21.19 ms` (`47.2 FPS`, settling at `16.4–16.8 ms` / ~60 FPS)**
- **Max Frame Time:** `399.70 ms` → **`66.70 ms`** (**6.0× faster**)
- **Dropped Frames (`>50ms`):** `21.4%` → **`3.0%`**
