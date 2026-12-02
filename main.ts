// Where the GPS Finally Gives Up — entry program.
// Writes one original line, spoken by a GPS at the moment it gives up,
// to /output/entry.txt, byte for byte, every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I gave up three turns ago and you never noticed, which is why we are here.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${LINE.length} characters)`);
