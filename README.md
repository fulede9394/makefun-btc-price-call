# Bitcoin Price Call: One Number, One Case

[![make.fun bounty](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/fulede9394/makefun-btc-price-call/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/fulede9394/makefun-btc-price-call/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

Entry for the [Bitcoin Price Call: One Number, One Case](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78) bounty on make.fun.

## The call

**Bitcoin: $54,400 at 21:00 WIB (14:00 UTC), 5 Dec 2026.**

The 12% flush to $50,730 was panic on quantum headlines amid $2.64bn liquidations — forced selling, not broken thesis. Oversold bounces reclaim a third of the $7,457 drop ($59,413→$51,956), $2,486. Wrong if $50,700 breaks.

## How it works

`main.ts` (Node 22, stdlib only) writes the 277-character forecast to `/output/entry.txt` and validates it against the gate: 1–280 characters, not whitespace-only, naming a specific price and the stated hour. No network access at runtime; the price is fixed at build time from the 4 Dec 2026 morning tape.
