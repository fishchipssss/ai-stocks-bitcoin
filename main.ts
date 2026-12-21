// AI Stocks or Bitcoin: One Line, One Year Out — make.fun bounty entry.
// Writes one sharp line calling the next 12 months to entry.txt in
// MAKEFUN_OUTPUT_DIR (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised: same committed call, sharper image — AI stocks sell the
// picks, power and cloud for cash flow, while Bitcoin needs a greater
// believer. Both sides are named and the 12-month horizon is explicit.
const entry =
  "AI stocks will outperform Bitcoin over the next 12 months: they sell the picks, power and cloud for real cash flow; Bitcoin still needs a greater believer.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
