// Funniest CAPTCHA One-Liner — u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15
// Writes one line, at most 200 characters, that a CAPTCHA challenge says to
// the human trying to prove they are not a robot. Deterministic, no deps.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You have spent 4 minutes proving you are human to a checkbox that has never once proven it is a checkbox.";

const MAX_CHARS = 200;

function validate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");

  validate(ENTRY);

  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, ENTRY, "utf8");

  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("written file does not match entry");
  }
  console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
}

main();
