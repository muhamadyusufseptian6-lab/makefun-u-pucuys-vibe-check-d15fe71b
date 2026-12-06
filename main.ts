// Vibe Check — one line naming the vibe this codebase gives off.
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My codebase has the vibe of a show flat — everything works, nothing is lived in, and the only personal touch is a wallet address taped to the fridge.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const text = LINE.trim();
if (text.length < 1 || text.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${text.length}`);
}
if (/[\r\n]/.test(text)) {
  throw new Error("entry must be a single line");
}
const target = join(outDir, "entry.txt");
writeFileSync(target, text, "utf8");
// Round-trip guard: what landed on disk must be byte-identical to the line.
if (readFileSync(target, "utf8") !== text) {
  throw new Error("entry.txt round-trip mismatch");
}
