import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const line =
  "The Pineapple Inferno: topped with hot yogurt, because tropical dairy should be a crime.";

if (line.length === 0 || line.length >= 200 || line.trim().length === 0) {
  throw new Error(`Entry must be 1-199 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, line, "utf8");
console.log(line);
