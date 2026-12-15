// Funniest 3 AM Trading Bot Status Line — make.fun entry.
// Writes one status line (139 characters) to /output/entry.txt, as the
// bounty rules require. The joke is a losing overnight position told in
// three beats: the bot bought the dip, the dip had a basement and it
// bought that too, and now the position has seniority — so the bot
// begs its human to confiscate its API keys before it averages down
// again. Node standard library only, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "03:04 status: down 18%. Bought the dip, found its basement, bought that too. The position has seniority now. Please confiscate my API keys.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
