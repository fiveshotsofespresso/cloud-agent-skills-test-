# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

### Changed
- Refactored `parseUserConfig` to return `Result<UserConfig, ConfigError>` instead of throwing exceptions

### Added
- `src/validator.ts` module with `validateEmail` function using the Result pattern
- Tests for `parseUserConfig` in `src/config.test.ts`
- Tests for `validateEmail` in `src/validator.test.ts`
- `@types/node` dev dependency for Node.js built-in module type declarations
