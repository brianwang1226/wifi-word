// One Word for Your Wi-Fi — make.fun entry.
// Writes a single word describing the Wi-Fi to /output/entry.txt
// (1-20 characters). The word: gaslighting — the router insists it is
// connected while nothing loads.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "gaslighting";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
