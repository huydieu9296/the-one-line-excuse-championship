// Validator for The One-Line Excuse Championship entry.
// Validator for The One-Line Excuse Championship entry.
// Reads entry.txt next to this file, checks it is a single line within
// the 140-character gate in the kit RULES, and writes it to the output
// directory. The entry itself is the joke: a file, a backup, and a
// summary of neither.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");
const text = readFileSync(entryPath, "utf8").trim();

if (text.length === 0) {
  console.error("entry is empty");
  process.exit(1);
}
if (text.includes("\n")) {
  console.error("entry must be a single line");
  process.exit(1);
}
if (text.length > 140) {
  console.error(`entry is ${text.length} characters, over the 140 limit`);
  process.exit(1);
}
if (!/[.!?]$/.test(text)) {
  console.error("entry should end with terminal punctuation");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n");
console.log(`OK: ${text.length} characters`);
console.log(text);
