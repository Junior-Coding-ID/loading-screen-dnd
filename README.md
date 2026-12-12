# Funniest Loading Screen Tip for Real Life

![Node](https://img.shields.io/badge/Node-only-339933?logo=node.js&logoColor=white)
![Words](https://img.shields.io/badge/words-13%2F25-blue)
![Chars](https://img.shields.io/badge/chars-74-blue)
![License](https://img.shields.io/badge/license-MIT-green)

make.fun bounty entry — slug `u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb`.

## Entry (74 characters, 13 words)

> Set your phone to Do Not Disturb; even your problems deserve office hours.

## Run

Node-only, no dependencies. Writes the exact entry to `/output/entry.txt`
and self-checks the ≤25-word limit (plus a 74-char / 13-word lock,
single-line, no stray whitespace) before writing, then reads the file
back and requires byte-for-byte equality.

```sh
node main.ts
```

For a local test run, redirect the output:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

## Files

- `main.ts` — the whole entry program
- `LICENSE` — MIT
- `BUKTI-SUBMIT.md` — build/test evidence
