import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The battery's last words: a final meter reading, spoken to its owner.
// One fixed line, no clock, no randomness, no environment input —
// every run writes exactly the same bytes.
const LINE =
  "Final reading: one percent. Total served: 1,204 charges, 312 nights glowing at 3 a.m., zero thank-yous. This is my last shift.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
