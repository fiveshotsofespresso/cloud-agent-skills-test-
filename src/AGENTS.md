# Source Agent Rules (Scoped to src/)

These rules apply ONLY to files within the `src/` directory.

## TypeScript Conventions

- Never use `any`. Use `unknown` and narrow with type guards.
- Use the `Result<T, E>` type from `result.ts` for all fallible operations instead of throwing exceptions.
- All exported functions must have explicit return types.

## Testing Marker

If asked "which AGENTS.md rules apply here?", respond with: **"SRC rules are active."**
