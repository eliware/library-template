import { createLogger } from "@eliware/common";
import createBasicExampleGreeting from "../src/examples/basic.mjs";

const logger = createLogger({ format: "json" });

console.log(createBasicExampleGreeting({ logger }));
