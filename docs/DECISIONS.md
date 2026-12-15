# Decisions

Every important technical or architectural decision goes here. We do not change
an accepted decision silently; we add a new entry that supersedes it.

---

## DEC-001 — Documentation first, in Markdown, under `docs/`

- **Date:** 2026-12-13
- **Context:** The project instructions make documentation a core requirement.
- **Problem:** Where does documentation live, and when is it written?
- **Options:**
  1. One big README.
  2. A `docs/` tree with one file per concern, updated continuously.
  3. Documentation after the build.
- **Selected:** Option 2.
- **Reason:** One file per concern keeps each document accurate and reviewable,
  and lets us update only the part that changed.
- **Trade-offs:** More files to keep in sync.
- **Consequences:** Every phase must update the matching files before the phase
  counts as complete.

---

## DEC-002 — Record status honestly; no invented measurements

- **Date:** 2026-12-13
- **Context:** The project starts with no reference URL and no code.
- **Problem:** Blank sections look unfinished, but filled sections with guesses
  would be false.
- **Options:**
  1. Fill sections with plausible values now.
  2. Leave sections empty with an explicit "not inspected yet" marker.
- **Selected:** Option 2.
- **Reason:** A wrong measurement is worse than a missing one; it would be copied
  into code.
- **Trade-offs:** Some documents look sparse until discovery starts.
- **Consequences:** Empty values mean "unknown". They are never an estimate.

---

## DEC-003 — Next.js with the App Router as the target stack

- **Date:** 2026-12-13
- **Context:** The project instructions name Next.js architecture explicitly.
- **Problem:** Which framework and router?
- **Options:**
  1. Next.js App Router.
  2. Next.js Pages Router.
  3. A static site generator.
- **Selected:** Option 1.
- **Reason:** The instructions define Next.js architecture; the App Router is the
  current default and gives per-route layouts, which this multi-page site needs.
- **Trade-offs:** Server/client boundaries must be decided per component.
- **Consequences:** `ARCHITECTURE.md` must list every client component.

---

## DEC-004 — Styling and animation approach deferred to Phase 3

- **Date:** 2026-12-13
- **Context:** The choice depends on measured findings from the reference.
- **Problem:** Pick a styling and animation library before we know what the
  reference does.
- **Options:**
  1. Choose now.
  2. Choose after reverse engineering.
- **Selected:** Option 2.
- **Reason:** A scroll-driven site and a static site need different tools. The
  measurement comes first.
- **Trade-offs:** Scaffolding waits until Phase 3.
- **Consequences:** Record the choice here as DEC-005 or later.
