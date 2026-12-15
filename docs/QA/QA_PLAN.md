# QA Plan

## Scope

Every page route, every interaction, every required viewport, and the asset
exclusion rule.

## Test layers

| Layer | What it checks | File |
|---|---|---|
| Functional | Routes, links, forms, interactions, keyboard order | `FUNCTIONAL_TESTS.md` |
| Responsive | Layout at each required viewport | `RESPONSIVE_TESTS.md` |
| Visual regression | Structure and spacing against the reference | `VISUAL_REGRESSION.md` |
| Asset exclusion | No original asset is used | `../ASSET_EXCLUSION.md` |

## Severity scale

| Level | Meaning |
|---|---|
| Critical | A page does not load, or a main action fails. |
| High | Wrong structure, broken layout, or an inaccessible control. |
| Medium | Visible spacing, type or colour mismatch. |
| Low | Minor polish difference. |

## Entry criteria

QA starts only when all routes render on the dev server.

## Exit criteria

- No open Critical or High bug.
- Every viewport has a recorded result.
- Every interaction is marked tested.
- Asset audit passes.

## Test data

Builds and stock items use data made for this project. No real customer data.

## Environment

- Method: local dev server, desktop browser.
- Browsers: to be recorded per test.
- Results: recorded per run with a date.

## Status

Not started. There is no application.
