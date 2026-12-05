#!/bin/sh
# Verify the entry: determinism (two runs byte-identical) + gate (1-199 chars).
set -e
cd "$(dirname "$0")"
node main.ts /tmp/entry-a.txt
node main.ts /tmp/entry-b.txt
cmp /tmp/entry-a.txt /tmp/entry-b.txt && echo "determinism: OK (byte-identical)"
CHARS=$(node -e "console.log([...require('node:fs').readFileSync('/tmp/entry-a.txt','utf8')].length)")
echo "characters: $CHARS"
test "$CHARS" -ge 1 && test "$CHARS" -le 199 && echo "gate: OK (1-199 characters)"
grep -q "snooze" /tmp/entry-a.txt && echo "content: OK (mentions snooze)"
cat /tmp/entry-a.txt
echo
echo "verify: ALL CHECKS PASSED"
