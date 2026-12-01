# Examples

The [basic.mjs](basic.mjs) example shows the sample greeting output.
The [common.mjs](common.mjs) example shows logging, path helpers, and Snowflake IDs from `@eliware/common`.

> After you create a repository from this template, replace these examples with examples for the derived library.

## Prerequisites

Use Node.js 26 or later in an ESM project.
The `@eliware/library-template` package is not published on npm.
Run the example from the repository root to use the local source.

## Command

Run either command from the repository root:

```sh
node examples/basic.mjs
node examples/common.mjs
```

## Expected result

The basic example prints an informational JSON record, followed by `Hello, Eli!`.
The common example prints JSON log records with redacted name metadata and a decimal Snowflake ID.
