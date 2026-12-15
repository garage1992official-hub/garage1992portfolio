# Architecture

Status: **design not started.** No application exists. This file defines the
intended structure and will be corrected as the code is written.

## Application framework

Next.js with the App Router (see DEC-003). Not scaffolded yet.

## Planned route structure

| Route | File | Page |
|---|---|---|
| `/` | `app/page.tsx` | Home |
| `/builds` | `app/builds/page.tsx` | Builds listing |
| `/builds/[slug]` | `app/builds/[slug]/page.tsx` | Individual build |
| `/stock` | `app/stock/page.tsx` | Stock listing |
| `/contact` | `app/contact/page.tsx` | Contact |
| `/legal` | `app/legal/page.tsx` | Legal |

Routes may change after discovery. Any change is recorded in `DECISIONS.md` and in
`WEBSITE_INVENTORY.md`.

## Planned component hierarchy

```
RootLayout
├── SiteHeader (nav)
├── page content
│   └── sections specific to the page
└── SiteFooter
```

The real hierarchy is written in `COMPONENT_INVENTORY.md` once built.

## Server and client components

Default: every component is a server component. A component becomes a client
component only when it needs state, effects, or browser events. Each such
component is listed in `COMPONENT_INVENTORY.md` with the reason.

## Animation architecture

Not chosen. Pending measured reference behaviour.

## Data organisation

Build data and stock data will live in a plain data module (for example
`data/builds.ts`) until a real content source is requested. Each build needs:
slug, title, summary, spec fields found on the reference, and placeholder image
slots.

## Styling approach

Not chosen. Pending DEC-004 follow-up.

## Dependencies

None installed. Planned: Next.js, React, TypeScript. Nothing else without a
recorded decision.

## Technical constraints

1. No original asset may be used. Every image is a placeholder or a new icon.
2. No webfont file from the reference.
3. Documentation must match the code at all times.
