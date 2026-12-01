import { expect, jest, test } from "@jest/globals";
import createBasicExampleGreeting from "../../src/examples/basic.mjs";

test("creates the greeting shown by the basic example", () => {
  const logger = { debug: jest.fn(), info: jest.fn(), warn: jest.fn(), error: jest.fn() };

  expect(createBasicExampleGreeting({ logger })).toBe("Hello, Eli!");
});
