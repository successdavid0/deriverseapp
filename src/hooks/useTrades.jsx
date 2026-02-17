import { useState, useMemo, useCallback, useEffect, useRef, createContext, useContext } from "react";
import { ALL_TRADES } from "../data/mockTrades";
import { SYMBOLS, DATE_RANGE_MS } from "../utils/constants";
import {
  calcStats,
  getCumPnl,
  getDailyPnl,
  getHourlyPnl,
  getDailyCandlesticks,
  getWeeklyCandlesticks,
} from "../data/statsEngine";
import { useSettings } from "./useSettings";

const TradesContext = createContext(null);

export function TradesProvider({ children }) {
  const { settings, pushAlert } = useSettings();
  const [trades, setTrades] = useState(ALL_TRADES);
  const [selectedSymbols, setSelectedSymbols] = useState(SYMBOLS);
  const [dateRange, setDateRange] = useState(settings.defaultTimeframe);
  const alertedRef = useRef({ drawdown: false, dailyLoss: false });

  // Sync default timeframe when setting changes
  useEffect(() => {
    setDateRange(settings.defaultTimeframe);
  }, [settings.defaultTimeframe]);

  // ─── Filtered trades (single source of truth) ───────────────────────
  const filteredTrades = useMemo(() => {
    const now = Date.now();
    const cutoff = DATE_RANGE_MS[dateRange] || Infinity;
    return trades.filter(
      (t) => selectedSymbols.includes(t.symbol) && now - t.exitTs <= cutoff
    );
  }, [trades, selectedSymbols, dateRange]);

  // ─── Derived analytics ─────────────────────────────────────────────
  const stats = useMemo(() => calcStats(filteredTrades), [filteredTrades]);
  const cumPnlData = useMemo(() => getCumPnl(filteredTrades), [filteredTrades]);
  const dailyPnlData = useMemo(() => getDailyPnl(filteredTrades), [filteredTrades]);
  const hourlyData = useMemo(() => getHourlyPnl(filteredTrades), [filteredTrades]);
  const dailyCandles = useMemo(() => getDailyCandlesticks(filteredTrades), [filteredTrades]);
  const weeklyCandles = useMemo(() => getWeeklyCandlesticks(filteredTrades), [filteredTrades]);

  // ─── Symbol breakdown ──────────────────────────────────────────────
  const symbolStats = useMemo(() => {
    return SYMBOLS.map((sym) => {
      const symTrades = filteredTrades.filter((t) => t.symbol === sym);
      const pnl = symTrades.reduce((s, t) => s + t.pnl, 0);
      const wins = symTrades.filter((t) => t.isWin).length;
      return {
        sym, pnl, count: symTrades.length,
        wr: symTrades.length ? (wins / symTrades.length) * 100 : 0,
      };
    }).filter((s) => s.count > 0).sort((a, b) => b.pnl - a.pnl);
  }, [filteredTrades]);

  const orderStats = useMemo(() => {
    const map = {};
    filteredTrades.forEach((t) => {
      if (!map[t.orderType]) map[t.orderType] = { pnl: 0, count: 0, wins: 0 };
      map[t.orderType].pnl += t.pnl;
      map[t.orderType].count++;
      if (t.isWin) map[t.orderType].wins++;
    });
    return Object.entries(map).map(([type, d]) => ({
      type, ...d, wr: (d.wins / d.count) * 100,
    }));
  }, [filteredTrades]);

  const feeBySymbol = useMemo(() => {
    const map = {};
    filteredTrades.forEach((t) => {
      if (!map[t.symbol]) map[t.symbol] = 0;
      map[t.symbol] += t.fee;
    });
    return Object.entries(map).map(([sym, fee]) => ({ sym, fee })).sort((a, b) => b.fee - a.fee);
  }, [filteredTrades]);

  const dowStats = useMemo(() => {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const map = days.map((d) => ({ day: d, pnl: 0, count: 0 }));
    filteredTrades.forEach((t) => {
      const d = new Date(t.exitTs).getDay();
      map[d].pnl += t.pnl;
      map[d].count++;
    });
    return map;
  }, [filteredTrades]);

  const cumFees = useMemo(() => {
    let cum = 0;
    return [...filteredTrades].sort((a, b) => a.exitTs - b.exitTs).map((t) => {
      cum += t.fee;
      return cum;
    });
  }, [filteredTrades]);

  // ─── Risk alert checks ────────────────────────────────────────────
  useEffect(() => {
    if (!stats) return;

    // Drawdown alert
    if (settings.drawdownAlerts && stats.maxDrawdown > 0 && stats.totalPnl !== 0) {
      const ddPct = (stats.maxDrawdown / Math.max(1, Math.abs(stats.totalPnl))) * 100;
      if (ddPct >= settings.drawdownThreshold && !alertedRef.current.drawdown) {
        alertedRef.current.drawdown = true;
        pushAlert({
          type: "warning",
          title: "Drawdown Alert",
          message: `Max drawdown has reached ${ddPct.toFixed(1)}% — exceeds your ${settings.drawdownThreshold}% threshold.`,
        });
      }
    }

    // Daily loss alert
    if (settings.dailyLossAlertEnabled) {
      const today = new Date().toDateString();
      const todayLoss = filteredTrades
        .filter((t) => new Date(t.exitTs).toDateString() === today && t.pnl < 0)
        .reduce((s, t) => s + Math.abs(t.pnl), 0);
      if (todayLoss >= settings.dailyLossLimit && !alertedRef.current.dailyLoss) {
        alertedRef.current.dailyLoss = true;
        pushAlert({
          type: "warning",
          title: "Daily Loss Limit Hit",
          message: `Today's losses ($${todayLoss.toFixed(2)}) reached your $${settings.dailyLossLimit} limit. Consider stopping for the day.`,
        });
      }
    }
  }, [stats, filteredTrades, settings, pushAlert]);

  // ─── Actions ──────────────────────────────────────────────────────
  const toggleSymbol = useCallback((sym) => {
    setSelectedSymbols((prev) =>
      prev.includes(sym) ? (prev.length > 1 ? prev.filter((s) => s !== sym) : prev) : [...prev, sym]
    );
  }, []);

  const handleAnnotate = useCallback((id, note) => {
    setTrades((ts) => ts.map((t) => (t.id === id ? { ...t, note } : t)));
  }, []);

  const clearTrades = useCallback(() => {
    setTrades([]);
    alertedRef.current = { drawdown: false, dailyLoss: false };
    pushAlert({
      type: "info",
      title: "Data Cleared",
      message: "All trade data and annotations have been removed.",
    });
  }, [pushAlert]);

  const restoreTrades = useCallback(() => {
    setTrades(ALL_TRADES);
    alertedRef.current = { drawdown: false, dailyLoss: false };
  }, []);

  const value = {
    trades, filteredTrades, selectedSymbols, dateRange, setDateRange,
    toggleSymbol, handleAnnotate, clearTrades, restoreTrades,
    stats, cumPnlData, dailyPnlData, hourlyData, symbolStats,
    orderStats, feeBySymbol, dowStats, cumFees, dailyCandles, weeklyCandles,
  };

  return (
    <TradesContext.Provider value={value}>{children}</TradesContext.Provider>
  );
}

export function useTrades() {
  const ctx = useContext(TradesContext);
  if (!ctx) throw new Error("useTrades must be used within TradesProvider");
  return ctx;
}
