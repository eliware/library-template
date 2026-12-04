# Release Notes

## 17.0.0 — 2026-12-04

### Added

- Add @eliware/common as a runtime dependency with examples for structured, redacted logging, ESM paths, and Snowflake IDs.
- Add injectable logging to the sample greeting with useful debug, info, warning, and error messages.
- Document cleanup methods for consumer applications that use common signal handling.

### Changed

- Upgrade @eliware/test to 17.0.0 and refresh the locked dependencies.
- Set the package version to 17.0.0 and the repository directive version to 17.0.
- Use default exports for source methods and allow only .env.example files.
- Expand template guidance for shared utilities, cross-platform paths, signal handling, and unique IDs.
- Clarify that the template is not currently published and that its workflow can publish matching version tags.
- Document the TypeScript input validation and the cleanup workflow for derived libraries.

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
