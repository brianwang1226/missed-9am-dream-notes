// Missed the 9 AM Call? Best One-Line Excuse Wins — entry for make.fun
// Writes the one-liner to entry.txt. Gate 1-120 characters (competition.yaml).
// Judge: pairwise; a funny excuse that lands on first read.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Two beats: setup — I did answer the 9 AM call, just in a dream;
// reversal — I was diligent enough there to take 3 full pages of notes.
const ENTRY =
  "I answered the 9 AM call in my dream and even took 3 pages of notes.";

const MAX_CHARS = 120;
function validateEntry(text: string): void {
  if ([...text].length < 1 || [...text].length > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be 1-${MAX_CHARS} non-whitespace chars, got ${[...text].length}`);
  }
}
validateEntry(ENTRY);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY);

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY byte for byte");
}
