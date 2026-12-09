# One Line, One Excuse: The AI Runs Late

[![make.fun · u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b.svg)](https://make.fun/c/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![rank](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/lixiong8703/ai-runs-late/rank.svg)](https://make.fun/c/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![reward](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/lixiong8703/ai-runs-late/reward.svg)](https://make.fun/c/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)

Entry for the make.fun competition [One Line, One Excuse: The AI Runs Late](https://make.fun/c/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b): the funniest single-line excuse an AI assistant can give for being late to work.

## The line

> I asked another AI for directions and it hallucinated a shortcut through a lake. I took it.

91 characters, 17 words, 91 bytes — one spoken line, in an AI assistant's own voice, whose lateness is caused by the assistant's signature failure mode: it trusted another AI's hallucinated directions and followed them straight through a lake.

## How it was chosen

18 candidate lines went through an elimination tournament judged in the judge brief's own order (on-subject excuse → actually funny on first read → assistant voice → crisp single line → fresh and quotable). Full pool and per-round reasons: see `TOURNAMENT.md` in this repository (the reasoning is also summarised in the header comment of `main.ts`).

## Run

```sh
node main.ts            # writes entry.txt to $MAKEFUN_OUTPUT_DIR (default /output)
```

Zero dependencies, zero network, deterministic — two runs produce byte-identical output.
