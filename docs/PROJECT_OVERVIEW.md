# Project Overview

## What is being reconstructed

A car business portfolio website. It presents a car business (builds and stock)
with a home page, a builds page, a stock page, a contact page, legal pages, and
individual build detail pages.

The rebuild uses new code. It does not copy the reference source code or its
visual assets.

## Reference website

| Item | Value |
|---|---|
| Reference URL (root) | **Not supplied yet** |
| Date of first inspection | Not inspected yet |
| Browser used | Not inspected yet |
| Viewport(s) used | Not inspected yet |

This is a blocker. Discovery cannot start until the reference URL is recorded
here. Do not guess or invent a URL.

## Project scope

In scope:

- The six page categories named in the project instructions:
  `HOME`, `BUILDS`, `STOCK`, `CONTACT`, `LEGAL`, `INDIVIDUAL_BUILDS`.
- Header, navigation, footer and shared layout.
- Layout, typography, colour, spacing, buttons as measured from the reference.
- Interactions and animations that the reference shows.
- Responsive behaviour at the required viewports.
- Placeholder assets and new icons in place of original ones.

Out of scope:

- The reference site's original images, videos, logos, icon fonts and webfonts.
- Backend features the reference does not have (accounts, payments, admin).
- Content that the reference does not publish.
- Search engine optimisation beyond basic metadata.
- Deployment to a live host, unless the user asks for it.

## Excluded assets

Full record in `ASSET_EXCLUSION.md`. Summary:

- Photographs and renders of cars, people, premises.
- Logo and brand marks.
- Illustrations, textures and background patterns.
- Icon fonts and SVG icon sets.
- Webfont files.
- Video and audio.
- Any file downloaded from the reference site.

## Main technical requirements

1. Next.js application with a route per page category.
2. Design tokens taken from measured reference values.
3. Placeholder assets generated for this project only.
4. Accessible markup: semantic landmarks, keyboard order, contrast, alt text.
5. Responsive at every viewport listed in `RESPONSIVENESS.md`.
6. Documentation updated after each phase.

## Acceptance criteria

The project is accepted when all of these are true:

1. Every page in `WEBSITE_INVENTORY.md` has a working local route.
2. Every page matches the reference structure section by section, as recorded in
   its page specification.
3. Every interaction in `INTERACTIONS.md` works and is marked tested.
4. Every viewport in `RESPONSIVENESS.md` has a recorded result.
5. `docs/QA/FUNCTIONAL_TESTS.md` and `docs/QA/VISUAL_REGRESSION.md` hold real,
   executed results — not plans.
6. `ASSET_EXCLUSION.md` confirms, with an audit, that no original asset is used.
7. No open blocker remains in `PROGRESS.md`.
8. `docs/QA/FINAL_QA_REPORT.md` gives a final acceptance status.
