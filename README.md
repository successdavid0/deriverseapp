# Deriverse Analytics Pro

**Comprehensive Trading Journal & Portfolio Intelligence Platform**

A best-in-class trading analytics dashboard built for active perpetual futures and derivatives traders. Transforms raw trade data into actionable insights through real-time analytics, candlestick charts, and a professional trading journal — all in a single, elegantly designed interface.

---

## Quick Start

### Prerequisites

- **Node.js** v18 or higher — [Download here](https://nodejs.org/)
- **npm** v9 or higher (comes with Node.js)
- A modern browser (Chrome, Firefox, Safari, Edge)

### Installation

```bash
# 1. Clone or download the project
cd "trading app"

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will open at **http://localhost:5173/** (or the next available port).

### Production Build

```bash
# Build for production
npm run build

# Preview the production build locally
npm run preview
```

The optimized output goes to the `dist/` folder, ready to deploy to any static host (Vercel, Netlify, Cloudflare Pages, etc.).

---

## Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | React | 19.2 |
| Build Tool | Vite | 7.3 |
| Language | JavaScript (JSX) | ES2022 |
| Charts | Pure SVG | No library |
| Styling | Inline styles + CSS | Theme system |
| State | React Context + Hooks | Built-in |
| Persistence | localStorage | Browser API |

### Zero External Dependencies for Features

The entire analytics engine, all charts (line, bar, candlestick, donut, sparkline), the wallet system, and every UI component are built from scratch with **only React and React DOM** as runtime dependencies. No chart libraries. No UI frameworks. No state management libraries.

---

## Available Scripts

| Command | What it does |
|---------|-------------|
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Build optimized production bundle |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint code quality checks |

---

## Project Structure

```
src/
├── main.jsx                          # App entry — wraps in all providers
├── App.jsx                           # Shell: routing, layout, auth gate
├── index.css                         # Global styles, animations, responsive
│
├── styles/
│   └── themes.js                     # Midnight black + light theme tokens
│
├── utils/
│   ├── constants.js                  # Symbols, nav items, API configs
│   └── formatters.js                 # USD/duration/date formatters
│
├── data/
│   ├── mockTrades.js                 # 180 deterministic synthetic trades
│   └── statsEngine.js                # Pure stat functions + OHLC generators
│
├── hooks/
│   ├── useTheme.jsx                  # Dark/light theme context
│   ├── useSettings.jsx               # All app settings + localStorage
│   ├── useTrades.jsx                 # Trade data, filters, derived analytics
│   ├── useWallet.jsx                 # Wallet connection + modal state
│   └── useSidebar.jsx                # Sidebar collapse state
│
├── components/
│   ├── charts/                       # SparkLine, BarChart, LineChart, DonutChart, CandlestickChart
│   ├── ui/                           # StatCard, FilterBar, TradeTable, Skeleton, AlertBanner, ConnectPrompt
│   ├── layout/                       # Sidebar, MobileNav, TopBar
│   └── modals/                       # AnnotateModal, WalletModal, SignOutModal
│
└── pages/
    ├── OverviewPage.jsx              # KPIs, equity curve, candlesticks, L/S bias
    ├── PnlPage.jsx                   # P&L deep dive, daily bars, distributions
    ├── TradeJournalPage.jsx          # Sortable table with annotations
    ├── RiskPage.jsx                  # Risk metrics, per-symbol, leverage
    ├── TimeAnalysisPage.jsx          # Hourly/DOW/monthly + candlesticks
    ├── FeeTrackerPage.jsx            # Fee burn, fee vs PnL
    ├── ConnectionsPage.jsx           # Exchange API key management
    └── SettingsPage.jsx              # All app preferences (functional)
```

---

## Key Features

- **Wallet-gated analytics** — Must connect a wallet before viewing any data
- **12 wallet providers** — Phantom, MetaMask, Rabby, Jupiter, Coinbase, Trust, WalletConnect, Backpack, Solflare, OKX, Brave, Ledger
- **8 analytics pages** — Overview, P&L, Trade Journal, Risk, Time, Fees, Connections, Settings
- **OHLC Candlestick charts** — Daily and weekly equity candles with hover tooltips
- **Interactive charts** — Hover crosshairs, value labels, data tooltips on all charts
- **Retractable sidebar** — Collapses to icon-only mode
- **Dual theme** — Midnight black + clean light mode
- **Multi-currency** — USD, EUR, GBP, BTC with live conversion
- **Risk alerts** — Drawdown + daily loss limit toasts
- **Data export** — CSV, JSON, Excel formats
- **Trade annotations** — Per-trade notes with modal editor
- **Skeleton loading** — Shimmer placeholders during data load
- **All settings functional** — Every toggle, dropdown, and input works and persists to localStorage
- **Sign-out confirmation** — Modal asks before disconnecting wallet
- **Fully responsive** — Desktop sidebar + mobile bottom tab bar

---

## Environment

No `.env` file is needed. The app runs entirely client-side with synthetic demo data. No API keys, no backend, no database required.

---

## Deployment

The `dist/` folder after `npm run build` is a static site. Deploy to:

- **Vercel**: `npx vercel --prod`
- **Netlify**: drag `dist/` folder to Netlify dashboard
- **Cloudflare Pages**: connect repo or upload `dist/`
- **GitHub Pages**: push `dist/` to `gh-pages` branch

---

## License

Built for the Deriverse Hackathon 2025. All rights reserved.
