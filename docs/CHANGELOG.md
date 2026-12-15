# Changelog

Project changes in reverse date order. Only meaningful changes are recorded.

## [2026-12-13]

### Added
- The `docs/` documentation system: `README.md`, `PROJECT_OVERVIEW.md`,
  `PROJECT_PLAN.md`, `PROGRESS.md`, `CHANGELOG.md`, `DECISIONS.md`,
  `WEBSITE_INVENTORY.md`, `REVERSE_ENGINEERING.md`, `DESIGN_SYSTEM.md`,
  `ARCHITECTURE.md`, `COMPONENT_INVENTORY.md`, `RESPONSIVENESS.md`,
  `INTERACTIONS.md`, `ASSET_EXCLUSION.md`, `DEPLOYMENT.md`.
- Six page specifications under `docs/PAGE_SPECIFICATIONS/`.
- Seven QA files under `docs/QA/`.

### Changed
- Nothing yet.

### Fixed
- Nothing yet.

### Removed
- Nothing yet.

### Testing
- No tests run. There is no application code to test.

## 2026-12-13 — QA pass
### Fixed
- Client hydration flag now sets after mount; navigation menu and form interactions work.
- Nav aria-current now matches routes regardless of trailing slash.
- Contact form accepts an empty Preferred Site (optional field).
### Testing
- `npx playwright test tests/site.spec.ts`: 33 passed.
- `npx playwright test tests/screenshots.spec.ts`: 17 screenshots captured.
