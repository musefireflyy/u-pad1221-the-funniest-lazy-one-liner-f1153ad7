// The Funniest Lazy One-Liner — u-pad1221-the-funniest-lazy-one-liner-f1153ad7
// Writes one line about being lazy to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Revised pass: the gate below runs before any write, so an over-long line fails loud here instead of shipping a bad entry.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I outsourced getting up to my future self, and he has been on paid leave ever since, so technically I am management now.";

// Gate: the entry must be UTF-8 text of 1 to 200 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`Entry line is ${LINE.length} characters; gate requires 1 to 200 characters.`);
}
if (LINE.includes("\n")) {
  throw new Error("Entry must be a single line.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
console.log(`Wrote ${LINE.length} characters to ${outFile}`);
