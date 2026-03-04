# Plan: Add a Capitalize Utility

## Goal

Create `src/capitalize.ts` that exports `capitalize(str: string): string` — a function that uppercases the first character of a string and lowercases the rest.

## Tasks

### Task 1: Implement `src/capitalize.ts`

**Agent:** coder

**Description:**
Create `src/capitalize.ts` with the following exported function:

```ts
export function capitalize(str: string): string {
  if (str.length === 0) return str;
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}
```

**Acceptance Criteria:**
- File exists at `src/capitalize.ts`
- `capitalize` is a named export
- `capitalize("hello")` returns `"Hello"`
- `capitalize("WORLD")` returns `"World"`
- `capitalize("")` returns `""`
- Changes must be on a feature branch with a GitHub PR created via `gh pr create`

---

### Task 2: Add tests for `capitalize`

**Agent:** coder

**Depends on:** Task 1

**Description:**
Create a test file (e.g., `src/capitalize.test.ts` or `tests/capitalize.test.ts`) that covers the `capitalize` function. Use whatever test framework is configured in the project (default to Vitest or Jest if none is set up; add minimal config if needed).

Test cases to cover:
- Empty string → `""`
- All lowercase → first letter uppercased, rest unchanged
- All uppercase → first letter uppercased, rest lowercased
- Mixed case → normalized correctly
- Single character → uppercased

**Acceptance Criteria:**
- All test cases pass (`npm test` or equivalent runs green)
- Changes must be on the same feature branch as Task 1 (or a follow-up PR that merges into the Task 1 branch before targeting `main`)

## Dependencies

```
Task 1 (implement capitalize)
  └─> Task 2 (add tests)
```

Task 2 cannot start until Task 1 is merged/available.
