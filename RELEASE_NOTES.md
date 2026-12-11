# Release Notes

## 18.0.0 — 2026-12-11

### Changed

- Upgrade `@eliware/test` to 18.0.0 and refresh locked dependencies.
- Set the package version to 18.0.0 and the repository directive version to 18.0.
- Clarify the template's unpublished status and npm workflow behavior.

## 17.0.1 — 2026-12-04

### Changed

- Upgrade `@eliware/common` to 17.0.0 and set the package version to 17.0.1.
- Refresh the package lock for the updated runtime dependency.
- Show how derived libraries can install `@eliware/common` as a runtime dependency.

## 17.0.0 — 2026-12-04

### Added

- Add `@eliware/common` as a runtime dependency and include an example for structured logging, redaction, paths, and Snowflake IDs.
- Add injectable structured logging to `createGreeting` with redacted name metadata and useful level-specific messages.
- Document a consumer shutdown pattern that calls library cleanup from `registerSignals`.

### Changed

- Upgrade `@eliware/test` to 17.0.0, refresh locked dependencies, and set package and directive versions to 17.0.0 and 17.0.
- Align package metadata and the README description with shared common utilities.
- Use default exports for source methods and add focused test commands for maintainers.
- Expand template and maintainer guidance for common utilities, logging, paths, Snowflake IDs, and consumer cleanup.
- Update the API and TypeScript declaration to describe logger options and validate unknown name inputs.
- Clarify that the template package is not currently published and describe the matching-tag publication workflow.
- Git ignores all `.env` files except `.env.example`, as the updated guides and examples describe.

## 15.0.1 — 2026-10-26

### Changed

- Upgrade `@eliware/test` to 15.0.1 and refresh the locked dependencies.

## 15.0.0 — 2026-10-22

### Added

- Show the whitespace-preservation result in the `createGreeting` API example.

### Changed

- Set the package version to 15.0.0 and the repository directive version to 15.0.
- Upgrade `@eliware/test` to v15 and refresh transitive dependency versions.
- Remove README content that conventions do not require and add the typecheck command to AGENTS.md.

## 14.0.0 — 2026-10-20

### Changed

- Align package metadata and repository directives with Eliware Test v14 conventions.
- Complete required AGENTS.md guidance for repository scope, layout, development, safeguards, changes, library work, and npm publication.
- Upgrade `@eliware/test` to 14.0.0 and refresh the locked dependencies.
- Expand the usage guide with derived-library setup, validation, npm publishing, and troubleshooting steps.
- Document the sample API default, return value, string handling, and TypeScript declaration.
- State that the template package is not published and that derived projects must replace template documentation and examples.
- Remove unsupported secret-store guidance from README.md and clarify the specifications link.

## 13.0.0 — 2026-10-19

### Added

- Add a focused module for the basic example and a test for its output.
- Add documentation that tells users to replace template content after they create a repository.
- Add focused test guidance for library maintainers.
- Add an API reference for the sample function, return values, and TypeScript declaration.
- Add usage guidance for the local example and a derived library after publication.
- Add troubleshooting guidance for unpublished packages and unresolved imports.
- Complete the README sections for features, troubleshooting, and safe handling of credentials.

### Changed

- Set the package version to 13.0.0 and align its description with the repository map.
- Align repository documentation and specifications with v13 conventions and current language rules.
- Clarify that the template package is not available from npm and document its derived-package workflow.
- Remove README.md and AGENTS.md text that repository conventions do not require.
- Document package file paths, numeric version rules, release tags, and package checks.
- Add package.json to the published package contents.
- Update npm dependencies and upgrade @eliware/test to version 13.
- Refresh locked versions of browserslist, napi-postinstall, and oxlint.
- Change the deployment command to use `git pull`.
- Update CI to use checkout v7 and fetch the full Git history.
- Replace the prior publication workflow with the canonical npm workflow.
- Update the basic example to use its focused source module.

## 12.0.0 — 2026-10-12

### Changed

- Align package metadata, documentation, and validation with v12 conventions.
- Update npm publication and validation workflows.
- Document the sample API, declarations, examples, package contents, and release steps.

## 11.0.0 — 2026-10-03

### Changed

- Align repository metadata, documentation, specifications, and workflows with the v11 conventions.
