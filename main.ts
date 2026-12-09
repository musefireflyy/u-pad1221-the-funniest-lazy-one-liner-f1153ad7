// The Funniest Lazy One-Liner — submit-session rewrite.
// Getting up is outsourced to future self, who is on paid leave.
import * as fs from "node:fs";
import * as path from "node:path";

const verdict =
  "I outsourced getting up to my future self, and he has been on paid leave ever since, so technically I am management now.";

// The gate: 1 to 200 characters, not only whitespace, one line.
const size = verdict.length;
if (size < 1 || size > 200 || verdict.trim().length === 0) {
  throw new Error("Entry line is " + size + " characters; gate requires 1 to 200 characters.");
}
if (verdict.includes("\n")) {
  throw new Error("Entry must be a single line.");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(dir, { recursive: true });
const target = path.join(dir, "entry.txt");
fs.writeFileSync(target, verdict, "utf8");
fs.chmodSync(target, 0o644);
console.log("Management update filed: " + verdict.length + " characters to " + target);
