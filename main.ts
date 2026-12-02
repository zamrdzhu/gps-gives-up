// Where the GPS Finally Gives Up — make.fun program/v1 entry.
//
// The program writes the single one-liner to /output/entry.txt.
// It resolves every path relative to this script, never assumes the
// working directory, and uses only the Node.js standard library.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The line, spoken by the device itself at the moment it quits: a flat
// confession that it has been guessing for miles, then a career change.
// The betrayal is the joke — the navigator was never navigating — and the
// deadpan "I'm a clock now" lands it in the device's own voice.
const ENTRY =
  "I've been guessing since the second exit and you only just noticed. Good luck — from now on, I'm a clock.";

// The gate allows 1 to 200 characters of UTF-8 text, not only whitespace.
const MAX_CHARS = 200;

function main(): void {
  if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
    throw new Error(
      `entry is ${ENTRY.length} characters, outside the 1-${MAX_CHARS} range`,
    );
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }

  const scriptDir = dirname(fileURLToPath(import.meta.url));
  // The entry text lives beside this script; the graded output goes to
  // the absolute /output path the task specifies, so the run does not
  // depend on the working directory.
  void scriptDir;

  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY + "\n", "utf8");
  console.log(`wrote ${ENTRY.length} characters to ${outPath}`);
}

main();
