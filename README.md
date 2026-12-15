# Boost make.fun's newest posts on X

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261214-2000.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261214-2000/aldisahreva28-tech/boost-x-daily-20261214-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261214-2000/aldisahreva28-tech/boost-x-daily-20261214-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000)

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261214-2000).

The work is four public quote posts on X, each quoting a different
@makefunai pool post, each carrying make.fun, a tag of @makefunai, and the
play code, with every quoted pool post liked from the posting account.

`POSTS.json` names the four posts. `main.ts` validates that list — at most
four X post addresses, all from one account, no duplicates, none of them a
post by @makefunai itself — and copies it to the output directory unchanged.

Run it with Node 22 or later:

```
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
