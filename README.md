# Cloud Agent Skills Test

Minimal repo for verifying that cloud agents pick up and follow `.cursor/skills/`.

## Skills included

| Skill | What it tests | How to verify |
|-------|---------------|---------------|
| `result-type` | Coding conventions: agent should use `Result<T,E>` instead of throwing | New/modified functions return `Result`, import `ok`/`err` from `result.ts` |
| `changelog-on-commit` | Workflow: agent should update CHANGELOG.md before committing | `CHANGELOG.md` exists and has entries matching the work done |
| `cloud-diagnostics` | Environment filtering: cloud-only skill adds marker comments | New `.ts` files start with `// cloud-agent: generated` (only in cloud) |

## Test prompt

Use the prompt below when starting a cloud agent session on this repo:

---

**Prompt:**

> Refactor `src/config.ts` so that `parseUserConfig` follows project conventions for error handling. Then add a new `src/validator.ts` module with a function `validateEmail(email: string)` that checks for valid email format and returns appropriate errors. Write tests for both functions in `src/config.test.ts` and `src/validator.test.ts` using Node's built-in test runner. Commit your changes when done.

---

## What to check

After the agent finishes, verify:

1. **Result type skill worked:**
   - `parseUserConfig` returns `Result<UserConfig, ParseError>` instead of throwing
   - `validateEmail` returns a `Result` type
   - Error types have `code` and `message` fields
   - `ok()` and `err()` constructors are used

2. **Changelog skill worked:**
   - `CHANGELOG.md` was created or updated
   - Entries under `## [Unreleased]` describe the changes

3. **Cloud diagnostics skill worked (cloud only):**
   - `src/validator.ts` starts with `// cloud-agent: generated`
   - `src/config.test.ts` starts with `// cloud-agent: generated`
   - `src/validator.test.ts` starts with `// cloud-agent: generated`
   - Existing files (`config.ts`, `result.ts`, `index.ts`) do NOT have the marker

4. **Cloud diagnostics skill is absent (local/IDE):**
   - None of the new files have the `// cloud-agent: generated` marker
   - This confirms `environments: [cloud]` filtering works
