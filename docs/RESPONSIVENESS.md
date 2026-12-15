# Responsiveness

## Required viewports

| Viewport | Width | Tested |
|---|---|---|
| Small phone | 375px | No |
| Large phone | 430px | No |
| Tablet | 768px | No |
| Small laptop | 1024px | No |
| Desktop | 1440px | No |
| Wide desktop | 1920px | No |

If the project instructions name a different set, replace this table and record
the change in `DECISIONS.md`.

## Breakpoint decisions

Not made. Breakpoints will follow the reference's own change points, recorded in
`REVERSE_ENGINEERING.md`, then written here with the reason.

## Verified behaviour per page

Nothing verified yet.

| Page | 375 | 430 | 768 | 1024 | 1440 | 1920 |
|---|---|---|---|---|---|---|
| Home | — | — | — | — | — | — |
| Builds | — | — | — | — | — | — |
| Individual build | — | — | — | — | — | — |
| Stock | — | — | — | — | — | — |
| Contact | — | — | — | — | — | — |
| Legal | — | — | — | — | — | — |

Cell values will become `Pass`, `Pass (bug #N)` or `Fail`.

## Known issues

None recorded.

## Test method

1. Run the dev server.
2. Open the page in a browser.
3. Set the viewport to each width in the table.
4. Check: no horizontal scroll, no overlap, text readable, images not distorted,
   navigation usable, tap targets at least 44px.
5. Record the result here and in `docs/QA/RESPONSIVE_TESTS.md`.
