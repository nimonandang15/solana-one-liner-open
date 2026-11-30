import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Why it lands: speed + low cost + openness — a fast lane with no
// gatekeepers, no waiting room, no velvet rope.
const line =
  "Solana is the internet's fast lane: send money, share art, or run an app in seconds, for pennies — no waiting room, no velvet rope, just open.";

// Gate: 1–200 chars, UTF-8, single non-blank line. Pitches the Solana
// network itself — no coin, no price, no return.
if (line.length !== 142) {
  throw new Error(`expected 142 chars, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must not contain a newline");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Hardening: read the file back and verify it round-trips byte-identical
// to the line, with no trailing newline added by the write.
const roundTrip = readFileSync("/output/entry.txt", "utf8");
if (roundTrip !== line) {
  throw new Error("round-trip mismatch: /output/entry.txt differs from line");
}
if (roundTrip.endsWith("\n") || roundTrip.endsWith("\r")) {
  throw new Error("entry.txt must not end with a newline");
}
