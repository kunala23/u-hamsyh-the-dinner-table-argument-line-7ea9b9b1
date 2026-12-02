/**
 * The Dinner Table Argument Line
 * make.fun competition: u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
 *
 * A tiny program with one job: write a single sharp, funny sentence stating
 * an unpopular food opinion to /output/entry.txt, where the competition's
 * sealed scorer gates it (UTF-8, 1-180 characters, not only whitespace)
 * and a judge model compares it pairwise against the other entries.
 *
 * The program takes no input, makes no network call and always writes the
 * same line, so its two graded runs are byte-identical.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The line itself: one sentence, 84 characters, 15 words. It attacks a rule
// almost every dinner table enforces — the clean-plate rule — and reframes
// it as training children to eat past full and call the habit manners.
const ENTRY_LINE =
  "The clean-plate rule is just training children to eat past full and call it manners.";

// Where the grader reads the entry from. Overridable for a local run so the
// program can be exercised without touching the grading directory.
const OUTPUT_PATH = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

const MAX_CHARS = 180;
const MAX_WORDS = 25;

function countWords(line: string): number {
  return line.split(/\s+/).filter(Boolean).length;
}

function validate(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length < 1) {
    throw new Error("entry must not be empty or only whitespace");
  }
  if (trimmed.length > MAX_CHARS) {
    throw new Error(
      `entry is ${trimmed.length} characters, over the ${MAX_CHARS} cap`,
    );
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("entry must be a single line");
  }
  const words = countWords(trimmed);
  if (words > MAX_WORDS) {
    throw new Error(
      `entry is ${words} words, over the ~${MAX_WORDS} asked for`,
    );
  }
  return trimmed;
}

function main(): void {
  const line = validate(ENTRY_LINE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
  console.log(
    `wrote ${line.length} characters, ${countWords(line)} words to ${OUTPUT_PATH}`,
  );
}

main();
