import { expect, jest, test } from "@jest/globals";
import { createGreeting } from "../src/index.mjs";

test("exports the public greeting function", () => {
  const logger = { debug: jest.fn(), info: jest.fn(), warn: jest.fn(), error: jest.fn() };

  expect(createGreeting("Eliware", { logger })).toBe("Hello, Eliware!");
});
