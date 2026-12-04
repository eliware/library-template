import { expect, jest, test } from "@jest/globals";
import createGreeting, { defaultLogger } from "../src/create-greeting.mjs";

function createTestLogger() {
  return {
    debug: jest.fn(),
    info: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
  };
}

test("uses the default name and logger when omitted", () => {
  const wasSilent = defaultLogger.silent;
  defaultLogger.silent = true;

  try {
    expect(createGreeting()).toBe("Hello, world!");
    expect(createGreeting("Eli", {})).toBe("Hello, Eli!");
    expect(createGreeting("Eli", { logger: undefined })).toBe("Hello, Eli!");
  } finally {
    defaultLogger.silent = wasSilent;
  }
});

test("uses the default name with an injected logger", () => {
  expect(createGreeting(undefined, { logger: createTestLogger() })).toBe("Hello, world!");
});

test("includes a supplied name", () => {
  expect(createGreeting("Eli", { logger: createTestLogger() })).toBe("Hello, Eli!");
});

test("preserves an empty supplied name", () => {
  const logger = createTestLogger();

  expect(createGreeting("", { logger })).toBe("Hello, !");
  expect(logger.warn).toHaveBeenCalledWith("Greeting name is empty");
});

test("preserves leading and trailing spaces in a name", () => {
  expect(createGreeting(" Eli ", { logger: createTestLogger() })).toBe("Hello,  Eli !");
});

test("injects a logger and redacts the name in structured debug metadata", () => {
  const logger = createTestLogger();

  createGreeting("Eli", { logger });

  expect(logger.debug).toHaveBeenCalledWith("Creating greeting", { name: "[REDACTED]" });
  expect(logger.info).toHaveBeenCalledWith("Greeting created", { characterCount: 11 });
});

test("logs an error and rejects a non-string name", () => {
  const logger = createTestLogger();

  expect(() => createGreeting(42, { logger })).toThrow(TypeError);
  expect(logger.error).toHaveBeenCalledWith("Greeting name must be a string", {
    receivedType: "number",
  });
});
