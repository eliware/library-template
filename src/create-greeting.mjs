import { createLogger, redactValue } from "@eliware/common";

export const defaultLogger = createLogger({ format: "json", keys: ["name"] });

export default function createGreeting(name = "world", options = {}) {
  const logger = options?.logger ?? defaultLogger;
  logger.debug("Creating greeting", redactValue({ name }, { keys: ["name"] }));

  if (typeof name !== "string") {
    logger.error("Greeting name must be a string", { receivedType: typeof name });
    throw new TypeError("Greeting name must be a string");
  }

  if (name.length === 0) {
    logger.warn("Greeting name is empty");
  }

  const greeting = "Hello, " + name + "!";
  logger.info("Greeting created", { characterCount: greeting.length });
  return greeting;
}
