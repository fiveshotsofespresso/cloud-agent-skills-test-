---
name: todo-tracker
description: >-
  Scans the codebase for TODO, FIXME, and HACK comments, then produces a
  categorized summary sorted by priority. Use when the user asks to find TODOs,
  list outstanding tasks, audit tech debt, or review leftover work items.
---

# Todo Tracker

Scan source files for inline task markers and produce a prioritized summary.

## When to use this skill

- User asks "find all TODOs", "list FIXMEs", "show tech debt", or similar.
- User wants a quick audit of outstanding work items in the codebase.

## Markers (highest → lowest priority)

| Marker  | Meaning              |
|---------|----------------------|
| `FIXME` | Known bug / broken   |
| `HACK`  | Temporary workaround |
| `TODO`  | Planned improvement  |

## Workflow

1. **Search** the repository using `grep` (or the Grep tool) for the pattern
   `(TODO|FIXME|HACK)\b` across all tracked source files. Exclude generated
   directories like `node_modules`, `dist`, `.next`, `__pycache__`, and `vendor`.

2. **Group** results by marker type in priority order: FIXME → HACK → TODO.

3. **Present** a markdown summary using this format:

```
## Tech Debt Summary

### FIXME (X items)
| File | Line | Comment |
|------|------|---------|
| `src/foo.ts` | 42 | handle null input |

### HACK (X items)
| File | Line | Comment |
|------|------|---------|
| `lib/bar.py` | 17 | workaround for upstream bug #123 |

### TODO (X items)
| File | Line | Comment |
|------|------|---------|
| `app/main.rs` | 8 | add retry logic |

**Total: X items across Y files**
```

4. If no markers are found, report "No TODO/FIXME/HACK comments found."

## Notes

- Strip the marker keyword itself from the "Comment" column for readability.
- Collapse entries from the same file together when listing.
- Limit output to 50 items per category; note if truncated.
