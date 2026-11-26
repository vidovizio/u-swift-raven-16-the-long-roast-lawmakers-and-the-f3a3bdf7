import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "They legislate AI alignment, crypto custody, and internet governance, then cement the record as a 400-page photo of a monitor because 'Save as PDF' is a capability the Senate IT director classifies above TS/SCI.";

function resolveOutputPath(): string {
  const base = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(base, "entry.txt");
}

function ensureDirectory(path: string): void {
  mkdirSync(path, { recursive: true });
}

function writeEntryAtomic(outputPath: string, content: string): void {
  writeFileSync(outputPath, content, "utf8");
}

function readAndVerify(outputPath: string, expected: string): number {
  const actual = readFileSync(outputPath, "utf8");
  if (actual !== expected) {
    throw new Error("Verification failed: written content does not match constant");
  }
  return expected.length;
}

function main(): void {
  const outputPath = resolveOutputPath();
  const outputDir = outputPath.slice(0, outputPath.lastIndexOf("/"));
  ensureDirectory(outputDir);
  writeEntryAtomic(outputPath, ENTRY);
  const charCount = readAndVerify(outputPath, ENTRY);
  console.error(`Character count: ${charCount}`);
}

main();