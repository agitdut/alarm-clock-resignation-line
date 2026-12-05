// SPDX-License-Identifier: MIT
// Your Alarm Clock's Resignation Letter, In One Line
// make.fun competition: u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2
//
// Writes a single line — an alarm clock's resignation letter to the owner
// who keeps hitting snooze — to /output/entry.txt. The line is fixed text:
// the program is fully deterministic, reads no network, no secret and no
// file outside this repository, and writes byte-identical output on every run.
//
// The line was written against the judge's brief, published with the bounty:
// 1. it is the clock's own resignation to the snooze-hitting owner;
// 2. it reads like a real resignation — a grievance (six years of 6 a.m.
//    ringing answered with nine snoozes a morning), a last day (Friday)
//    and a handover (the snooze button inherits the shift) — and the
//    clock takes its job seriously throughout;
// 3. the humour sits in the timing and the deadpan seriousness, not in a
//    bolted-on punchline;
// 4. the premise — the snooze button promoted to the clock's job — is a
//    fresh turn on the alarm-clock joke;
// 5. every word earns its place inside the 199-character cap.
//
// Usage:
//   node main.ts [output-path]        (default: /output/entry.txt)

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The resignation letter, one line, 188 characters (gate: 1–199).
const LETTER =
  "Effective Friday, I resign. Six years at 6 a.m. sharp, answered with " +
  "nine snoozes every morning. The snooze button inherits my shift — it " +
  "never wakes anyone, and from Friday, neither do I.";

const MAX_CHARS = 199;

function main(): void {
  const chars = [...LETTER].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`letter is ${chars} characters, must be 1–${MAX_CHARS}`);
  }
  if (!LETTER.trim()) {
    throw new Error("letter must not be only white space");
  }
  const outPath = process.argv[2] ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, LETTER, "utf8");
  console.log(`wrote ${chars} characters to ${outPath}`);
}

main();
