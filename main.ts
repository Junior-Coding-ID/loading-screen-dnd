// Funniest Loading Screen Tip for Real Life
// Slug: u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb
// Node-only entry: writes the exact locked tip to /output/entry.txt
// and self-checks the <=25-word limit before writing.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY: string =
  "Set your phone to Do Not Disturb; even your problems deserve office hours.";

// Locked shape of the final entry, checked on every run so a stray
// edit can never silently change what gets submitted.
const EXPECTED_CHARS = 74;
const EXPECTED_WORDS = 13;
const MAX_WORDS = 25;

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function selfCheck(entry: string): number {
  const words = countWords(entry);
  const checks: Array<[boolean, string]> = [
    [entry.trim().length > 0, "entry is empty"],
    [words <= MAX_WORDS, `entry exceeds ${MAX_WORDS} words: ${words}`],
    [words === EXPECTED_WORDS, `word lock broken: ${words} !== ${EXPECTED_WORDS}`],
    [
      entry.length === EXPECTED_CHARS,
      `char lock broken: ${entry.length} !== ${EXPECTED_CHARS}`,
    ],
    [entry === entry.trim(), "entry has leading/trailing whitespace"],
    [!/[\r\n]/.test(entry), "entry must be a single line"],
    [!/\s{2,}/.test(entry), "entry contains repeated whitespace"],
    [entry.endsWith("."), "entry must end with a period"],
  ];
  for (const [ok, message] of checks) {
    if (!ok) throw new Error(`self-check failed: ${message}`);
  }
  return words;
}

function main(): void {
  const words = selfCheck(ENTRY);

  const outputPath: string =
    process.env.OUTPUT_PATH ?? process.argv[2] ?? "/output/entry.txt";

  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, ENTRY, "utf8");

  // Read back and require byte-for-byte equality with the locked entry:
  // no trailing newline, no encoding drift, nothing appended.
  const written = readFileSync(outputPath);
  if (!written.equals(Buffer.from(ENTRY, "utf8"))) {
    throw new Error(
      `read-back mismatch: ${written.length} bytes on disk, expected ${EXPECTED_CHARS}`,
    );
  }

  console.log(`entry: ${ENTRY}`);
  console.log(`chars: ${ENTRY.length} words: ${words}/${MAX_WORDS}`);
  console.log(`wrote: ${outputPath} (${written.length} bytes, read-back OK)`);
}

main();
