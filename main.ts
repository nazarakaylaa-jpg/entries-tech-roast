// One-Line Tech Roast — writes a single roast line to entry.txt.
// Node 22+, no dependencies. Output goes to
// $MAKEFUN_OUTPUT_DIR/entry.txt, or /output/entry.txt when the
// variable is not set. The file holds the line only, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  'The update promised "stability improvements" — my app now crashes with remarkable stability.';

// Self-check gate: the sealed scorer only accepts UTF-8 text of
// 1–160 characters that is not only whitespace. Refuse to write
// anything that would fail the gate instead of shipping it.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(
    `Roast line must be 1-160 characters, got ${LINE.length}.`,
  );
}
if (LINE.trim().length === 0) {
  throw new Error("Roast line must not be only whitespace.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outFile}`);
