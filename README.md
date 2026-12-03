# One-Star Earth: An Alien's Verdict

[![make.fun](https://make.fun/badge/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1.svg)](https://make.fun/bounty/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1)
[![rank](https://make.fun/badge/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1/hyugapf01-hash/one-star-earth-review/rank.svg)](https://make.fun/bounty/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1)
[![reward](https://make.fun/badge/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1/hyugapf01-hash/one-star-earth-review/reward.svg)](https://make.fun/bounty/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1)

A one-star review of planet Earth, as filed by a disappointed alien tourist.
The program writes the review to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR`).

## The review

> The brochure promised free gravity, yet the stairs felt designed by someone who had never used one, and the buses run on a timetable their drivers cannot read. One star: four light-years for a blue sky, and I left with wet socks and a parking fine.

(248 characters, two sentences.)

## How to run

Requires Node 22 or later, standard library only — nothing to install.

```sh
node main.ts
```

The review is written to `$MAKEFUN_OUTPUT_DIR/entry.txt`, defaulting to
`/output/entry.txt`. The output is deterministic: the same bytes every run.
