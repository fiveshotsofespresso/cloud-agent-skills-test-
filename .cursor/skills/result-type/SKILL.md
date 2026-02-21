# Use Result Types Instead of Exceptions

This project uses a `Result<T, E>` pattern for error handling. Never throw exceptions for expected error cases. Always return `Result` values.

## When to use this skill

Use when writing or modifying any function that can fail, including file I/O, parsing, validation, network calls, or data transformation.

## The Result type

Import from `src/result.ts`:

```typescript
import { ok, err, type Result } from "./result.js";
```

## Rules

1. Functions that can fail MUST return `Result<T, E>` where `E` is a descriptive error type.
2. NEVER use `try/catch` for control flow. Only use it at the outermost boundary to convert thrown errors into `Result`.
3. Error types MUST be object types with a `code` string literal field and a human-readable `message` field.
4. Use `ok(value)` and `err(error)` constructors, never raw objects.
5. Name error types as `<Domain>Error`, e.g. `ParseError`, `ValidationError`.

## Reference implementation

See `references/result-type.md` for the full Result type implementation.

## Examples

```typescript
// GOOD
type ParseError = { code: "INVALID_JSON" | "MISSING_FIELD"; message: string };

function parseConfig(raw: string): Result<Config, ParseError> {
  const json = JSON.parse(raw); // at boundary, ok to use try/catch wrapper
  if (!json.name) return err({ code: "MISSING_FIELD", message: "name is required" });
  return ok({ name: json.name });
}

// BAD - do not do this
function parseConfig(raw: string): Config {
  const json = JSON.parse(raw);
  if (!json.name) throw new Error("name is required");
  return { name: json.name };
}
```
