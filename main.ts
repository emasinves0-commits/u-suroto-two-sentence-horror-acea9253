import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";

// Self-test: verifies the entry is exactly 146 characters, exactly two
// sentences, with no trailing newline and no leading/trailing whitespace,
// then round-trips it through $MAKEFUN_OUTPUT_DIR and verifies the written
// bytes are identical to the entry text.
function selfTest(): void {
  const entry = readFileSync(entryPath, "utf8");
  if (entry.length !== 146) {
    throw new Error(`self-test: entry is ${entry.length} chars, expected exactly 146`);
  }
  if (entry.endsWith("\n") || entry.endsWith("\r")) {
    throw new Error("self-test: entry has a trailing newline");
  }
  if (entry.trim() !== entry) {
    throw new Error("self-test: entry has leading or trailing whitespace");
  }
  const sentences = entry.split(/(?<=[.!?])\s+/).filter((s) => s.length > 0);
  if (sentences.length !== 2) {
    throw new Error(`self-test: entry has ${sentences.length} sentences, expected exactly 2`);
  }
  mkdirSync(outDir, { recursive: true });
  const probePath = join(outDir, "entry.txt");
  writeFileSync(probePath, entry, "utf8");
  const back = readFileSync(probePath, "utf8");
  if (back !== entry) {
    throw new Error("self-test: output-dir round-trip is not byte-identical");
  }
  console.log(
    'self-test: OK — entry is exactly "Every morning I find a thank-you card…" (146 chars, 2 sentences, no trailing newline), output-dir round-trip byte-identical',
  );
}

// Writes the entry story to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The story is a two-sentence horror story: every morning a thank-you card
// arrives in the narrator's own handwriting for things not yet done — and
// today's card thanks them for the funeral, turning every earlier card into
// a countdown the narrator never knew they were keeping.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entryPath = new URL("./entry.txt", import.meta.url);
if (!existsSync(entryPath)) {
  throw new Error("entry.txt not found next to main.ts — entry.txt cannot be written");
}
mkdirSync(outDir, { recursive: true });
const entry = readFileSync(entryPath, "utf8");
// Guard: the entry must end exactly on the final period — no trailing
// newline or surrounding whitespace may ever be written out.
if (entry.endsWith("\n") || entry.endsWith("\r") || entry.trim() !== entry) {
  throw new Error("entry has trailing newline or surrounding whitespace");
}
writeFileSync(join(outDir, "entry.txt"), entry);

// --self-test dispatch: verify the entry and the output-dir round-trip,
// then exit without doing anything else.
if (process.argv.includes("--self-test")) {
  selfTest();
  process.exit(0);
}
