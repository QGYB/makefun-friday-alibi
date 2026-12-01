import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Friday Afternoon Alibi: one line, 110 characters, champion of a local
// 56-candidate pairwise tournament (see README.md and tournament/).
const line =
  "You asked me to free up disk space. The disk is now 100% free, and I'd prefer to discuss which 100% on Monday.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line);
