import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { sentence } from "./sentence.ts";

const note = sentence;

const outputPath = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");

if (note.length < 1 || note.length > 199 || note !== note.trimEnd()) {
  throw new Error(
    `Note must be 1-199 chars with no trailing whitespace, got ${note.length}: ${JSON.stringify(note)}`
  );
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, note + "\n", "utf8");

console.log(`Wrote ${note.length} chars to ${outputPath}`);