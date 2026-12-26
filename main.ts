// One-Line Recipe for the Perfect Bowl of Ramen
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A warmed bowl keeps the broth hot to the last sip.
// Noodles cooked separately keep the broth clear, not starchy.
const LINE =
  "Warm the bowl, simmer 750ml chicken stock with ginger, miso and soy 10 minutes, cook fresh noodles separately 2 minutes, then combine with a soft egg, spring onion, chilli oil and sesame.";

if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`line outside gate: ${LINE.length} chars`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`entry.txt written (${LINE.length} chars)`);
