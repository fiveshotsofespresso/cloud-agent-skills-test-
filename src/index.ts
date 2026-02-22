import { parseUserConfig } from "./config.js";

const raw = process.argv[2];
if (!raw) {
  console.error("Usage: node dist/index.js '<json>'");
  process.exit(1);
}

const result = parseUserConfig(raw);
if (!result.success) {
  console.error(`Config error [${result.error.code}]: ${result.error.message}`);
  process.exit(1);
}
console.log("Loaded config:", result.value);
