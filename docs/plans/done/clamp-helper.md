---
topic: clamp-helper
status: done
created: 2026-12-10
spec: docs/specs/1-clamp-helper.md
---

## Spec
- Spec file: docs/specs/1-clamp-helper.md (status `approved`)
- AC IDs covered by this cycle: AC1, AC2, AC3, AC4

## Task
Add an exported `clamp(x, min, max)` to `src/math.js`.

## Scope boundary
- IN: `clamp` and its tests
- OUT: changing `add`, new entry points

## Files to create / touch
- src/math.js
- src/__tests__/math.test.js
- docs/specs/1-clamp-helper.md (Verification table, status)

## Interface
`clamp(x, min, max) -> number`; exported from `src/math.js` alongside `add`.

## Dependencies
None.

## RED test list
- AC1: in-range x returned unchanged (incl. boundaries, degenerate range)
  - test file: src/__tests__/math.test.js
  - test name: "AC1: returns x unchanged when inside the range"
  - seams touched: none
  - edge cases: boundaries, min === max
- AC2: out-of-range x returns min or max
  - test name: "AC2: returns min below and max above the range"
- AC3: min > max throws RangeError `min must be <= max`
  - test name: "AC3: throws RangeError when min > max"
- AC4: non-finite args throw TypeError
  - test name: "AC4: throws TypeError for non-finite or non-number arguments"
  - edge cases: NaN, Infinity, string
- Ordering: TypeError check runs before the range check
  - test name: "checks argument types before the min > max range"

## Telemetry
None — this repo has no telemetry stack.

## Open questions / assumptions
- Assumption: when both errors apply (e.g. min > max and NaN), the TypeError check runs first (covered by a test).

## Risks
- None.

## Blast radius / breakage prediction
- **Rating:** `safe`
  - Purely additive export; `add` untouched.
- **Who/what could break:** none.
- **Detection:** the new tests in math.test.js.

## Out-of-scope follow-ups
- None.
