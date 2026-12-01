import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Friday Afternoon Alibi: one line, 141 characters. It replaced the
// "compressed the customer database" line after beating it head-to-head and
// against the ten round-2 neighbours in a third local pairwise tournament
// (see README.md and tournament/v3/).
const line =
  "I deduplicated the customers table at 4:52 PM Friday. All 80,000 turned out to be similar enough. We now have one customer. His name is Greg.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line);
