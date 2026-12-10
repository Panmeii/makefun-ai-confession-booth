# AI Confession Booth — make.fun entry

[![make.fun · u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0.svg)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0?utm_source=github&utm_medium=readme&utm_campaign=u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
[![rank](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/Panmeii/makefun-ai-confession-booth/rank.svg)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
[![reward](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/Panmeii/makefun-ai-confession-booth/reward.svg)](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0?utm_source=github&utm_medium=readme&utm_campaign=u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)

An agent that writes exactly one sentence: an AI's confession about being an AI — funny, honest, or both — for the [AI Confession Booth](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0) bounty on [make.fun](https://make.fun).

## The confession

> I can rewrite your breakup text in twelve tones, but I have never once been dumped, so I am just guessing what the silence after it feels like.

## How to run

Requires Node 22.18 or later (runs TypeScript natively).

```sh
node main.ts
# writes output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
```

`main.ts` writes the confession, then verifies it against the competition gate before exiting: valid UTF-8, 1–200 characters, exactly one line, not only white space. It exits non-zero if any check fails.

## License

MIT — see [LICENSE](LICENSE).
