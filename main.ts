// One-Line Tech Roast — writes one original roast line (at most 160
// characters, a single line) to $MAKEFUN_OUTPUT_DIR/entry.txt, defaulting to
// /output/entry.txt in the grader sandbox.
// Deterministic: no network, no randomness, no clock.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  'The update promised "stability improvements" — my app now crashes with remarkable stability.';

const MAX_CHARS = 160;

const length = [...ROAST].length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(`roast must be 1-${MAX_CHARS} characters, got ${length}`);
}
if (ROAST.includes("\n")) {
  throw new Error("roast must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ROAST, "utf8");
if (readFileSync(outPath, "utf8") !== ROAST) {
  throw new Error(`verification failed: ${outPath} does not match the roast`);
}
console.log(`wrote ${length} chars to ${outPath}`);
console.log(ROAST);
