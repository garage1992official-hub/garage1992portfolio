# Asset Exclusion

This file confirms that no original visual asset from the reference site is
reused in this project.

## Excluded asset categories

| Category | Excluded |
|---|---|
| Photographs of cars, people, premises | Yes |
| Logo and brand marks | Yes |
| Illustrations and graphics | Yes |
| Textures and background patterns | Yes |
| Icon fonts and SVG icon sets | Yes |
| Webfont files | Yes |
| Video and audio | Yes |
| Any file downloaded from the reference site | Yes |

## Placeholder strategy

- **Images:** a generated placeholder or a neutral block with a fixed aspect
  ratio that matches the reference slot. Each placeholder is created for this
  project.
- **Icons:** a free icon set with a recorded licence, or inline SVG drawn for this
  project. The licence is recorded below.
- **Logo:** a new text wordmark set in our own font. No traced or copied mark.
- **Fonts:** a free font from a public source, with the licence recorded below.

## Replacement records

| Original asset | Replacement | Source and licence | Added |
|---|---|---|---|
| Original reference build photos | 13 bespoke AI-generated studio/editorial concept images (`public/images/builds/fa001-2.jpg`, `fa002-2.jpg`, `fa005-1.jpg`, `fa005-2.jpg`, `fa006-2.jpg`, `fa007-1.jpg`, `fa007-2.jpg`, `fa008-1.jpg`, `fa008-2.jpg`, `fa009-1.jpg`, `fa009-2.jpg`, `fa010-1.jpg`, `fa010-2.jpg`) | Generated specifically for this project via Antigravity `image-generator` (marked as concept studio visuals, not real customer photographs) | 2026-12-15 |
| Favicon | `app/icon.svg` | Custom geometric SVG drawn for this project | 2026-12-15 |

## Asset audit

| Date | Scope | Result |
|---|---|---|
| 2026-12-13 | Repository before any code | No assets present. Nothing to audit. |
| 2026-12-15 | `public/images/builds/` and `app/icon.svg` | 13 AI-generated bespoke studio `.jpg` files + 1 original SVG icon. Zero remote URLs or assets from `forgeautomotive.co.uk`. |

## Audit method (for the final audit)

1. List every file under `public/` and every imported image.
2. Confirm each file was made for this project or comes from a recorded free
   source.
3. Search the code for remote image URLs that point at the reference site.
4. Record the result in the table above and in `docs/QA/FINAL_QA_REPORT.md`.
