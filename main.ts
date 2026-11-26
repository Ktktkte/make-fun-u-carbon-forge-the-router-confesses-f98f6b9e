// The Router Confesses — one-line entry writer.
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: same bytes on every run, no network, no clock, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The entry line: a home Wi-Fi router excuses itself for dying at the
// climax of a movie. Petty, smug, withholding the whodunit reveal as
// revenge for four years without a single thank-you.
const ENTRY =
  "I know who did it, and I'm not telling. Four years of Wi-Fi, and you never once said thank you — so enjoy the suspense.";

// Gate check, mirroring the sealed scorer: the file must be UTF-8 text of
// 1 to 200 characters, not only whitespace, and a single line. Counted in
// Unicode code points so the em dash counts as one character, as the
// scorer counts it.
function validateEntry(line: string): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars.length}`);
  }
  if (!line.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

validateEntry(ENTRY);

// All paths resolve relative to this script file, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(scriptDir, "output");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
