# AGENT.md — solana-one-liner-open

Build notes for the Makefun "The Solana One-Liner Open" entry (u-hamsyh-the-solana-one-liner-open-d06f1b73).

- `main.ts` is the whole program: it asserts the line is exactly 142 characters with no newline, creates `/output`, and writes the line to `/output/entry.txt` with no trailing newline.
- The line pitches the Solana network itself — no coin, no price, no return.
- Node 22 runs TypeScript as-is; no build step, no dependencies, no network.
- Verify with `node main.ts`, then byte-check `/output/entry.txt` (`wc -c` should read 144 — 142 chars, with the em dash counting 2 bytes in UTF-8).
