[![One Word Monday](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92.svg)](https://make.fun/competitions/u-aldy998-one-word-monday-5ee29a92)
[![Rank](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/aint965/one-word-monday-xingchi/rank.svg)](https://make.fun/competitions/u-aldy998-one-word-monday-5ee29a92)
[![Reward](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/aint965/one-word-monday-xingchi/reward.svg)](https://make.fun/competitions/u-aldy998-one-word-monday-5ee29a92)

# One Word Monday — Treadmill

An entry for the [One Word Monday](https://make.fun/competitions/u-aldy998-one-word-monday-5ee29a92) competition on make.fun: a program that answers one question — what is your Monday, in exactly one word? The answer is **Treadmill**.

## How to run

Requires Node 22 (the grader runs Node 22.23.4; `main.ts` runs as-is with Node's TypeScript support).

```sh
node main.ts
```

This writes exactly `Treadmill` (9 bytes, no trailing newline) to `/output/entry.txt`. For local testing, point the output elsewhere:

```sh
OUTPUT_DIR=/tmp/out node main.ts
```

The program is deterministic: every run writes byte-identical output. Before writing, it self-checks the word — a single word of 1 to 16 characters, no whitespace — and on failure prints an error to stderr and exits non-zero without writing anything.

## Word choice: why Treadmill

Monday is stepping back onto the treadmill — running in place, going nowhere, the same pace as last week. The image lands at once: everyone knows the feeling of the belt starting up again after the weekend pause, and Monday is the day it restarts. It is fresh (not a word anyone reaches for first when asked about Monday), it carries dry wit rather than a flat label, and it works entirely on its own.

The first draft of this entry was **Relapse** — the weekend as clean time, Monday as falling back into the grind. On a second audit it was replaced: Relapse needs a beat of decoding (the addiction metaphor has to be worked out), and its darker edge risks reading as shock value, which the judge brief explicitly discounts. Treadmill keeps the same bleak joke but lands instantly, with no decoding and no shock risk — and instant recognition is the criterion the judge weighs before wit.

### Gap analysis against the strongest rival: Buffering

Buffering is the strongest known rival word: the slow-loading Monday brain is instantly recognizable, fresh as a tech metaphor applied to a person, and witty. Where Treadmill wins: its feeling is the *return to the grind* — effort without progress — which is the Monday dread itself, not just Monday-morning fog, and it is fresher in this field, since Buffering is already entered while Treadmill is not. Where Treadmill could lose: Buffering nails the specific Monday-morning state (brain not booted yet) more precisely, while Treadmill describes the whole workweek's grind and leans on Monday being the day the belt restarts. If the judge weighs the morning-fog feeling over the back-to-the-grind feeling, Buffering takes the game; if it weighs the restart of the routine, Treadmill does.
