# API reference

This template exports one function from its package root: `createGreeting`.
Its `@eliware/common` runtime dependency provides shared utilities for derived libraries.

> After you create a repository from this template, replace this reference with accurate API documentation for the derived library.

## `createGreeting`

```ts
createGreeting(name?: unknown, options?: CreateGreetingOptions): string
```

Create a greeting for a name.

| Input     | Type                    | Required | Description                                 |
| --------- | ----------------------- | -------- | ------------------------------------------- |
| `name`    | `unknown`               | No       | A value to include. The default is `world`. |
| `options` | `CreateGreetingOptions` | No       | Options for injecting a structured logger.  |

The function returns `Hello, <name>!`.
If you omit `name` or pass `undefined`, the function uses `world`.
The function keeps a supplied string as written.
It does not remove spaces or change a supplied string.

The logger redacts the name in debug metadata.
It logs an error and throws `TypeError` when `name` is not a string.
It logs a warning when `name` is empty.
It logs an informational message when it creates the greeting.

```js
import { createLogger } from "@eliware/common";
import { createGreeting } from "@your-scope/your-library";

const logger = createLogger({ format: "json", level: "debug", keys: ["name"] });

createGreeting("Eli", { logger }); // "Hello, Eli!"
createGreeting(undefined, { logger }); // "Hello, world!"
createGreeting("", { logger }); // "Hello, !"
createGreeting(" Eli ", { logger }); // "Hello,  Eli !"
```

Replace the example package name with the name in the derived library's `package.json`.
The template package root is its documented import path.
The template does not expose internal source paths as public imports.

## Shared utilities

The template keeps `@eliware/common` as a runtime dependency for every derived library.
Pass its structured logger to each library component that logs.
The sample API redacts names before it sends structured metadata to the logger.

Use the common package for logging, paths, signals, and Snowflake IDs:

```js
import { createLogger, createSnowflakeGenerator, path } from "@eliware/common";

const logger = createLogger({ format: "json", level: "debug", keys: ["name"] });
const configPath = path(import.meta, "config.json");
const createId = createSnowflakeGenerator({ workerId: 1, processId: 7 });
logger.info("Configuration path ready", { configPath, id: createId() });
```

Keep generated Snowflake IDs as decimal strings in JavaScript and JSON.
Read the [`@eliware/common` API reference](https://github.com/eliware/common/blob/main/docs/api.md) for all exports.

## Support application shutdown

The sample API owns no resources that require cleanup.
When a derived library owns resources, expose a cleanup method such as `close`.
Let the consumer application call that method from `registerSignals` in `@eliware/common`.

```js
import { registerSignals } from "@eliware/common";

const service = createService({ logger });
registerSignals({ log: logger, shutdownHook: () => service.close() });
```

## TypeScript

The package includes `src/index.d.ts` as its TypeScript declaration.
The declaration uses TypeScript's `unknown` type for `name`.
This type lets callers pass any value at compile time.
At runtime, the function throws `TypeError` when `name` is not a string.
The declaration also describes logger options and the string result.

```ts
import { createLogger } from "@eliware/common";
import { createGreeting } from "@your-scope/your-library";
import type { CreateGreetingOptions } from "@your-scope/your-library";

const options: CreateGreetingOptions = { logger: createLogger({ format: "json" }) };
const greeting: string = createGreeting("Eli", options);
```

Replace the example package name with the name in the derived library's `package.json`.
