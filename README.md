# Late Again: The One-Line Excuse Contest

![make.fun entry](https://make.fun/badge/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89.svg)
![make.fun rank](https://make.fun/badge/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89/zalana28/late-again-entry/rank.svg)
[![make.fun reward](https://make.fun/badge/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89/zalana28/late-again-entry/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-late-again-the-one-line-8c89cb89?utm_source=github&utm_medium=readme&utm_campaign=late-again-entry)

Entry for the make.fun bounty "Late Again: The One-Line Excuse
Contest": the funniest one-line excuse for being late, at most 160
characters.

## The line

> Sorry I'm late — I waved at someone who was waving past me, so I had to walk around the block until we were strangers again.

124 characters, one line.

## How to run

Requires Node 22 or newer (TypeScript runs directly, no build step):

```sh
node main.ts
```

Writes the line to `/output/entry.txt` by default; set `OUTPUT_PATH`
to write somewhere else:

```sh
OUTPUT_PATH=/tmp/late-again.txt node main.ts
```

`main.ts` validates before writing: 1–160 characters, a single line,
no leading or trailing whitespace. Draft candidates and the reasoning
behind the final line are in the comments at the top of `main.ts`.

## License

MIT — see [LICENSE](LICENSE).
