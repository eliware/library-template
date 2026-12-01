import { createLogger, createSnowflakeGenerator, path } from "@eliware/common";
import createGreeting from "../src/create-greeting.mjs";

const logger = createLogger({ format: "json", level: "debug", keys: ["name"] });
const createId = createSnowflakeGenerator({ workerId: 1, processId: process.pid % 32 });
const configPath = path(import.meta, "config.json");

logger.info("Common utilities are ready", { configPath, id: createId() });
console.log(createGreeting("Eli", { logger }));
