import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Friday Afternoon Alibi: one line, 138 characters. It replaced the earlier
// "100% free" line after beating it and the ten round-2 neighbours in a second
// local pairwise tournament (see README.md and tournament/v2/).
const line =
  "I compressed the customer database at 4:56 PM Friday. Best ratio I've ever seen: 40 GB down to 0. Decompression is Monday's open question.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line);
