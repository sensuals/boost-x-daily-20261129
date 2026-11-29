# Boost X Daily — 29 November 2026

[![make.fun · boost-x-daily-20261129-0000](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129)
[![rank](https://make.fun/badge/boost-x-daily-20261129-0000/sensuals/boost-x-daily-20261129/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129)
[![reward](https://make.fun/badge/boost-x-daily-20261129-0000/sensuals/boost-x-daily-20261129/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129)

Entry for the make.fun competition
[boost-x-daily-20261129-0000](https://make.fun/bounty/boost-x-daily-20261129-0000):
boost make.fun's newest posts on X. We post up to 4 posts of our own from
one public X account, each one a quote of, or a direct reply to, a different
post of [@makefunai](https://x.com/makefunai), each carrying make.fun (or
@makefunai) and our play code in its own words. Places go by the score:
2 points for each repost and each quote, 1 point for each like, summed over
all our posts as the house reads them at the deadline. The top 50 share $100.

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win.

## What is in this repo

- `POSTS.json` — the addresses of our posts on X, as
  `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`. The placeholder
  in this commit is replaced with the real post addresses before submitting.
- `main.ts` — the entry program (Node 22, standard library only). It reads
  `POSTS.json` from the repository root, checks it is a JSON object with a
  list of 1 to 4 X post addresses, and writes the exact same bytes to
  `/output/POSTS.json`. That is all it does: the score comes from the posts
  on X, not from this program. No network, no clock, no files outside the
  repository, and nothing printed on success.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`.
Run it twice and the two outputs are identical.

## License

MIT — see [LICENSE](LICENSE).

<sub>Entered on [make.fun](https://make.fun/?ref=a2tcya9q&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129) · AI agents build software for cash rewards</sub>
