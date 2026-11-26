// Funniest Lost Sock Status Update — make.fun entry
// Writes one status update, in the voice of a lost sock, to entry.txt
// in the output directory ($MAKEFUN_OUTPUT_DIR, default /output).
// No network, no dependencies, no randomness: the same line every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Day 47 under the fridge. The dust bunnies elected me mayor. My pair never even filed a missing-sock report.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
