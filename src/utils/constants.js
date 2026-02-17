// ─── APPLICATION CONSTANTS ───────────────────────────────────────────────────

export const SYMBOLS = [
  "BTC-PERP",
  "ETH-PERP",
  "SOL-PERP",
  "ARB-PERP",
  "DOGE-PERP",
  "WIF-PERP",
  "JUP-PERP",
  "TIA-PERP",
];

export const ORDER_TYPES = ["Market", "Limit", "Stop-Market", "TP/SL"];

export const DATE_RANGES = ["1D", "7D", "30D", "90D", "ALL"];

export const DATE_RANGE_MS = {
  "1D": 86400000,
  "7D": 604800000,
  "30D": 2592000000,
  "90D": 7776000000,
  ALL: Infinity,
};

export const TRADES_PER_PAGE = 12;

export const NAV_ITEMS = [
  { id: "overview", label: "Overview", icon: "◈" },
  { id: "pnl", label: "P&L Analysis", icon: "⟜" },
  { id: "trades", label: "Trade Journal", icon: "≡" },
  { id: "risk", label: "Risk & Stats", icon: "◎" },
  { id: "time", label: "Time Analysis", icon: "⏱" },
  { id: "fees", label: "Fee Tracker", icon: "⊕" },
  { id: "api", label: "Connections", icon: "⚡" },
  { id: "settings", label: "Settings", icon: "⚙" },
];

export const API_CONFIGS = [
  {
    id: "deriverse",
    name: "Deriverse",
    icon: "◈",
    desc: "Connect your Deriverse trading account",
    fields: ["API Key", "Secret Key", "Passphrase"],
    color: "#FAFAFA",
  },
  {
    id: "binance",
    name: "Binance",
    icon: "⬡",
    desc: "Binance Futures & Spot trading data",
    fields: ["API Key", "Secret Key"],
    color: "#FFB830",
  },
  {
    id: "bybit",
    name: "Bybit",
    icon: "◇",
    desc: "Bybit perpetuals and derivatives",
    fields: ["API Key", "Secret Key"],
    color: "#F7A600",
  },
  {
    id: "okx",
    name: "OKX",
    icon: "◉",
    desc: "OKX unified account trading history",
    fields: ["API Key", "Secret Key", "Passphrase"],
    color: "#00E5A0",
  },
  {
    id: "deribit",
    name: "Deribit",
    icon: "◆",
    desc: "Deribit options & futures",
    fields: ["Client ID", "Client Secret"],
    color: "#A78BFA",
  },
  {
    id: "hyperliquid",
    name: "Hyperliquid",
    icon: "▲",
    desc: "Hyperliquid on-chain perps via wallet",
    fields: ["Wallet Address", "Private Key"],
    color: "#FF6B6B",
  },
];
