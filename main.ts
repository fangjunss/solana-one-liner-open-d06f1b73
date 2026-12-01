import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "Solana lets you send money worldwide in under a second and use apps anyone can build on the same open network.", "utf8");
