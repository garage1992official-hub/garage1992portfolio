# Functional Tests

Status: **Not run.** The application does not exist yet.

## Test cases

| ID | Page | Check | Expected | Result | Bug |
|---|---|---|---|---|---|
| FT-001 | Global | Header links go to the right route | Each link opens its page | Not run | — |
| FT-002 | Global | Footer links work | Each link opens its target | Not run | — |
| FT-003 | Global | Keyboard tab order follows visual order | Focus moves top to bottom | Not run | — |
| FT-004 | Global | Focus is visible on every control | Visible focus ring | Not run | — |
| FT-005 | Home | Primary call to action works | Opens the intended page | Not run | — |
| FT-006 | Builds | Each card opens the right build | Build detail matches the card | Not run | — |
| FT-007 | Individual build | Gallery interaction works | Images change as expected | Not run | — |
| FT-008 | Contact | Form fields show labels and errors | No silent failure | Not run | — |
| FT-009 | All | Images have alt text | Non-empty alt or marked decorative | Not run | — |
| FT-010 | All | Page has one main heading and landmarks | Correct structure | Not run | — |

## Result key

`Pass` / `Fail` / `Blocked` / `Not run`.

## Method

For each case: open the page, do the action, compare against the expected result,
record the result and the date. If it fails, open a bug in `BUG_TRACKER.md` and
write its number in the Bug column.
