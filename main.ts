import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I only deleted the test users! Why were there four million test users in prod?!";

if (line.length < 1 || line.length > 140 || line.includes("\n")) {
  throw new Error("entry must be one line of 1-140 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
