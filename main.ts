import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";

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
writeFileSync(join(outDir, "entry.txt"), entry);
