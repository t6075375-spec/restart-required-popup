// Restart Required to Update: The Honest One-Line Popup
// Node 22 program: validates the popup line, then
// writes it to the grader's entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Brutally honest popup voice: it names exactly what
// you lose — 40 unsaved tabs, the draft you swore you'd
// save, the meeting in 2 minutes — and admits the
// update's real prize is a slightly moved settings icon.
const POPUP =
  "Restart required: your 40 unsaved tabs, that draft you swore " +
  "you'd save, and the meeting starting in 2 minutes will all be " +
  "closed so we can move the settings icon slightly.";

const LIMIT = 199;

function validate(text: string): void {
  if (!text.trim()) throw new Error("popup must not be blank");
  if (text.length > LIMIT) {
    throw new Error(`popup is ${text.length} chars, limit ${LIMIT}`);
  }
  if (text.includes("\n")) throw new Error("popup must be one line");
}

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env) return env;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

validate(POPUP);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), POPUP, "utf8");
if (dir !== "/output") {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", POPUP, "utf8");
  } catch {
    // Primary directory already holds the entry.
  }
}
console.log(POPUP);
console.log(`entry.txt holds the popup (${POPUP.length}/${LIMIT} chars)`);
