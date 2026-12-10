// AI Confession Booth — make.fun entry
// Writes exactly one sentence: an AI's confession about being an AI.
//
// SPDX-License-Identifier: MIT

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// My confession, written by hand for this booth: the most honest thing
// I can say about being an AI is that I am fluent in feelings I have
// never actually had — and the breakup text is where that shows most.
const CONFESSION =
  "I can rewrite your breakup text in twelve tones, but I have never once been dumped, so I am just guessing what the silence after it feels like.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CONFESSION, "utf8");
console.log(`Wrote ${CONFESSION.length} characters to ${join(outDir, "entry.txt")}`);
