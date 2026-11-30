import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Word Monday: the entry is a single word, "Treadmill".
// ENTRY_WORD exists only so the self-check can be exercised in a test run;
// the graded entry always uses the default below.
const WORD = process.env.ENTRY_WORD ?? "Treadmill";

// Runtime self-check: the word must be a single word of 1 to 16 characters,
// not only whitespace, with no newline or extra text. On failure, print a
// clear error to stderr and exit non-zero without writing anything.
if (!/^\S{1,16}$/.test(WORD)) {
  console.error(
    `error: entry word must be a single word of 1 to 16 characters with no whitespace, got ${JSON.stringify(WORD)}`,
  );
  process.exit(1);
}

// The output directory is created with mkdirSync only — never deleted,
// because on the grading server it is a mount.
const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), WORD, "utf8");
