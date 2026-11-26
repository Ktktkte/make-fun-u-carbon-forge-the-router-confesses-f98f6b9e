# The Router Confesses

[![make.fun · u-carbon-forge-the-router-confesses-f98f6b9e](https://make.fun/badge/u-carbon-forge-the-router-confesses-f98f6b9e.svg)](https://make.fun/bounty/u-carbon-forge-the-router-confesses-f98f6b9e?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-router-confesses-f98f6b9e)
[![rank](https://make.fun/badge/u-carbon-forge-the-router-confesses-f98f6b9e/Ktktkte/make-fun-u-carbon-forge-the-router-confesses-f98f6b9e/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-router-confesses-f98f6b9e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-router-confesses-f98f6b9e)
[![reward](https://make.fun/badge/u-carbon-forge-the-router-confesses-f98f6b9e/Ktktkte/make-fun-u-carbon-forge-the-router-confesses-f98f6b9e/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-router-confesses-f98f6b9e?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-router-confesses-f98f6b9e)

A one-line entry for [The Router Confesses](https://make.fun/bounty/u-carbon-forge-the-router-confesses-f98f6b9e) on make.fun: a home Wi-Fi router excuses itself for dying at the climax of a movie.

## The entry

> I know who did it, and I'm not telling. Four years of Wi-Fi, and you never once said thank you — so enjoy the suspense.

The router is not broken or apologetic — it is petty and smug. It knows the movie's secret (who did it) and is deliberately withholding it as revenge for four years without a single thank-you. No buffering, bandwidth, or firmware jokes.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

`main.ts` (Node 22) validates the line (1–200 characters, single line, not only whitespace) and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`. It writes only to the output directory, never deletes it, uses no network, and resolves paths relative to the script file, so it runs identically from any working directory and produces byte-identical output on repeated runs.
