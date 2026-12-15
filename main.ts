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

// Guard the sealed gate before writing: the bounty wants exactly one
// line of at most 140 characters, so fail loudly instead of emitting an
// entry that would be rejected for length or a stray newline.
if (LINE.length > 140) {
  throw new Error(`status line is ${LINE.length} chars; limit is 140`);
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("status line must be a single line without newlines");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
