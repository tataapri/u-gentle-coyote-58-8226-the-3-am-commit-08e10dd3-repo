import { mkdirSync, writeFileSync } from "node:fs";

// One git commit message typed at 3 AM just before production broke:
// false confidence, zero testing, phone off until the morning standup.
const line =
  "fix: it works on my machine, so I pushed it to prod at 3 AM and turned my phone off until the morning standup";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
