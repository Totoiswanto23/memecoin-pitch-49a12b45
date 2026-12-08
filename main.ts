// One-Line Memecoin Pitch — make.fun entry
// Writes exactly one memecoin pitch (1-160 chars, single line) to /output/entry.txt

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "QUEUE is the world's first memecoin you have to wait in line to buy, and the line has not moved since launch, which holders call stability.";

// --- Gate checks (mirror the bounty gate: 1-160 chars, one line, not blank) ---
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`ENTRY must be 1-160 characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("ENTRY must be a single line (no newline characters)");
}
if (ENTRY.trim().length === 0) {
  throw new Error("ENTRY must not be only whitespace");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("ENTRY must not start or end with whitespace");
}
if (!ENTRY.endsWith(".")) {
  throw new Error("ENTRY must be a single sentence ending with a period");
}
if (ENTRY.indexOf(".") !== ENTRY.length - 1) {
  throw new Error("ENTRY must be a single sentence (one period, at the end)");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8"); // no trailing newline

// Read back and verify byte-for-byte identical to ENTRY
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("Verification failed: /output/entry.txt does not match ENTRY");
}

console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
