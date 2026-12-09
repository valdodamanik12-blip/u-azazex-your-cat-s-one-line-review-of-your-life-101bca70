// Your Cat's One-Line Review of Your Life Choices.
// Writes exactly one line (1-199 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: no input, no time, no randomness, no network.
//
// The line: the cat files its human's annual review. Three beats — the
// fourteen-hour days (career, hours, money), the excellent kibble (the
// cat's own priority, and the one thing the human gets right), then the
// turn: the management the human answers to is the cat itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Annual review: fourteen-hour days to afford a flat he's never in. The kibble is excellent. The management, unfortunately, is me.";

function main(): void {
  // Fail loudly rather than ever writing an entry the gate would refuse.
  const chars = [...LINE];
  if (chars.length < 1 || chars.length > 199) {
    throw new Error(`line must be 1-199 characters, got ${chars.length}`);
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (LINE.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
