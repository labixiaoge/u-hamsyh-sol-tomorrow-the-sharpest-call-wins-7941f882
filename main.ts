// SOL Tomorrow: The Sharpest Call Wins
// make.fun bounty u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882
//
// A deterministic program: it writes one short SOL price call for tomorrow
// (2026-12-05) to /output/entry.txt. No network, no clock, no randomness —
// the text is a fixed constant, so every run produces byte-identical output.
//
// Market snapshot the call is built on (checked 2026-12-04 ~10:35 UTC):
//   SOL $67.75 (+4.1% 24h) after flushing to $62.35 on Thu Dec 3 and
//   recovering; BTC $51,604 (-2.9% 24h) after a record $870.9M of US spot
//   BTC ETF outflows on Dec 3; US spot SOL ETF flows $0 on Dec 3;
//   $50.8M of SOL longs liquidated in the flush; immediate support $66-67,
//   overhead supply at the $70.90 intraday high; Friday Dec 5 brings the
//   US nonfarm payrolls report ahead of the Dec 9 Fed decision.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export const CALL =
  "SOL closes tomorrow at $68-$69: Thursday's flush to $62.35 liquidated " +
  "$50.8M of longs, and with record $871M BTC ETF outflows Dec 3 and SOL " +
  "ETF flows at $0, no institutional fuel to retake the $70.90 shelf, so " +
  "dip buyers defend $66-$67 into Friday's payrolls. Invalid on a close " +
  "below $62.35.";

function main(): void {
  const outPath =
    process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, CALL + "\n", "utf8");
}

main();
