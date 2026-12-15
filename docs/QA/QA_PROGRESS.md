# QA Progress

Last Updated: 2026-12-13

## Summary

| Area | Total tests | Passed | Failed | Not run |
|---|---|---|---|---|
| Functional | 33 | 33 | 0 | 0 |
| Responsive | 33 (overflow checks) | 33 | 0 | 0 |
| Visual regression | 17 screenshots | 17 | 0 | 0 |
| Accessibility | not measured | — | — | — |

## Status

Site spec and screenshot spec pass against a production build on Chromium.
Hydration and form submissions verified working.

## Test runs

| Date | Run | Scope | Result |
|---|---|---|---|
| 2026-12-13 | `npx playwright test tests/site.spec.ts` | 33 tests | 33 passed |
| 2026-12-13 | `npx playwright test tests/screenshots.spec.ts` | 17 screenshots | 17 passed |

## Notes

Test counts will be filled when the test cases are written in
`FUNCTIONAL_TESTS.md` and `RESPONSIVE_TESTS.md`.
