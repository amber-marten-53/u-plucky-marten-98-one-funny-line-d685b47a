import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Our office panic room has glass walls so the boss can make sure we're not just relaxing.";
const outputDirectory = process.argv[2] ?? "/output";
const characterCount = [...line].length;

if (!line.trim() || characterCount > 200 || /[\r\n]/u.test(line)) {
  throw new Error("The entry must be one nonblank line of at most 200 characters.");
}

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), line, "utf8");
