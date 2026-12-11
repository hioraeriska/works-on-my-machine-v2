const opening =
  "My Mac forgave Report.PDF versus report.pdf for six months; ";
const closing =
  "Linux did not, at 8:47 this morning, in front of Mrs. Alvarez, who had just paid for the report.";
const line = opening + closing;
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
void here;

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writeEntry(text: string): void {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

if (line.length > 200 || line.includes("\n")) {
  throw new Error("entry must be a single line of at most 200 characters");
}

writeEntry(line);
