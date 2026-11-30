---
topic: clamp-helper
status: approved
created: 2026-11-30
spec: docs/specs/1-clamp-helper.md
---

## Spec
- Spec file: docs/specs/1-clamp-helper.md (status `approved`)
- AC IDs covered by this cycle: AC1, AC2, AC3, AC4

## Task
Add an exported `clamp(x, min, max)` helper to `src/math.js`.

## Scope boundary
- IN: `clamp` and its tests
- OUT: changing `add`, new entry points, non-number clamping

## Files to create / touch
- src/math.js
- src/__tests__/math.test.js
- docs/specs/1-clamp-helper.md (Verification table, status)

## Interface
`clamp(x: number, min: number, max: number): number`; exported from `src/math.js`.

## Dependencies
None.

## RED test list
- AC1: in-range x returned unchanged (including boundaries and min === max)
  - test file: src/__tests__/math.test.js
  - test name: "AC1: returns x unchanged when inside [min, max]"
  - seams touched: none
  - edge cases: boundaries, degenerate range
- AC2: below min returns min, above max returns max
  - test name: "AC2: returns min when x is below min" / "AC2: returns max when x is above max"
- AC3: min > max throws RangeError `min must be <= max`
  - test name: "AC3: throws RangeError when min > max"
- AC4: non-finite or non-number args throw TypeError `x, min and max must be finite numbers`
  - test name: "AC4: throws TypeError for non-finite or non-number arguments"
  - edge cases: NaN, Infinity, string, each argument position

## Telemetry
None — this repo has no telemetry stack.

## Open questions / assumptions
- Assumption: when min > max and an argument is also invalid, the TypeError check comes first.

## Risks
- None significant.

## Blast radius / breakage prediction
- **Rating:** `safe`
  - Purely additive export; `add` untouched.
- **Who/what could break:** none.
- **Detection:** the new tests in `src/__tests__/math.test.js`; the existing `add` tests.

## Out-of-scope follow-ups
- None.
