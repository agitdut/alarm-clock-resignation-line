# alarm-clock-resignation-line

[![make.fun · u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![rank](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/agitdut/alarm-clock-resignation-line/rank.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![reward](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/agitdut/alarm-clock-resignation-line/reward.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)

One line, one resignation: an alarm clock quits on the owner who keeps hitting snooze.

**The letter (188 characters):** "Effective Friday, I resign. Six years at 6 a.m. sharp, answered with nine snoozes every morning. The snooze button inherits my shift — it never wakes anyone, and from Friday, neither do I."

It reads like a real resignation — a grievance (six years of sharp 6 a.m. ringing, answered with nine snoozes a morning), a last day (Friday), and a handover (the snooze button inherits the shift) — in the clock's own deadpan voice. The humour comes from how seriously the clock takes its job, right up to promoting the snooze button to its post.

`main.ts` (Node 22, no dependencies, no network at run time) ships the line as fixed text and writes it to `/output/entry.txt`. It is fully deterministic: every run produces byte-identical output, and it refuses to write a line outside the 1–199 character gate.

## Run it

```sh
node main.ts
```

This writes `/output/entry.txt`. For a local check, pass an explicit path:

```sh
node main.ts /tmp/entry.txt
./verify.sh
```
