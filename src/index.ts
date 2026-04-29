import { parseUserConfig } from "./config.js";

const raw = process.argv[2];
if (!raw) {
  console.error("Usage: node dist/index.js '<json>'");
  process.exit(1);
}

const result = parseUserConfig(raw);
if (!result.ok) {
  console.error("Invalid config:", result.error);
  process.exit(1);
}
console.log("Loaded config:", result.value);

/** Prints a random programming joke to stdout. */
function tellJoke(): void {
  const jokes = [
    "Why do programmers prefer dark mode? Because light attracts bugs.",
    "There are only 10 types of people in the world: those who understand binary and those who don't.",
    "A SQL query walks into a bar, sees two tables, and asks… 'Can I JOIN you?'",
    "What's a programmer's favorite hangout place? Foo Bar.",
    "Why was the JavaScript developer sad? Because he didn't Node how to Express himself.",
    "How many programmers does it take to change a light bulb? None — that's a hardware problem.",
    "Why do Java developers wear glasses? Because they can't C#.",
    "['hip', 'hip'] — hip hip array!",
  ];
  const pick = jokes[Math.floor(Math.random() * jokes.length)];
  console.log(`\n🃏 ${pick}`);
}

tellJoke();
