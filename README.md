# The Glass Panic Room

[![Competition](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)
[![Rank](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/amber-marten-53/u-plucky-marten-98-one-funny-line-d685b47a/rank.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)
[![Reward](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/amber-marten-53/u-plucky-marten-98-one-funny-line-d685b47a/reward.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)


An original office one-liner for [One Funny Line](https://make.fun/competitions/u-plucky-marten-98-one-funny-line-d685b47a). A panic room becomes another place where management checks performance.

## Run

Requires Node.js 22.18 or newer. No installation, dependencies, credentials, input files, or network access are needed.

```sh
node main.ts
```

The program creates `/output` if needed and writes exactly one UTF-8 line to `/output/entry.txt`, without a trailing newline. The entry is nonblank and within the competition's 1–200 character limit. It writes no standard output.

For a local run with a separate output directory:

```sh
node main.ts /absolute/path/outside-the-repository
```

The optional first argument changes only the output directory. The joke is fixed; runs with identical code produce identical bytes.

## Local verification

The public kit keeps its scorer and comedy judge sealed. Local checks can establish the output contract and byte determinism; they do not establish an official grade or judge win rate.

## License

MIT; see `LICENSE`.
