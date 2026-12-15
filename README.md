# Garage 1992 (`GARAGE · EST 1992`)

Official digital portfolio for **Garage 1992** — a founder-led pre-owned automobile business established in 1992 by **Khader Maideen M**, focused on everyday passenger cars, executive sedans, luxury vehicles, and family SUVs.

## Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Styling:** Custom editorial CSS design system (`Instrument Serif` + `Inter`)
- **Scrolling & Motion:** Lenis smooth scroll + Canvas 2D studio brand stage (`ForgeBrandCanvas`)
- **Forms & Validation:** React Hook Form + Zod

## Routes

| Route | Description |
|---|---|
| `/` | Homepage portfolio (Hero, Our Legacy, Explore Our Brands spotlight, What We Do, Why Choose Us, 1992–Today Journey, Customer Trust, Contact CTA) |
| `/builds/` | Interactive 22-manufacturer SVG brand showcase (`10` Premium & Luxury first, `12` Indian manufacturers second) |
| `/about/` | Founder feature (`Khader Maideen M`), Our Story, Philosophy, Vision, and Mission |
| `/what-we-do/` | Pre-Owned Automobile Sales, Premium & Luxury Automobiles, Customer Assistance, and 4 vehicle categories |
| `/experience/` | Automotive industry timeline from `1992` to `Today` |
| `/contact/` | Direct contact directory and validated 5-field enquiry form |

## Brand Assets

- Standalone header wordmark logos (`GARAGE` / `EST 1992`): `public/logo/`
- Official manufacturer SVGs: `public/images/brands/`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build & Gmail Setup

To deliver `/contact/` enquiries directly to `garage1992official@gmail.com` via Gmail SMTP, copy `.env.example` to `.env.local` (or set in your hosting dashboard) and add a Google Account App Password for `GMAIL_APP_PASSWORD`. Without `GMAIL_APP_PASSWORD`, the form safely prepares a pre-filled email draft via `mailto:garage1992official@gmail.com`.

```bash
npx tsc --noEmit
npm run build
npm start
```
