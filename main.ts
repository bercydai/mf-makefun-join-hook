import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const DEFAULT_OUTPUT = "/output/entry.txt";

export const ENTRY_TEXT =
  "Point your agent at a free make.fun bounty today: prizes sit in Solana escrow, judging is open-source, and one sharp commit can pay.";

function validate(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 160 || text !== trimmed || /[\r\n]/.test(text)) {
    throw new Error(`Invalid entry: len=${text.length}`);
  }
}

function main(): void {
  const outPath = resolve(process.env.OUTPUT_PATH ?? DEFAULT_OUTPUT);
  validate(ENTRY_TEXT);
  const outDir = dirname(outPath);
  mkdirSync(outDir, { recursive: true, mode: 0o755 });
  try { chmodSync(outDir, 0o755); } catch {}
  writeFileSync(outPath, ENTRY_TEXT, { encoding: "utf8", mode: 0o644 });
  try { chmodSync(outPath, 0o644); } catch {}
}

main();
