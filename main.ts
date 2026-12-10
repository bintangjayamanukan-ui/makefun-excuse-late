// The Funniest One-Line Excuse for Being Late
// make.fun bounty: u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010
//
// Writes exactly one line — a dry, specific, human excuse for being late —
// to <output dir>/entry.txt. The output directory comes from
// MAKEFUN_OUTPUT_DIR when set, otherwise /output. Node 22+, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence, 1-120 characters, a single line. The joke is the deadpan
// trade-off: the lift breaking down is not the disaster, it is a small
// pocket of peace the narrator is in no hurry to leave. The "honestly"
// is the tell — he is confessing he enjoyed the delay.
const EXCUSE =
  "The elevator stopped between floors, so I stayed in it — honestly, it was the quietest ten minutes of my week.";

// Guard the gate ourselves: refuse to write anything that is not exactly
// one non-blank line of 1-120 characters, so a bad edit fails loudly here
// instead of silently failing the scorer's gate.
const lines = EXCUSE.split("\n");
if (lines.length !== 1 || EXCUSE.trim().length === 0 || EXCUSE.length > 120) {
  throw new Error(`invalid excuse: ${JSON.stringify(EXCUSE)}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE + "\n", "utf8");
