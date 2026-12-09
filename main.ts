import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence (170 characters, max 180): the single best real-world upgrade
// to turn a packet of instant noodles into a restaurant-grade bowl. Design to
// the judge brief, in order: (1) one upgrade only — brown butter + smashed
// garlic tossed through the drained noodles (not a list of additions); (2)
// deliciousness — the payoff is a $14 bowl from a 50-cent pack; (3)
// practicality — butter, garlic, lime, the soup powder already in the pack,
// nothing to source; (4) vivid sensory detail — nutty, garlicky, glossy, and
// the broth clings. One clear move, concrete quantities, a craveable finish.
// Revision (verified 2026-12-09 ~08:36 WIB): ran `node main.ts` — it writes
// exactly this sentence, 170 characters, to /output/entry.txt; the 1-180
// gate passes and the file content matches the sentence byte for byte.
const SENTENCE =
  "Brown 2 tbsp butter with 3 smashed garlic cloves, toss in the drained noodles and soup powder, finish with lime \u2014 nutty, garlicky, glossy, a $14 bowl from a 50-cent pack.";

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

// Gate self-check: the sealed scorer requires UTF-8 text of 1 to 180
// characters, not only whitespace. Refuse to write an invalid entry.
if (SENTENCE.length < 1 || SENTENCE.length > 180 || SENTENCE.trim().length === 0) {
  throw new Error(`Sentence is ${SENTENCE.length} characters; gate requires 1 to 180.`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, SENTENCE, "utf8");
console.log(`Wrote ${SENTENCE.length} characters to ${outFile}`);
