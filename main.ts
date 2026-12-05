// Bitcoin Closing Price on 7 December — make.fun entry (program/v1).
//
// Deterministic by design: no wall clock, no randomness, no network,
// no model calls, no environment secrets. The program writes exactly one
// short text — one exact Bitcoin price plus one sentence of reasoning —
// to /output/entry.txt, where the sealed gate scorer checks it is UTF-8
// text of 1 to 240 characters.
//
// The call is derived from the Binance BTC/USDT daily candles published
// before the entry was built:
//   * 4 Dec 2026: open $52,853.16, high $53,637.54, low $42,000.00,
//     close $45,500.00 (-13.91% on the day).
//   * The $42,000 low printed at 23:05 UTC on 4 Dec; buyers stepped in
//     and the price bounced to about $45,250 by 23:24 UTC.
//   * $3.62B of positions were liquidated in 24 hours, clearing the
//     leveraged longs that had been buying the dip.
//   * 5 Dec: price consolidated around $43,000-$44,700, bouncing back
//     above $44,000 on the strongest Coinbase bids since February.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// --- The price call -------------------------------------------------------
// Midpoint of the flush low and the 4 December close:
//   ($42,000 + $45,500) / 2 = $43,750.
// A close at the midpoint says the flush is absorbed but the bounce is
// capped: dip buyers defend the $42,000 shelf, sellers fade every push
// toward the $45,500 close.
const FLUSH_LOW_USD = 42000;
const DEC4_CLOSE_USD = 45500;
const PRICE_USD = (FLUSH_LOW_USD + DEC4_CLOSE_USD) / 2; // 43750

// --- The reasoning --------------------------------------------------------
// One sentence naming the levels ($42,000 shelf, $45,500 close), the
// catalyst ($3.62B of liquidations clearing leveraged longs) and the flow
// (dip buyers defending, sellers fading pushes toward the close).
const REASON =
  "the midpoint of the $42,000 flush low and the $45,500 4 December close, " +
  "as dip buyers defend the $42,000 shelf while sellers fade pushes " +
  "to $45,500 after $3.62B of liquidations cleared leveraged longs";

// Format with a thousands separator without depending on locale data.
function formatUsd(value: number): string {
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

const ENTRY = `Bitcoin closes 7 December at $${formatUsd(PRICE_USD)}, ${REASON}.`;

// --- Write the entry ------------------------------------------------------
// The grader runs the program in a sandbox and reads /output/entry.txt.
const OUTPUT_PATH = "/output/entry.txt";
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${OUTPUT_PATH}`);
console.log(ENTRY);

