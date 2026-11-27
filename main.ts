// One Word for Your Wi-Fi — make.fun entry.
// Writes a single word describing the Wi-Fi to /output/entry.txt
// (1-20 characters). The word: gaslighting — the router insists it is
// connected while nothing loads.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "gaslighting";

// The judge only accepts one word of 1-20 characters: fail loudly
// instead of handing in an out-of-range entry.
if (WORD.length < 1 || WORD.length > 20 || /\s/.test(WORD)) {
  throw new Error(`entry must be one word of 1-20 characters, got ${JSON.stringify(WORD)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
