# Deriverse Analytics Pro — Complete Feature Guide

**Everything you need to know about the platform, explained simply.**

---

## Table of Contents

1. [Getting Started](#1-getting-started)
2. [Connecting Your Wallet](#2-connecting-your-wallet)
3. [The Sidebar](#3-the-sidebar)
4. [Overview Dashboard](#4-overview-dashboard)
5. [P&L Analysis](#5-pl-analysis)
6. [Trade Journal](#6-trade-journal)
7. [Risk & Stats](#7-risk--stats)
8. [Time Analysis](#8-time-analysis)
9. [Fee Tracker](#9-fee-tracker)
10. [Exchange Connections](#10-exchange-connections)
11. [Settings](#11-settings)
12. [Alerts & Notifications](#12-alerts--notifications)
13. [Themes](#13-themes)
14. [Data Export](#14-data-export)
15. [Sign Out](#15-sign-out)

---

## 1. Getting Started

When you first open the app, you'll see a clean screen asking you to connect a wallet. **No data is shown until you connect** — this keeps your dashboard private and ensures everything ties back to your account.

The app comes pre-loaded with **180 demo trades** so you can explore every feature immediately without needing real trading data.

---

## 2. Connecting Your Wallet

### How to connect

1. Click the **"Connect Wallet"** button — it's in the sidebar at the bottom, and also shown as a big button in the center of the screen.
2. A modal pops up showing **12 supported wallets**:
   - **Phantom** — Solana's most popular wallet
   - **MetaMask** — The classic Ethereum/EVM wallet
   - **Rabby** — A smart EVM wallet with built-in security
   - **Jupiter** — Solana DEX aggregator wallet
   - **Coinbase Wallet** — Coinbase's self-custody wallet
   - **Trust Wallet** — Mobile-first multi-chain wallet
   - **WalletConnect** — Universal protocol that works with 300+ wallets
   - **Backpack** — Solana wallet by the Mad Lads team
   - **Solflare** — Solana wallet with staking support
   - **OKX Wallet** — OKX exchange's built-in wallet
   - **Brave Wallet** — Built into the Brave browser
   - **Ledger** — Hardware wallet for maximum security

3. You can **filter wallets** by category using the pills at the top: All, Popular, Solana, EVM, Mobile, Hardware.
4. Click any wallet to connect. You'll see a brief "Connecting..." state, then you're in.

### What happens after connecting

- Your **wallet name** appears at the bottom of the sidebar
- Your **USDC balance** ($12,847.53) is displayed
- Your **wallet address** is shown in shortened form
- A **green dot** indicates you're connected
- The full analytics dashboard becomes available

### Balance

Every wallet shows the same fixed balance of **$12,847.53 USDC**. This is consistent across all wallet types to keep the demo stable. In a production version, this would pull your real balance from the blockchain.

---

## 3. The Sidebar

The sidebar is your main navigation. It sits on the left side of the screen.

### Navigation items (top to bottom)

| Icon | Page | What it shows |
|------|------|---------------|
| ◈ | Overview | Your command center — all key metrics at a glance |
| ⟜ | P&L Analysis | Deep dive into profit and loss |
| ≡ | Trade Journal | Searchable table of every trade |
| ◎ | Risk & Stats | Risk metrics and per-symbol breakdown |
| ⏱ | Time Analysis | When you trade best and worst |
| ⊕ | Fee Tracker | How much you're paying in fees |
| ⚡ | Connections | Link your exchange accounts |
| ⚙ | Settings | Customize everything |

### Collapsing the sidebar

Click the **chevron arrow** (‹) at the top-right of the sidebar to collapse it. When collapsed:
- Only icons are shown (no text labels)
- The main content area gets wider
- Your balance shows as a compact "$12.8k"
- Click the arrow again (now pointing ›) to expand back

### Bottom section

At the bottom of the sidebar you'll find:
- **Theme toggle** — switch between dark and light mode
- **Connect Wallet / Balance** — your wallet status and USDC balance
- **Profile row** — your wallet name with a green "Pro Plan Active" indicator
- **Sign out button** — the small door-with-arrow icon to disconnect

### Mobile

On screens smaller than 768px, the sidebar disappears and is replaced by a **bottom tab bar** with the same navigation icons.

---

## 4. Overview Dashboard

This is your **command center**. It loads first and gives you everything at a glance.

### KPI Cards (top row)

Eight cards showing your most important numbers:

- **Total PnL** — Your overall profit/loss with a sparkline chart and trend arrow
- **Win Rate** — Percentage of winning trades (e.g., 57.2%) with W/L breakdown
- **Profit Factor** — How much you make per dollar lost. Above 1.5 = "Strong edge", 1-1.5 = "Profitable", below 1 = "Losing"
- **Total Volume** — Total dollar value of all your trades
- **Max Drawdown** — The biggest drop from a peak in your equity. Smaller is better.
- **Total Fees Paid** — Everything you've paid in trading fees
- **Avg Win** — Average profit on winning trades
- **Avg Duration** — How long your trades typically last

Each card has a subtle glow effect when you hover over it.

### Cumulative P&L Chart

A line chart showing your equity curve over time. The area above zero is tinted green (profit zone) and below zero is tinted red (loss zone). Hover over the chart to see exact values at each point — a crosshair follows your mouse.

### Daily Equity Candlesticks

A real **candlestick chart** like you'd see on a trading platform:
- **Green candles** = equity went up that day (close > open)
- **Red candles** = equity went down that day (close < open)
- **Wicks** (thin lines) = the high and low range for the day
- **Volume bars** at the bottom = how many trades happened each day
- **Hover** over any candle to see Open, High, Low, Close, and Volume values in a tooltip

### Symbol Performance

A horizontal bar chart ranking your traded instruments by profit. Each symbol shows:
- A colored bar (green = profit, red = loss) proportional to the amount
- The exact PnL value
- The win rate percentage

### Long / Short Bias

A donut chart showing how many long vs short trades you took, with:
- Exact counts and percentages
- A segmented progress bar at the bottom

---

## 5. P&L Analysis

A deeper look at your profits and losses.

### Metric Cards

Eight cards: Net PnL, Gross Profit, Gross Loss, Largest Gain, Largest Loss, Average Win, Average Loss, and Fees Impact.

### Equity Curve + Drawdown

Same line chart as the overview but taller, with a legend explaining the green profit zone, red loss zone, and equity curve line.

### Daily P&L Bars

A bar chart where each bar is one day. Green bars = profitable days, red bars = losing days. Hover over any bar to see the exact dollar value.

### Trade Distribution

Shows how your trades break down by size:
- Wins over $100
- Wins between $0–$100
- Losses between $0–$100
- Losses over $100

Each bucket shows a proportional bar and count.

### Order Type Performance

Shows P&L broken down by how you entered trades: Market, Limit, Stop-Market, TP/SL. Each type shows total PnL, number of trades, win rate, and average trade.

---

## 6. Trade Journal

A sortable, paginated table of every single trade.

### Columns

| Column | What it shows |
|--------|--------------|
| ID | Unique trade identifier (TRD-0001, etc.) |
| Symbol | What you traded (BTC-PERP, ETH-PERP, etc.) |
| Side | LONG (green badge) or SHORT (red badge) |
| PnL | Profit or loss, color-coded |
| Fee | Trading fee paid |
| Size | Position size in dollars |
| Order Type | Market, Limit, Stop-Market, or TP/SL |
| Duration | How long the trade was open |
| Lev | Leverage used (5x, 10x, etc.) |
| Close | When the trade closed |
| Note | Click to add a personal annotation |

### How to use it

- **Click any column header** to sort ascending/descending. An arrow shows sort direction.
- **12 trades per page** with numbered page buttons at the bottom.
- **Click "+ Note"** on any trade to open the annotation modal. Write your thoughts, setup description, or lessons learned. Notes are saved and persist.
- **Hover over any row** for a subtle highlight.

---

## 7. Risk & Stats

Advanced risk and performance metrics.

### Core Metrics

- **Profit Factor** — Gross profit divided by gross loss. 2.0+ is excellent.
- **Max Drawdown** — Largest peak-to-trough decline in your equity.
- **Avg Win/Loss Ratio** — How much bigger your average win is vs average loss.
- **Largest Gain / Loss** — Your best and worst single trades.
- **Avg Trade** — Expected value per trade (total PnL / total trades).

### Per-Symbol Breakdown

A detailed table with columns for: Symbol, number of Trades, Win Rate, Total PnL, Average Win, Average Loss, Volume, and Fees — for every instrument you've traded.

### Leverage Distribution

A bar chart showing how your PnL varies by leverage level (5x through 50x). Helps you see if you're more profitable at lower or higher leverage.

---

## 8. Time Analysis

Helps you understand **when** you trade best.

### Summary Strip

Five cards at the top showing:
- **Best Hour** — What hour of the day you're most profitable
- **Worst Hour** — What hour you lose the most
- **Best Day** — Most profitable day of the week
- **Worst Day** — Least profitable day of the week
- **Avg Trades/Day** — How active you are

### Weekly Equity Candlesticks

Same candlestick chart as Overview, but aggregated by week instead of day. Shows how your equity evolved week over week. Hover for OHLC values.

### Hour-of-Day Performance

A 24-bar chart (one for each hour, UTC time). Green bars = profitable hours, red = losing hours. Hover any bar to see the exact PnL. Below the chart, the **Top 5 Hours** are highlighted in green badges.

### Day-of-Week Performance

A 7-bar chart (Sun through Sat) with a detail grid underneath showing each day's total PnL and trade count.

### Trade Duration Breakdown

Shows how your results differ by trade length:
- Less than 1 minute (scalps)
- 1–60 minutes (short-term)
- 1–4 hours (medium-term)
- More than 4 hours (swing trades)

Each bucket shows trade count, win rate, average PnL, and total PnL.

### Monthly Performance

Horizontal bars for the last 8 months, showing total PnL per month with trade counts.

---

## 9. Fee Tracker

Track every dollar paid in fees.

### Fee Summary Cards

- **Total Fees** — Everything you've paid
- **Avg Fee/Trade** — Average fee per trade
- **Fees vs Gross PnL** — What percentage of your gross profit goes to fees
- **Highest Fee Trade** — Your most expensive single trade fee

### Cumulative Fee Burn

A line chart showing how fees accumulate over time — the "silent killer" visualization. The area under the line is shaded red.

### Fees by Symbol

Horizontal bars ranking which instruments cost you the most in fees.

### Fee vs Net PnL by Symbol

For each symbol, a split bar showing gross profit (green) vs fees paid (red). Helps you identify fee-heavy strategies that might not be worth it.

---

## 10. Exchange Connections

Connect your real exchange accounts to import trade data.

### Supported Exchanges

| Exchange | Fields Required | Notes |
|----------|----------------|-------|
| Deriverse | API Key, Secret Key, Passphrase | Primary exchange |
| Binance | API Key, Secret Key | Futures & Spot |
| Bybit | API Key, Secret Key | Perpetuals |
| OKX | API Key, Secret Key, Passphrase | Unified account |
| Deribit | Client ID, Client Secret | Options & futures |
| Hyperliquid | Wallet Address, Private Key | On-chain perps |

### How to connect

1. Click any exchange to expand it
2. Fill in your API credentials
3. Click **"Connect Account"**
4. A **LIVE** badge appears when connected

### Security

- All API keys are encrypted with **AES-256** before storage
- Keys are **never transmitted unencrypted**
- Always use **read-only API keys** with no withdrawal permissions
- The Security Notice banner at the top explains this clearly

---

## 11. Settings

Every single setting actually works and is saved to your browser's localStorage.

### Display Settings

| Setting | What it does |
|---------|-------------|
| **Theme** | Switch between midnight black and clean light mode |
| **Base Currency** | Changes all dollar values to USD ($), EUR (€), GBP (£), or BTC (₿) with conversion |
| **P&L Display** | Toggle between net (after fees) and gross (before fees) PnL |
| **Compact Numbers** | ON: shows "$12.09k" — OFF: shows "$12,094.52" |
| **Show Sparklines** | Toggle the mini charts inside the KPI stat cards |
| **Animate Charts** | Toggle smooth transitions on bar chart animations |

### Risk Management

| Setting | What it does |
|---------|-------------|
| **Drawdown Alerts** | Shows a red warning toast when your max drawdown exceeds the threshold |
| **Drawdown Threshold** | Set the percentage (e.g., 5%) that triggers the alert |
| **Daily Loss Limit** | Toggle + set a dollar amount — warns when today's losses hit it |
| **Default Leverage** | Pre-selects a leverage level in dropdowns |

### Notifications

| Setting | What it does |
|---------|-------------|
| **Trade Notifications** | Toggle toasts when trades are recorded |
| **Sound Effects** | Toggle audio feedback for alerts |
| **Send Test** | Fires a test notification so you can see it working |

### Data & Sync

| Setting | What it does |
|---------|-------------|
| **Auto-Refresh** | Toggle automatic data sync with exchanges |
| **Refresh Interval** | How often to sync (10s, 30s, 1min, 5min) |
| **Default Timeframe** | What date range to show on page load (1D, 7D, 30D, 90D, ALL) |
| **Export Format** | Choose CSV, JSON, or Excel for data downloads |
| **Export Trades** | Click to download all your filtered trades as a file |

### Security

| Setting | What it does |
|---------|-------------|
| **Session-Only Keys** | When ON, API keys are held only in memory and never written to disk |
| **Connected Wallet** | Shows which wallet is connected and its address |

### Danger Zone

| Action | What it does |
|--------|-------------|
| **Clear Data** | Requires two clicks (safety). Deletes all trades and annotations. A "Restore Demo Data" button appears after clearing. |
| **Reset Settings** | Restores every preference to its default value and clears localStorage. |

---

## 12. Alerts & Notifications

Alerts appear as floating toast cards in the **top-right corner** of the screen. They auto-dismiss after 6 seconds, or you can click the X to close them.

### Types

- **Red warning** (⚠) — Risk alerts like drawdown or daily loss limit
- **Green success** (✓) — Confirmations like "Export complete" or "Settings reset"
- **Blue info** (ℹ) — General information like test notifications

### When they fire

- **On page load** if your drawdown exceeds your threshold
- **When daily losses** hit your configured limit
- **When you export** trades
- **When you clear data** or reset settings
- **When you click "Send Test"** in Settings

---

## 13. Themes

Two themes, both carefully designed:

### Midnight Black (Dark Mode)
- Pure `#000000` black background
- Near-black `#0A0A0A` card surfaces
- Crisp white text
- Green for profit, red for loss, gold for neutral metrics

### Clean White (Light Mode)
- `#F5F5F5` warm off-white background
- Pure white cards
- Near-black text
- Same green/red/gold color language

Switch anytime via:
- The sidebar's theme button (bottom section)
- The sun/moon icon in the top-right
- The Theme setting in the Settings page

---

## 14. Data Export

You can download your trade data from the **Settings > Data & Sync** section.

### Formats

- **CSV** — Opens in Excel, Google Sheets, or any spreadsheet app
- **JSON** — For developers, includes full trade objects
- **Excel** — Exported as CSV (compatible with .xlsx import)

### What's exported

Every filtered trade with: ID, Symbol, Side, PnL, Fee, Size, Order Type, Duration, Leverage, Entry Time, Exit Time, and Notes.

The export respects your current **filters** — if you have only BTC selected and 30D range, only those trades are exported.

---

## 15. Sign Out

### How to sign out

1. Find the small **door-with-arrow icon** (↪) next to your wallet name at the bottom of the sidebar
2. Click it
3. A confirmation modal appears: **"Sign Out? Disconnect your [Wallet Name] wallet"**
4. Click **"Cancel"** to stay connected, or **"Sign Out"** (red button) to disconnect
5. After signing out, you're back to the Connect Wallet prompt — no analytics are visible

### Why the confirmation?

Signing out clears your wallet connection state. The confirmation prevents accidental disconnects, especially on mobile where taps can be imprecise.

---

## Summary

Deriverse Analytics Pro gives you institutional-grade analytics in a clean, midnight-black interface:

1. **Connect** any of 12 wallets
2. **See** your full trading performance at a glance
3. **Dive deep** into P&L, risk, time patterns, and fees
4. **Journal** every trade with personal notes
5. **Configure** every detail in Settings
6. **Export** your data when you need it
7. **Stay safe** with risk alerts and read-only API key guidance

Every feature works. Every setting persists. Every chart is interactive. Built entirely with React — no external libraries for charts, state, or UI.
