<!-- cloud-agent: generated -->
# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

### Changed
- Refactored `parseUserConfig` in `src/config.ts` to return `Result<UserConfig, ParseError>` instead of throwing exceptions
- Updated `src/index.ts` to handle the new `Result` return type from `parseUserConfig`

### Added
- New `src/validator.ts` module with `validateEmail` function using the `Result` pattern
- Test suite `src/config.test.ts` for `parseUserConfig` (11 tests)
- Test suite `src/validator.test.ts` for `validateEmail` (9 tests)
