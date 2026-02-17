// ─── FORMATTING UTILITIES ────────────────────────────────────────────────────
// Pure formatting functions for currency, percentages, durations, and dates.

export const fmt = {
  usd: (v, always = false) => {
    const abs = Math.abs(v);
    const str =
      abs >= 1000 ? `$${(abs / 1000).toFixed(2)}k` : `$${abs.toFixed(2)}`;
    return (v < 0 ? "-" : always ? "+" : "") + str;
  },

  pct: (v) => `${v >= 0 ? "+" : ""}${v.toFixed(2)}%`,

  dur: (s) => {
    if (s < 60) return `${s}s`;
    if (s < 3600) return `${Math.floor(s / 60)}m`;
    if (s < 86400)
      return `${Math.floor(s / 3600)}h ${Math.floor((s % 3600) / 60)}m`;
    return `${Math.floor(s / 86400)}d`;
  },

  dt: (ts) =>
    new Date(ts).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "2-digit",
    }),

  time: (ts) =>
    new Date(ts).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    }),

  num: (v) => new Intl.NumberFormat().format(v),
};
