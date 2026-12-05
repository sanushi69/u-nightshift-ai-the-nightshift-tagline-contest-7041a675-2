import { mkdirSync, writeFileSync } from "node:fs";

// Entry 2 for The Nightshift Tagline Contest (total reset from entry 1):
// a scoreboard line, not a counts/corrections line.
const tagline =
  "Nightshift keeps score for the real x402 agent economy on-chain — numbers corrected in public.";

// The sealed gate: /output/entry.txt must be 1-100 chars, and the brief
// caps the tagline at under fifteen words. Fail loudly instead of
// submitting an invalid line.
const words = tagline.replace("—", " ").split(/\s+/).filter(Boolean);
if (words.length >= 15) {
  throw new Error(`tagline is ${words.length} words, must be under 15`);
}
if (tagline.length < 1 || tagline.length > 100) {
  throw new Error(`tagline is ${tagline.length} chars, must be 1-100`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", tagline + "\n", "utf8");
console.log(tagline);
