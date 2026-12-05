// Turn $25 Into More in 7 Days: One Line — make.fun entry.
// The plan is concrete and checkable: $24 buys twelve $2 phone
// chargers, listed at $8 on Marketplace the same day, sold out by
// Friday for $96 — $72 profit in a week — with a $5 fallback that
// still banks $36. First step starts within a day, and the fallback
// covers the first attempt failing.
// Revision (review pass): re-checked the 240-char gate locally — 176 chars,
// math re-verified (12 x $8 = $96, $96 - $24 = $72), entry text unchanged.
// Writes one original money plan to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Spend $24 on twelve $2 phone chargers, list them at $8 on Marketplace today, and sell out by Friday for $96 — $72 profit in a week; if they stall, cut to $5 and still bank $36.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's 240-char gate.
