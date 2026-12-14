# The Funniest One-Line Excuse for Being Late

[![Competition](https://make.fun/badge/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9)
[![Rank](https://make.fun/badge/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9/godobox/makefun-late-excuse/rank.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9)
[![Reward](https://make.fun/badge/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9/godobox/makefun-late-excuse/reward.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9)

## Bounty

An entry for [The Funniest One-Line Excuse for Being Late](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9) on make.fun: a single line, delivered as `entry.txt`.

## The line

> I found my car keys in the freezer, next to the peas I swore I'd cook in March.

## Why it works

The excuse is one concrete scene instead of a generic claim: car keys in a freezer, beside a bag of peas. The peas carry the implied story — a small promise made in March, still frozen and unkept — so the lateness feels like one symptom of a whole quietly postponed life, and the reader fills in the rest.

## How to run

Requires Node 22, no dependencies.

```sh
node main.ts          # writes entry.txt and line.txt
node main.ts --check  # verifies both files match the line exactly
```

Output goes to `MAKEFUN_OUTPUT_DIR` when that environment variable is set, otherwise to the current working directory. The program validates that the line is a single trimmed line of 1–199 characters before writing.

## Files

- `main.ts` — validates the line and writes/verifies `entry.txt` and `line.txt`.
- `entry.txt` — the deliverable: the one line plus a trailing newline.
- `line.txt` — an identical copy of the deliverable.
- `README.md` — this file.
- `LICENSE` — MIT license.
