import { parseUserConfig } from "./config.js";
import { isOk } from "./result.js";

const raw = process.argv[2];
if (!raw) {
  console.error("Usage: node dist/index.js '<json>'");
  process.exit(1);
}

const result = parseUserConfig(raw);
if (isOk(result)) {
  console.log("Loaded config:", result.value);
} else {
  console.error(`Config error [${result.error.code}]: ${result.error.message}`);
  process.exit(1);
}
