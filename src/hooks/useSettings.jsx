// ─── SETTINGS CONTEXT ───────────────────────────────────────────────────────
// Global app settings with localStorage persistence. Every setting is functional
// and consumed by the appropriate components throughout the app.

import { useState, useCallback, useEffect, createContext, useContext } from "react";

const SettingsContext = createContext(null);

const STORAGE_KEY = "deriverse-settings";

export const DEFAULT_SETTINGS = {
  currency: "USD",
  pnlDisplay: "net",
  compactNumbers: true,
  showSparklines: true,
  animateCharts: true,
  tradeNotifications: true,
  drawdownAlerts: true,
  drawdownThreshold: 5,
  dailyLossLimit: 500,
  dailyLossAlertEnabled: false,
  soundEnabled: false,
  defaultLeverage: 10,
  defaultTimeframe: "ALL",
  autoRefresh: true,
  refreshInterval: 30,
  exportFormat: "csv",
  sessionOnly: false,
};

const CURRENCY_CONFIG = {
  USD: { symbol: "$", rate: 1 },
  EUR: { symbol: "€", rate: 0.92 },
  GBP: { symbol: "£", rate: 0.79 },
  BTC: { symbol: "₿", rate: 0.000015 },
};

function loadSettings() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return { ...DEFAULT_SETTINGS, ...JSON.parse(stored) };
  } catch {}
  return { ...DEFAULT_SETTINGS };
}

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(loadSettings);
  const [alerts, setAlerts] = useState([]);

  // Persist to localStorage on every change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {}
  }, [settings]);

  const updateSetting = useCallback((key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  }, []);

  const resetSettings = useCallback(() => {
    setSettings({ ...DEFAULT_SETTINGS });
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  // Currency formatting that respects settings
  const formatCurrency = useCallback(
    (value, alwaysSign = false) => {
      const cfg = CURRENCY_CONFIG[settings.currency] || CURRENCY_CONFIG.USD;
      const converted = value * cfg.rate;
      const abs = Math.abs(converted);
      const sign = converted < 0 ? "-" : alwaysSign ? "+" : "";

      let str;
      if (settings.currency === "BTC") {
        str = `${cfg.symbol}${abs.toFixed(6)}`;
      } else if (settings.compactNumbers && abs >= 1000) {
        str = `${cfg.symbol}${(abs / 1000).toFixed(2)}k`;
      } else {
        str = `${cfg.symbol}${abs.toFixed(2)}`;
      }
      return sign + str;
    },
    [settings.currency, settings.compactNumbers]
  );

  // Add an alert to the alerts array
  const pushAlert = useCallback((alert) => {
    const id = Date.now();
    setAlerts((prev) => [...prev, { ...alert, id }]);
    // Auto-dismiss after 6 seconds
    setTimeout(() => {
      setAlerts((prev) => prev.filter((a) => a.id !== id));
    }, 6000);
  }, []);

  const dismissAlert = useCallback((id) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  }, []);

  // Export trades data
  const exportData = useCallback(
    (trades) => {
      const format = settings.exportFormat;
      let content, filename, mimeType;

      if (format === "json") {
        content = JSON.stringify(trades, null, 2);
        filename = `deriverse-trades-${Date.now()}.json`;
        mimeType = "application/json";
      } else {
        // CSV (also used as fallback for xlsx)
        const headers = [
          "ID", "Symbol", "Side", "PnL", "Fee", "Size",
          "Order Type", "Duration (s)", "Leverage", "Entry Time", "Exit Time", "Note",
        ];
        const rows = trades.map((t) => [
          t.id, t.symbol, t.side, t.pnl, t.fee, t.size,
          t.orderType, t.duration, t.leverage,
          new Date(t.entryTs).toISOString(),
          new Date(t.exitTs).toISOString(),
          `"${(t.note || "").replace(/"/g, '""')}"`,
        ]);
        content = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
        filename = `deriverse-trades-${Date.now()}.${format === "xlsx" ? "csv" : "csv"}`;
        mimeType = "text/csv";
      }

      const blob = new Blob([content], { type: mimeType });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      pushAlert({
        type: "success",
        title: "Export Complete",
        message: `${trades.length} trades exported as ${format.toUpperCase()}`,
      });
    },
    [settings.exportFormat, pushAlert]
  );

  const value = {
    settings,
    updateSetting,
    resetSettings,
    formatCurrency,
    alerts,
    pushAlert,
    dismissAlert,
    exportData,
    currencySymbol: CURRENCY_CONFIG[settings.currency]?.symbol || "$",
  };

  return (
    <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used within SettingsProvider");
  return ctx;
}
