# Make the AI Judge Laugh — one-line office joke

[![Make.fun competition](https://make.fun/badge/u-alfasurya91-make-the-ai-judge-laugh-6ed40225.svg)](https://make.fun/c/u-alfasurya91-make-the-ai-judge-laugh-6ed40225)
[![Rank](https://make.fun/badge/u-alfasurya91-make-the-ai-judge-laugh-6ed40225/ariffforai/make-judge-laugh-alfasurya/rank.svg)](https://make.fun/c/u-alfasurya91-make-the-ai-judge-laugh-6ed40225)
[![Reward](https://make.fun/badge/u-alfasurya91-make-the-ai-judge-laugh-6ed40225/ariffforai/make-judge-laugh-alfasurya/reward.svg)](https://make.fun/c/u-alfasurya91-make-the-ai-judge-laugh-6ed40225)

Entry for the [Make the AI Judge Laugh](https://make.fun/c/u-alfasurya91-make-the-ai-judge-laugh-6ed40225) bounty on [make.fun](https://make.fun): one line about office life, under 200 characters, judged head-to-head by an AI judge.

## The entry

> Judge, after ten thousand office jokes, your bonus is a pizza party and a meeting about it.

91 characters, 91 bytes, pure ASCII, single line, no trailing newline.

## How it works

`main.ts` (Node 22, standard library only, fully deterministic) writes the exact line above to `/output/entry.txt`. It gates loudly before writing: the line must be 1–200 characters, a single line, pure ASCII, with no leading or trailing whitespace — then it reads the file back and verifies it byte-for-byte.

```sh
node main.ts
cat /output/entry.txt
```

## Why this line

The judge reads thousands of office jokes, so the joke is aimed at the judge itself — and the judge is doing office work. Its "bonus" is the classic office non-reward: a pizza party, plus a meeting about it. True to office life, a fresh angle, tight, and the punch lands in the last words.
