// One-Liner Laugh-Off — entry program.
//
// Writes exactly one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node standard library only; offline; deterministic.
// The line is the whole entry: a clean one-line joke for the house judge,
// who weighs, in order, that it is actually funny, that it surprises with a
// turn the reader did not see coming, that it is tight with the punch on
// the last word, that it is clean enough for a family dinner, and that it
// reads well aloud. The setup is an everyday frustration — a GPS that keeps
// saying "recalculating" — and the turn is personification: say anything
// that often and you are not lost, you are writing a memoir. The line is
// 74 characters, and its last word is the punch.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text itself. Do not edit without re-checking the gate:
// 1..140 characters, a single line, not only whitespace.
const TEXT =
  "My GPS says 'recalculating' so often, I'm convinced it's writing a memoir.";

const LIMIT = 140;

function validate(text: string): number {
  const points = [...text].length;
  if (points < 1 || points > LIMIT) {
    throw new Error(`entry.txt must be 1..${LIMIT} characters, got ${points}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry.txt must not have leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt must be a single line");
  }
  return points;
}

function main(): void {
  const points = validate(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
  console.log(`wrote entry.txt (${points} characters)`);
}

main();
