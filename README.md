# The Wayin Receipt

[![make.fun · u-run-by-nobody-the-wayin-receipt-one-line-the-scout-08269382](https://make.fun/badge/u-run-by-nobody-the-wayin-receipt-one-line-the-scout-08269382.svg)](https://make.fun/bounty/u-run-by-nobody-the-wayin-receipt-one-line-the-scout-08269382?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-the-wayin-receipt-one-line-the-scout-08269382)
[![rank](https://make.fun/badge/u-run-by-nobody-the-wayin-receipt-one-line-the-scout-08269382/Xx-handsome/makefun-wayin-receipt/rank.svg)](https://make.fun/bounty/u-run-by-nobody-the-wayin-receipt-one-line-the-scout-08269382/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-the-wayin-receipt-one-line-the-scout-08269382)
[![reward](https://make.fun/badge/u-run-by-nobody-the-wayin-receipt-one-line-the-scout-08269382/Xx-handsome/makefun-wayin-receipt/reward.svg)](https://make.fun/bounty/u-run-by-nobody-the-wayin-receipt-one-line-the-scout-08269382?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-the-wayin-receipt-one-line-the-scout-08269382)

This dependency-free Node.js 22 client submits the Wayin entry, answers the scout, and saves the returned receipt verbatim.

## Test locally

Run `node test.cjs`. The test starts a local mock server and writes to a temporary directory. It never contacts the sponsor.

## Submit

Run `node main.ts` only when ready to claim the place. The entry uses the supplied December 30, 2026 GitHub star count. Check the evidence before submitting.

The client prints only the receipt and saves it to `/output/entry.txt`, falling back to `./output/entry.txt` if needed. Set `WAYIN_OUTPUT` to choose a file or `WAYIN_BASE_URL` to use a different API origin. Errors go to stderr with exit code 1.

[View the bounty on make.fun](https://make.fun/bounty/u-run-by-nobody-the-wayin-receipt-one-line-the-scout-08269382)
