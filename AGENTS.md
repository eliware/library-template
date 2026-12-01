# AGENTS.md

## Project

See README.md for the repository purpose, owner, scope, and boundaries.

## Scope and boundaries

Keep repository requirements in specs/directives.yaml.

## Layout

Use README.md and specs/README.md to find maintained files.

## Development

Give each source and test module one cohesive purpose.

## Validation

Use Node.js 26 or later and native ESM for maintained JavaScript modules.
Run npm test for aggregate validation.
Run npm run lint for lint checks.
Run npm run audit for dependency checks.
Run npm run format to format files.
Run npm run format:check to check formatting.

Run npm run typecheck to check the TypeScript declaration.

## Security

Keep credentials, secret values, private data, and runtime state out of Git.

## Changes

Keep each document in the repository that owns its content. Update its nearest index when you add a document.

## Library

Keep `@eliware/common` in every derived library's runtime dependencies.
Pass a structured, redacted `@eliware/common` logger to every library component that logs.
Add useful `DEBUG`, `INFO`, `WARN`, and `ERROR` messages for applicable events.
When ESM code requires file paths, use `path(import.meta, ...)` from `@eliware/common`.
When a library owns resources, expose cleanup methods for consumer applications.
Do not add process signal handlers inside a library.

Let consumer applications call cleanup methods from `registerSignals` in `@eliware/common`.
When code requires unique IDs, use Snowflake IDs from `@eliware/common`.
Use Snowflake IDs by default for new unique IDs.
Keep UUID or auto-increment values only when compatibility requires them.
Keep Snowflake IDs as decimal strings in JavaScript and JSON.

Run focused tests first during development.
Run one test file with `npm test -- tests/path/to/example.test.mjs`.
Run multiple test files with `npm test -- tests/path/to/first.test.mjs tests/path/to/second.test.mjs`.
Prevent repeated full-suite runs during development.
Run the full `npm test` suite for final validation before a commit, milestone, or release.

## npm publication

Run `npm run pack` to check package contents. Follow approved release steps before publication.
