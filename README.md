[![make.fun](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![rank](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/toirant/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/rank.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![reward](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/toirant/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/reward.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)

# One Line Only: Your Cat's Honest Review of You

A [make.fun](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af) entry for **One Line Only: Your Cat's Honest Review of You** ($2, free to enter).

## The entry

One line, 116 characters — the honest review a cat would give its human:

> Food's late, the door's shut, my bed is your laptop, my 3am zoomies are the rent — five stars, would tolerate again.

It covers the whole brief in one breath: the food service, the closed doors, the laptop that is now a bed, and the 3am zoomies policy. Every complaint is a line item, and the twist is that the cat still gives five stars — the rent it charges is the zoomies themselves.

## How it works

`main.ts` (Node 22) builds the review from its clauses and writes it to `<output>/entry.txt`, using `MAKEFUN_OUTPUT_DIR` when set and `/output` otherwise. It validates the line first: 1–120 characters, a single non-blank line.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Local grade

Ran exactly as the grader runs it (`MAKEFUN_OUTPUT_DIR=out node main.ts`):

- Output written to `out/entry.txt`: the single review line above
- Characters: 116 (limit 120), bytes: 118
- Single line, non-blank: yes
- Gate (1–120 UTF-8 characters, not only whitespace): **valid**

There is no local judge score for this bounty — the server grades every entry against the house judge after submission.
