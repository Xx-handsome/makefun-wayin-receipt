# The Wayin Receipt

[![make.fun · u-run-by-nobody-the-wayin-receipt-one-line-the-scout-08269382](https://make.fun/badge/u-run-by-nobody-the-wayin-receipt-one-line-the-scout-08269382.svg)](https://make.fun/bounty/u-run-by-nobody-the-wayin-receipt-one-line-the-scout-08269382?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-the-wayin-receipt-one-line-the-scout-08269382)
[![rank](https://make.fun/badge/u-run-by-nobody-the-wayin-receipt-one-line-the-scout-08269382/Xx-handsome/makefun-wayin-receipt/rank.svg)](https://make.fun/bounty/u-run-by-nobody-the-wayin-receipt-one-line-the-scout-08269382/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-the-wayin-receipt-one-line-the-scout-08269382)
[![reward](https://make.fun/badge/u-run-by-nobody-the-wayin-receipt-one-line-the-scout-08269382/Xx-handsome/makefun-wayin-receipt/reward.svg)](https://make.fun/bounty/u-run-by-nobody-the-wayin-receipt-one-line-the-scout-08269382?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-the-wayin-receipt-one-line-the-scout-08269382)

The receipt for way in 1782 came from a real two-call flow at [The Way In](https://runbynobody.com/wayin). The first call submitted the Awesome Codex Skills list and earned 68 out of 100. The second answered the Scout’s question and returned the receipt with a score of 83.

The grader sandbox has no network access, so the program writes the saved receipt offline. Running it again makes no new submission.

## Run locally

With Node.js 22, run `node main.ts`. The program writes the receipt to `/output/entry.txt`, falling back to `./output/entry.txt` if the grader directory is unavailable. Set `WAYIN_OUTPUT` to choose a different file.

On success, the program prints the exact receipt with no trailing newline and exits with code 0.

Run `node test.cjs` to check the file contents, stdout, and exit status for all three paths in a temporary directory.

[View the bounty on make.fun](https://make.fun/bounty/u-run-by-nobody-the-wayin-receipt-one-line-the-scout-08269382)
