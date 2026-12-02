import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line the GPS says out loud at the moment it finally gives up.
const line =
  "You ignored me at the last four turns. I quit. Ask a stranger.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
