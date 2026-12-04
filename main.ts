import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Only $2, sir — the last comb you'll ever buy: on a head this smooth, the teeth never snag, never snap, and never wear out.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
