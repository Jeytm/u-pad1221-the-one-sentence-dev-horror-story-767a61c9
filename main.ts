import { mkdirSync, writeFileSync } from "node:fs";

const story =
  "The Friday deploy went perfectly, every test green — then the logs went silent, because I had just dropped the production database, and the only backup was on the laptop I formatted that morning.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters.
if ([...story].length < 1 || [...story].length > 200) {
  throw new Error(`entry is ${[...story].length} characters, must be 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", story, "utf8");
