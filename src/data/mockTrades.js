// ─── MOCK DATA GENERATORS ────────────────────────────────────────────────────
// Deterministic RNG for reproducible synthetic trade data (180 trades).

import { SYMBOLS, ORDER_TYPES } from "../utils/constants";

function rng(seed) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function generateTrades() {
  const r = rng(42);
  const trades = [];
  let now = Date.now();

  for (let i = 0; i < 180; i++) {
    const sym = SYMBOLS[Math.floor(r() * SYMBOLS.length)];
    const side = r() > 0.48 ? "LONG" : "SHORT";
    const isWin = r() > 0.42;
    const pnl = isWin ? r() * 420 + 8 : -(r() * 280 + 5);
    const fee = r() * 18 + 2;
    const size = r() * 9000 + 500;
    const dur = Math.floor(r() * 14400 + 60);
    const orderType = ORDER_TYPES[Math.floor(r() * ORDER_TYPES.length)];
    const entryTs = now - Math.floor(r() * 86400000 * 180);
    const exitTs = entryTs + dur * 1000;
    now = Math.min(now, entryTs);

    trades.push({
      id: `TRD-${String(i + 1).padStart(4, "0")}`,
      symbol: sym,
      side,
      pnl: parseFloat(pnl.toFixed(2)),
      fee: parseFloat(fee.toFixed(2)),
      size: parseFloat(size.toFixed(2)),
      orderType,
      entryTs,
      exitTs,
      duration: dur,
      isWin,
      leverage: Math.floor(r() * 9) * 5 + 5,
      note: "",
    });
  }

  return trades.sort((a, b) => b.exitTs - a.exitTs);
}

export const ALL_TRADES = generateTrades();
