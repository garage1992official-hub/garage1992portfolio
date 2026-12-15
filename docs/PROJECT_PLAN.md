# Project Plan

Each phase lists its objective, tasks, dependencies, expected output, completion
criteria and current status. Status values: Pending, In Progress, Complete,
Blocked.

---

## Phase 0 — Skill initialisation and documentation system

- **Objective:** Set up the documentation system and the working rules.
- **Tasks:** Create `docs/` structure; create every required Markdown file;
  define status conventions.
- **Dependencies:** None.
- **Expected output:** The full `docs/` tree, populated with honest baseline
  content.
- **Completion criteria:** Every required file exists and states real status.
- **Status:** **Complete** (2026-12-13).

---

## Phase 1 — Website discovery

- **Objective:** Collect every reference URL and page category.
- **Tasks:** Get the reference URL; open the site; list every navigation link and
  page; record external links; record the sitemap if one exists; screenshot each
  page for reference only (never for reuse).
- **Dependencies:** Phase 0; reference URL from the user.
- **Expected output:** `WEBSITE_INVENTORY.md` fully populated.
- **Completion criteria:** Every page has a reference URL, a planned local route
  and a category.
- **Status:** **Blocked** — reference URL not supplied.

---

## Phase 2 — Reverse engineering

- **Objective:** Measure the reference and record verified facts.
- **Tasks:** Inspect DOM and computed styles per page; measure header, hero,
  sections, grids, containers; record typography, colours, spacing; record hover
  states, animations, scroll behaviour; compare viewports; separate verified
  observations from assumptions.
- **Dependencies:** Phase 1.
- **Expected output:** `REVERSE_ENGINEERING.md`, updated page specifications,
  `DESIGN_SYSTEM.md`.
- **Completion criteria:** Every page has measured values with a stated method.
- **Status:** Pending.

---

## Phase 3 — Architecture

- **Objective:** Decide the application structure before writing pages.
- **Tasks:** Choose styling and animation approach; define routes, component
  hierarchy, server/client boundary; record decisions.
- **Dependencies:** Phase 2.
- **Expected output:** `ARCHITECTURE.md`, `DECISIONS.md`,
  `COMPONENT_INVENTORY.md`.
- **Completion criteria:** Every component has a file path and purpose; every
  major decision has an entry with a reason.
- **Status:** Pending.

---

## Phase 4 — Implementation

- **Objective:** Build the pages and components.
- **Tasks:** Scaffold Next.js; add tokens; build shell (header, nav, footer);
  build each page; add placeholder assets; implement interactions.
- **Dependencies:** Phase 3.
- **Expected output:** Working application with all routes.
- **Completion criteria:** Every route renders; page specs and component
  inventory updated; `CHANGELOG.md` current.
- **Status:** Pending.

---

## Phase 5 — Responsive implementation and QA

- **Objective:** Match the reference at every required viewport.
- **Tasks:** Implement breakpoints; test each viewport; record results and
  defects.
- **Dependencies:** Phase 4.
- **Expected output:** `RESPONSIVENESS.md` and `QA/RESPONSIVE_TESTS.md` with real
  results.
- **Completion criteria:** Every viewport has a pass or a logged defect.
- **Status:** Pending.

---

## Phase 6 — Functional QA

- **Objective:** Verify interactions, navigation and accessibility.
- **Tasks:** Test every interaction; test keyboard order; check contrast; log
  bugs; fix and retest.
- **Dependencies:** Phase 4.
- **Expected output:** `QA/FUNCTIONAL_TESTS.md`, `QA/BUG_TRACKER.md`.
- **Completion criteria:** No open high-severity bug.
- **Status:** Pending.

---

## Phase 7 — Final verification

- **Objective:** Prove the project meets the acceptance criteria.
- **Tasks:** Visual comparison; documentation audit; confirm asset exclusion;
  write the final report.
- **Dependencies:** Phases 5 and 6.
- **Expected output:** `QA/FINAL_QA_REPORT.md`.
- **Completion criteria:** Every acceptance criterion in `PROJECT_OVERVIEW.md` is
  met and verified.
- **Status:** Pending.
