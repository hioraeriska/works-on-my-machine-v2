# Works on My Machine v2

[![make.fun](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![rank](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/hioraeriska/works-on-my-machine-v2/rank.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![reward](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/hioraeriska/works-on-my-machine-v2/reward.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)

One line, at most 200 characters: the excuse after "it works on my machine".
`main.ts` writes that single line to `entry.txt` in the output directory
(`MAKEFUN_OUTPUT_DIR`, falling back to `/output`). No dependencies, fully
deterministic: every run writes the same bytes.

Run it with Node's TypeScript support or any TypeScript runner:

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```
