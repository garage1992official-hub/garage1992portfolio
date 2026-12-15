# Reverse Engineering

Findings from browser inspection of the reference site.

## Rule

Every value in this file is either:

- **[Verified]** — I read it from the live page with the stated method, or
- **[Assumption]** — a guess, clearly marked, not yet checked.

No value is written without one of these two tags. Nothing here is verified yet.

## Inspection method (to use in Phase 1)

1. Open the page in a desktop browser at 1440px wide.
2. Read the DOM for structure: landmarks, section order, heading levels.
3. Read computed styles for type, colour, spacing, borders, radius.
4. Measure the container width and the grid columns with a ruler overlay or the
   layout inspector.
5. Note hover and focus states by comparing before and after.
6. Note scroll behaviour by scrolling slowly and recording what changes.
7. Repeat at 768px and 375px, then note the differences.

## Findings

| Topic | Status | Value |
|---|---|---|
| Header height | Not inspected | — |
| Header sticky/fixed behaviour | Not inspected | — |
| Hero dimensions | Not inspected | — |
| Section structures | Not inspected | — |
| Typography (families, sizes, weights) | Not inspected | — |
| Colour palette | Not inspected | — |
| Layout widths and margins | Not inspected | — |
| Grid configurations | Not inspected | — |
| Scroll behaviour | Not inspected | — |
| Navigation behaviour | Not inspected | — |
| Animations | Not inspected | — |
| Hover states | Not inspected | — |
| Responsive differences | Not inspected | — |

## Open questions for discovery

- Is the reference one page with anchors, or separate pages?
- Is there a build detail template, and what data does one build carry?
- Is stock a separate page or part of builds?
- Are the images user content or stock photography?
- Is the contact page a form or a set of details?
