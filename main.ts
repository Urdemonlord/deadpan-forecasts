import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Port Venn: light rain, a high of 11 degrees, and the tide 40 minutes late, as it has been every Thursday since 1987, and nobody here checks anymore.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
