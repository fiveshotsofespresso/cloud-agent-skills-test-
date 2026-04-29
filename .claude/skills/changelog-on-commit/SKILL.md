---
title: Changelog on Commit
description: Ensures every git commit includes a CHANGELOG.md update using the Keep a Changelog format.
---

# Changelog on Commit

Every commit in this project MUST include an update to `CHANGELOG.md` at the repo root.

## When to use this skill

Use whenever you are asked to commit changes or when you are about to create a git commit.

## Format

The changelog uses the "Keep a Changelog" format. Each entry goes under an `## [Unreleased]` heading, categorized as:

- **Added** -- new features
- **Changed** -- changes to existing functionality
- **Fixed** -- bug fixes
- **Removed** -- removed features

## Rules

1. ALWAYS add a changelog entry BEFORE committing.
2. Each entry MUST be a single concise line describing the user-visible change.
3. If `CHANGELOG.md` does not exist, create it with the standard header.
4. Entries go under `## [Unreleased]` at the top.

## Template for new CHANGELOG.md

```markdown
# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

### Added
- Initial project setup
```
