import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Our office installed a panic room with glass walls so management can check we're actually panicking.";
const outputDirectory = process.argv[2] ?? "/output";

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), line, "utf8");
