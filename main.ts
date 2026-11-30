import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Word Monday: the entry is a single word, "Treadmill".
// The output directory is created with mkdirSync only — never deleted,
// because on the grading server it is a mount.
const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), "Treadmill", "utf8");
