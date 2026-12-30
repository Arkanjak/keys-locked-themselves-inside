import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "In my defense, I was on the hook by the door where you always leave me, but after six years in your lint-filled coat pocket, I had earned one evening home alone.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
