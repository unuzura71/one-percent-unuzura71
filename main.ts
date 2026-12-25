import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I warned you at 20%, dimmed at 10%, and begged at 5%. Now, at 1%, you're using my flashlight to look for my charger?";

// Gate: entry.txt must be 1-159 characters and not only white space.
if (line.trim().length === 0 || [...line].length > 158) {
  throw new Error("entry line is outside the 1-159 character gate");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
