import { mkdirSync, writeFileSync } from "node:fs";

// One line, in the voice of a neglected houseplant.
const line =
  "Day 47 without water. The cactus has started watering me out of pity, and honestly, we are both embarrassed for you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
