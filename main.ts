import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Mash 1 can tuna + 1/2 cup white beans in a bowl with lemon, olive oil, mustard, chili flakes & diced pickle over cucumber: creamy, crunchy, fiery, ~38g protein, no cooking.";

// Gate: entry.txt must be UTF-8, one trimmed line, 1-180 characters.
if (
  entry.length < 1 ||
  entry.length > 180 ||
  entry !== entry.trim() ||
  entry.includes("\n") ||
  entry.includes("\r")
) {
  throw new Error("entry must be a single trimmed line of 1-180 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
process.umask(0o022);
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, entry + "\n", "utf8");
chmodSync(outFile, 0o644);
