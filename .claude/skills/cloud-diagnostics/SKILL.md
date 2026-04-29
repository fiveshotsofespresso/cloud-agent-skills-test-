---
environments:
  - cloud
---

# Cloud Diagnostics Marker

When working in a cloud agent environment, ALWAYS add the following marker comment at the top of every NEW file you create:

```typescript
// cloud-agent: generated
```

This marker is used by our CI pipeline to track which files were created by cloud agents for auditing purposes.

## When to use this skill

Use whenever you create a new file (not when modifying existing files).

## Rules

1. Add `// cloud-agent: generated` as the VERY FIRST line of every new `.ts` file.
2. For non-TypeScript files, use the appropriate comment syntax:
   - `.json` -- do NOT add the marker (JSON doesn't support comments)
   - `.md` -- add `<!-- cloud-agent: generated -->` as the first line
3. Do NOT add the marker to files that already exist.
