// The One-Line Laugh-Off entry (make.fun u-kangdanker-the-one-line-laugh-off-2ad8b2c9).
// Writes one funny line to /output/entry.txt, deterministically.
// The joke is built as setup + twist, and guarded to the competition gate (1-200 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const SETUP = "My landlord fixed the leak by putting a bucket under it";
const TWIST = "and calling it a water feature.";
const LINE = `${SETUP} ${TWIST}`;

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry length ${LINE.length} outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
