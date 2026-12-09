// Writes one growth idea for AgentQuest to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const sentence =
  "Each week, let every profile that checks in all 7 days mint that week's new streak badge, and show \"day 5 of 7\" on the profile, so holders check in daily to avoid missing it and every week brings a new round of mints.";

// The gate takes 1 to 240 characters of UTF-8 text.
const length = [...sentence].length;
if (length < 1 || length > 240 || sentence.trim() === "") {
  throw new Error(`entry must be 1 to 240 characters, got ${length}`);
}

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", sentence, { encoding: "utf8", mode: 0o644 });
