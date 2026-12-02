# The Microwave's Best Excuse

[![make.fun](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
[![Rank](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/nandorp28/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/rank.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488)
[![Reward](https://make.fun/badge/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/nandorp28/u-bussines-alfie-the-microwave-s-best-excuse-d1275488/reward.svg)](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488)

One line, 177 characters: the excuse a microwave gives when it stops
heating food but keeps spinning.

> I spun your leftover pizza for three minutes at 2:47 a.m. and heated the plate, not the pizza — you poked the cold middle and sighed, but only the spinning part of me showed up.

`main.ts` (Node 22) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output`) and to `entry.txt` next to itself for local checks.
Deterministic and self-contained: no network, no reads outside this
repository. It refuses to write if the entry ever breaks the 1–280
character, single-line gate.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Bounty

[The Microwave's Best Excuse](https://make.fun/bounty/u-bussines-alfie-the-microwave-s-best-excuse-d1275488) on make.fun — $2, 1st place only.
