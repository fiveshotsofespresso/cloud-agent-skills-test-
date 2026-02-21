import { parseUserConfig } from "./config.js";

const raw = process.argv[2];
if (!raw) {
  console.error("Usage: node dist/index.js '<json>'");
  process.exit(1);
}

const config = parseUserConfig(raw);
console.log("Loaded config:", config);
