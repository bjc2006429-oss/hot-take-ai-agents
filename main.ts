// Hot Take — one line, 1 to 199 characters: our most controversial but true
// take on AI coding agents, for make.fun competition
// u-pucuys-hot-take-adf310bb ($2, 1st $1.18 / 2nd $0.82).
// The line states the claim as one unhedged sentence: the agent ships the
// whole feature in minutes, a human then burns hours debugging the single
// hallucinated line, and the manager still reports a 60x speedup. It is
// controversial because it attacks the speedup story itself, and true
// because every engineer who has shipped agent-written code has paid that
// debugging tax. The numbers (4 minutes / 4 hours / one line / 60x) are
// the specific detail the judge can disagree with — and cannot dismiss.
// The em dash before the final clause is the hinge: everything before it
// is the promise, everything after it is the bill.
// main.ts writes that line to /output/entry.txt (OUTPUT_PATH overrides the
// path for local runs) and prints it, so two runs produce identical output.
// The gate check below fails loudly if the line ever drifts outside 1–199
// characters, so a bad edit cannot ship silently.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "The AI agent ships your whole feature in 4 minutes, then a human spends 4 hours debugging the one line it hallucinated — and your manager still calls it a 60x speedup.";

if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${ENTRY.length}`);
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY + "\n", "utf8");
console.log(ENTRY);
