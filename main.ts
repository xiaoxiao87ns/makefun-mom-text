import { mkdirSync, writeFileSync } from "node:fs";
import * as path from "node:path";

// The funniest text message a mom sends right after she first learns to text.
const line =
  "HOW DO I UNSEND?? I told the family chat your brother was an accident. A HAPPY accident. Who wants lasagna Sunday?";

if (line.trim().length === 0 || line.length < 1 || line.length > 120) {
  throw new Error(`Entry line must be 1-120 characters, got ${line.length}.`);
}

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), "output");

mkdirSync(outputDir, { recursive: true });
writeFileSync(path.join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(`Wrote entry.txt (${line.length} characters) to ${outputDir}`);
