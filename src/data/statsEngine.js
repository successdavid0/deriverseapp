// ─── STATISTICS ENGINE ───────────────────────────────────────────────────────
// Pure functions that compute all analytics from a raw trades array.
// Every function is referentially transparent — same input always yields same output.

export function calcStats(trades) {
  if (!trades.length) return null;

  const wins = trades.filter((t) => t.isWin);
  const losses = trades.filter((t) => !t.isWin);
  const totalPnl = trades.reduce((s, t) => s + t.pnl, 0);
  const totalFees = trades.reduce((s, t) => s + t.fee, 0);
  const totalVolume = trades.reduce((s, t) => s + t.size, 0);
  const winRate = (wins.length / trades.length) * 100;
  const avgWin = wins.length
    ? wins.reduce((s, t) => s + t.pnl, 0) / wins.length
    : 0;
  const avgLoss = losses.length
    ? losses.reduce((s, t) => s + t.pnl, 0) / losses.length
    : 0;
  const avgDuration =
    trades.reduce((s, t) => s + t.duration, 0) / trades.length;
  const longTrades = trades.filter((t) => t.side === "LONG");
  const shortTrades = trades.filter((t) => t.side === "SHORT");
  const maxGain = Math.max(...trades.map((t) => t.pnl));
  const maxLoss = Math.min(...trades.map((t) => t.pnl));
  const profitFactor =
    wins.length && losses.length
      ? Math.abs(
          wins.reduce((s, t) => s + t.pnl, 0) /
            losses.reduce((s, t) => s + t.pnl, 0)
        )
      : 0;

  // Max drawdown calculation via equity peak tracking
  let peak = 0;
  let maxDD = 0;
  let running = 0;
  const sorted = [...trades].sort((a, b) => a.exitTs - b.exitTs);
  const cumPnl = sorted.map((t) => {
    running += t.pnl;
    return running;
  });
  for (const cp of cumPnl) {
    if (cp > peak) peak = cp;
    const dd = peak - cp;
    if (dd > maxDD) maxDD = dd;
  }

  return {
    totalPnl,
    totalFees,
    totalVolume,
    winRate,
    avgWin,
    avgLoss,
    avgDuration,
    longTrades: longTrades.length,
    shortTrades: shortTrades.length,
    maxGain,
    maxLoss,
    profitFactor,
    maxDrawdown: maxDD,
    totalTrades: trades.length,
    wins: wins.length,
    losses: losses.length,
  };
}

export function getDailyPnl(trades) {
  const map = {};
  [...trades]
    .sort((a, b) => a.exitTs - b.exitTs)
    .forEach((t) => {
      const d = new Date(t.exitTs).toDateString();
      if (!map[d]) map[d] = { date: t.exitTs, pnl: 0, trades: 0 };
      map[d].pnl += t.pnl;
      map[d].trades++;
    });
  return Object.values(map);
}

export function getCumPnl(trades) {
  let cum = 0;
  return [...trades]
    .sort((a, b) => a.exitTs - b.exitTs)
    .map((t) => {
      cum += t.pnl;
      return { ts: t.exitTs, pnl: cum, tradePnl: t.pnl };
    });
}

export function getHourlyPnl(trades) {
  const hours = Array.from({ length: 24 }, (_, i) => ({
    hour: i,
    pnl: 0,
    count: 0,
  }));
  trades.forEach((t) => {
    const h = new Date(t.exitTs).getHours();
    hours[h].pnl += t.pnl;
    hours[h].count++;
  });
  return hours;
}

// Generate OHLC candlestick data from daily PnL (simulates equity candles)
export function getDailyCandlesticks(trades) {
  const sorted = [...trades].sort((a, b) => a.exitTs - b.exitTs);
  const dayMap = {};
  sorted.forEach((t) => {
    const key = new Date(t.exitTs).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    if (!dayMap[key]) dayMap[key] = { trades: [], ts: t.exitTs };
    dayMap[key].trades.push(t);
  });

  let runningEquity = 10000;
  const candles = [];

  Object.entries(dayMap).forEach(([label, { trades: dayTrades, ts }]) => {
    const open = runningEquity;
    let high = open;
    let low = open;
    let current = open;

    dayTrades.forEach((t) => {
      current += t.pnl;
      if (current > high) high = current;
      if (current < low) low = current;
    });

    const close = current;
    runningEquity = close;

    candles.push({
      label,
      ts,
      open: parseFloat(open.toFixed(2)),
      high: parseFloat(high.toFixed(2)),
      low: parseFloat(low.toFixed(2)),
      close: parseFloat(close.toFixed(2)),
      volume: dayTrades.length,
      pnl: parseFloat((close - open).toFixed(2)),
    });
  });

  return candles;
}

// Generate weekly OHLC candles from trade data
export function getWeeklyCandlesticks(trades) {
  const sorted = [...trades].sort((a, b) => a.exitTs - b.exitTs);
  const weekMap = {};
  sorted.forEach((t) => {
    const d = new Date(t.exitTs);
    const weekStart = new Date(d);
    weekStart.setDate(d.getDate() - d.getDay());
    const key = weekStart.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    if (!weekMap[key]) weekMap[key] = { trades: [], ts: t.exitTs };
    weekMap[key].trades.push(t);
  });

  let runningEquity = 10000;
  const candles = [];

  Object.entries(weekMap).forEach(([label, { trades: weekTrades, ts }]) => {
    const open = runningEquity;
    let high = open;
    let low = open;
    let current = open;

    weekTrades.forEach((t) => {
      current += t.pnl;
      if (current > high) high = current;
      if (current < low) low = current;
    });

    const close = current;
    runningEquity = close;

    candles.push({
      label,
      ts,
      open: parseFloat(open.toFixed(2)),
      high: parseFloat(high.toFixed(2)),
      low: parseFloat(low.toFixed(2)),
      close: parseFloat(close.toFixed(2)),
      volume: weekTrades.length,
      pnl: parseFloat((close - open).toFixed(2)),
    });
  });

  return candles;
}
