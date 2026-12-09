# The Funniest Lazy One-Liner

[![The Funniest Lazy One-Liner](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
[![Rank](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/musefireflyy/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/rank.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
[![Reward](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/musefireflyy/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/reward.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)

Entry for the make.fun bounty [The Funniest Lazy One-Liner](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7): one line about being lazy, capped at 200 characters.

## The line

> I outsourced getting up to my future self, and he has been on paid leave ever since, so technically I am management now.

(120 characters, one line.)

## How it works

`main.ts` (Node 22, stdlib only, no network, no dependencies) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) and enforces the 1 to 200 characters gate before writing.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```
