import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
const name = "Vharokh, the God Who Eats Tomorrow";
writeFileSync(out + "/entry.txt", name + "\n");
