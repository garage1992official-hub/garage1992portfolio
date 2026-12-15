# Responsive Tests

Status: **Not run.** The application does not exist yet.

## Test cases

| ID | Page | Viewport | Check | Result | Bug |
|---|---|---|---|---|---|
| RT-001 | Home | 375px | No horizontal scroll | Not run | — |
| RT-002 | Home | 768px | No overlap of header items | Not run | — |
| RT-003 | Home | 1440px | Container width matches reference | Not run | — |
| RT-004 | Builds | 375px | Grid shows the reference column count | Not run | — |
| RT-005 | Builds | 1440px | Grid shows the reference column count | Not run | — |
| RT-006 | Individual build | 375px | Gallery usable | Not run | — |
| RT-007 | Stock | 768px | Cards do not overflow | Not run | — |
| RT-008 | Contact | 375px | Form fields full width, labels visible | Not run | — |
| RT-009 | Legal | 375px | Text readable, column fits | Not run | — |
| RT-010 | All | 1920px | Content does not stretch past container | Not run | — |

## Result key

`Pass` / `Fail` / `Blocked` / `Not run`.

## Adding cases

Add one case per page and viewport pair, plus a case for every check that failed
before. Record the browser and date with each run.
