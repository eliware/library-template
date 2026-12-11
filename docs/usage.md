# Usage

This template demonstrates a small native ESM library with `@eliware/common` utilities. Native ESM uses JavaScript `import` and `export` statements.

> After you create a repository from this template, replace this document with usage instructions for the derived library.

## Requirements

Use Node.js 26 or later to run the sample and validate this repository.
Use an ESM project to import the sample API.

## Create a derived library

1. Create a repository from this template.
2. Set the package name, description, keywords, repository URL, homepage, issue URL, author, and license in `package.json`.
3. Set the package version to the first version for the derived library.
4. Set `private` to `true` when the package must not publish to npm.
5. Set `private` to `false` and set the correct `publishConfig.access` value when you publish to npm.
6. Replace the sample source, type declarations, examples, tests, and documentation.
7. Update `main`, `types`, `exports`, and `files` to match the derived library.
8. Remove or adapt `.github/workflows/npm.yaml` when the derived library does not publish to npm.
9. Run the validation commands before you share or publish the derived library.

Keep `@eliware/common` in the derived library's runtime dependencies.

The package name `@eliware/library-template` is not available from npm. Do not use it as an installable package name.

## Run the sample

Run this command from the repository root:

```sh
node examples/basic.mjs
```

The command prints:

```text
{"level":"info","message":"Greeting created","characterCount":11}
Hello, Eli!
```

The example calls `createGreeting` with the name `Eli`.
Read the [API reference](api.md) for details about this function.

Run `node examples/common.mjs` to see JSON logging and text redaction with `@eliware/common`.

## Use shared utilities

Keep `@eliware/common` as a runtime dependency in every derived library.
If the derived package does not list this dependency, run `npm install @eliware/common` from its root.
Pass a structured, redacted logger from `@eliware/common` to every library component that logs.
Add useful `DEBUG`, `INFO`, `WARN`, and `ERROR` messages for applicable events.

```js
import { createLogger, redactText } from "@eliware/common";

const logger = createLogger({ format: "json" });
logger.info("Example value", { value: redactText("token=example-token") });
```

When ESM code requires file paths, use `path(import.meta, ...)` from `@eliware/common`.
Use common Snowflake IDs when code requires unique IDs.
Use Snowflake IDs by default for new unique IDs.
Keep UUID or auto-increment values only when compatibility requires them.
Keep Snowflake IDs as decimal strings in JavaScript and JSON.
Read the [`@eliware/common` API reference](https://github.com/eliware/common/blob/main/docs/api.md) for all exports.

## Support application shutdown

Do not add process signal handlers inside a library.
Expose cleanup methods so consumer applications can manage library resources.
Let the consumer application call cleanup methods from `registerSignals` in `@eliware/common`.

```js
import { registerSignals } from "@eliware/common";

const service = createService({ logger });
registerSignals({ log: logger, shutdownHook: () => service.close() });
```

## Import a published derived library

Publish the derived package before you install it from npm.

```sh
npm install @your-scope/your-library
```

Replace `@your-scope/your-library` with the package name in the derived library's `package.json`.
Import documented exports from the package root:

```js
import { createGreeting } from "@your-scope/your-library";

console.log(createGreeting("Eli"));
```

This example works after the derived package exports `createGreeting` from its package root.
Change the example when the derived library uses a different API.

## Validate the library

Run these commands from the repository root:

```sh
npm ci
npm test
npm run typecheck
npm run pack
```

`npm ci` installs the locked dependencies.
`npm test` runs aggregate repository checks.
`npm run typecheck` checks the TypeScript declaration.
`npm run pack` checks the files that npm includes in a package.

## Publish to npm

The npm workflow starts when you push a tag that matches `vMAJOR.MINOR.PATCH`.
The workflow runs `npm test` and checks that the tag matches the version in `package.json`.
After those checks pass, the workflow runs `npm publish --provenance`.

Configure npm trusted publishing for the derived GitHub repository and workflow before you push a release tag.
Complete the approved release steps before you publish a tag.
Remove or adapt the npm workflow when the derived library does not publish to npm.

## Troubleshoot installation

If npm reports `E404`, check the package name, registry, publication status, and access settings.
The template package is not currently published. Its npm workflow can pass validation but fail publication with `E404`.
Install a derived package only after its owner publishes it.

If Node.js cannot resolve an import, check the installed package name and the `exports` field.
Read the [API reference](api.md) to confirm the package root export.
