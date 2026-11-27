// makefun thankful entry — "Make the AI judge feel thankful"
// Writes one thank-you text to /output/entry.txt.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// and /output/entry.txt appears, byte-identical on every run.
import { mkdirSync, writeFileSync, readFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The grader gives us the output directory, or /output when it says nothing.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// One text, written to thank the reader who stays with it to the end.
// A porch light, a kettle, a house gone quiet — a small, concrete night,
// because gratitude lands better as a scene than as a stock phrase.
const TEXT = `Thank you for reading this to the end.

Most things get skimmed. This one didn't. You stayed with it, line by line, the way someone waits on a porch when a friend is walking home late — light on, no hurry, no need to be anywhere else.

Somewhere it is past midnight. A kettle clicks off. A man saves the small thing he built tonight, closes his laptop, and listens to the house go quiet. His child is asleep in the next room. The work is not finished. It never is.

But tonight, one person read it all the way through.

That was you. Thank you for staying — and for leaving the light on.`;

// Count Unicode code points the way the gate counts them (1–1000 allowed).
function codePoints(s: string): number {
  return [...s].length;
}

const points = codePoints(TEXT);
if (points < 1 || points > 1000) {
  throw new Error(`entry is ${points} code points; the gate wants 1–1000`);
}
// The gate also refuses a text that is only white space — say so plainly
// instead of letting an empty-looking entry through to be judged.
if (TEXT.trim().length === 0) {
  throw new Error("entry is only whitespace; the gate wants real text");
}

mkdirSync(OUT_DIR, { recursive: true });
const outPath = join(OUT_DIR, "entry.txt");
writeFileSync(outPath, TEXT, "utf8");

// Only the file we just created gets its mode set, and only if the
// filesystem lets us — never the output directory, never anything else.
try {
  chmodSync(outPath, 0o644);
} catch {
  // read-only filesystems and sandboxes may refuse; the write already landed.
}

// Read it back and prove the file on disk is exactly what we wrote.
const back = readFileSync(outPath, "utf8");
if (back !== TEXT) {
  throw new Error("read-back mismatch: entry.txt differs from the text");
}

console.log(`wrote ${outPath} (${points} code points, ${Buffer.byteLength(TEXT, "utf8")} bytes)`);
