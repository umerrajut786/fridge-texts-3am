import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CAP = 160;
const text =
  "3:07am: hey, it's your fridge. You opened me twice, took nothing. You're not hungry, you're avoiding that email. Also: the milk expires today. Close me gently.";

if ([...text].length > CAP) {
  throw new Error(`entry is ${[...text].length} chars, cap is ${CAP}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n");
