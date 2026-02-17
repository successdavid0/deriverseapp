// ─── OVERVIEW DASHBOARD ─────────────────────────────────────────────────────
// Command center: KPI cards, equity curve, symbol performance, L/S bias.

import { useTheme } from "../hooks/useTheme";
import { useTrades } from "../hooks/useTrades";
import { useSettings } from "../hooks/useSettings";
import { fmt } from "../utils/formatters";
import { StatCard, SectionHeader } from "../components/ui";
import { LineChart, DonutChart, CandlestickChart } from "../components/charts";

export default function OverviewPage() {
  const { T } = useTheme();
  const { filteredTrades, stats, cumPnlData, dailyPnlData, symbolStats, dailyCandles } =
    useTrades();
  const { formatCurrency: fc } = useSettings();

  const sparkCum = cumPnlData.map((d) => d.pnl);
  const sparkDaily = dailyPnlData.map((d) => d.pnl);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <SectionHeader
        title="Portfolio Overview"
        sub={`${filteredTrades.length} trades · Last updated just now`}
      />

      {/* KPI stat cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))",
          gap: 14,
        }}
      >
        <StatCard
          label="Total PnL"
          value={stats ? fc(stats.totalPnl) : fc(0)}
          sub={stats?.totalPnl >= 0 ? "Profitable" : "In drawdown"}
          trend={stats?.totalPnl >= 0 ? "up" : "down"}
          sparkData={sparkCum.slice(-20)}
          color={stats?.totalPnl >= 0 ? T.green : T.red}
          icon="◈"
        />
        <StatCard
          label="Win Rate"
          value={stats ? `${stats.winRate.toFixed(1)}%` : "0%"}
          sub={`${stats?.wins}W / ${stats?.losses}L`}
          color={T.accent}
          icon="⚡"
          sparkData={sparkDaily.slice(-20)}
        />
        <StatCard
          label="Profit Factor"
          value={stats ? stats.profitFactor.toFixed(2) : "0.00"}
          sub={
            stats?.profitFactor >= 1.5
              ? "Strong edge"
              : stats?.profitFactor >= 1
              ? "Profitable"
              : "Losing"
          }
          color={T.gold}
          icon="◎"
        />
        <StatCard
          label="Total Volume"
          value={stats ? fc(stats.totalVolume) : fc(0)}
          sub={`${filteredTrades.length} trades`}
          color={T.purple}
          icon="≡"
        />
        <StatCard
          label="Max Drawdown"
          value={stats ? fc(stats.maxDrawdown) : fc(0)}
          sub="Peak to trough"
          color={T.red}
          icon="▼"
        />
        <StatCard
          label="Total Fees Paid"
          value={stats ? fc(stats.totalFees) : fc(0)}
          sub="All exchanges"
          color={T.textSub}
          icon="⊕"
        />
        <StatCard
          label="Avg Win"
          value={stats ? fc(stats.avgWin) : fc(0)}
          sub="Per winning trade"
          color={T.green}
          icon="▲"
        />
        <StatCard
          label="Avg Duration"
          value={stats ? fmt.dur(stats.avgDuration) : "—"}
          sub="Per trade"
          color={T.accent}
          icon="⏱"
        />
      </div>

      {/* Cumulative PnL chart */}
      <div style={cardStyle(T)}>
        <SectionHeader
          title="Cumulative P&L"
          sub="With area fill showing profit/loss zones"
        />
        <LineChart data={cumPnlData} height={200} />
      </div>

      {/* Daily Equity Candlesticks */}
      <div style={cardStyle(T)}>
        <SectionHeader
          title="Daily Equity Candlesticks"
          sub="OHLC candles from daily P&L — hover for O/H/L/C values"
        />
        <CandlestickChart data={dailyCandles} height={260} />
      </div>

      {/* Bottom row: Symbol Performance + Long/Short */}
      <div style={grid2}>
        {/* Symbol performance */}
        <div style={cardStyle(T)}>
          <SectionHeader title="Symbol Performance" accent={T.purple} />
          <div
            style={{ display: "flex", flexDirection: "column", gap: 8 }}
          >
            {symbolStats.map((s) => (
              <div
                key={s.sym}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: T.textSub,
                    width: 80,
                    fontFamily: "DM Mono, monospace",
                  }}
                >
                  {s.sym.replace("-PERP", "")}
                </span>
                <div
                  style={{
                    flex: 1,
                    height: 6,
                    background: T.border,
                    borderRadius: 3,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${Math.min(
                        100,
                        (Math.abs(s.pnl) /
                          Math.max(
                            ...symbolStats.map((x) => Math.abs(x.pnl))
                          )) *
                          100
                      )}%`,
                      background: s.pnl >= 0 ? T.green : T.red,
                      borderRadius: 3,
                      transition: "width 0.5s ease",
                    }}
                  />
                </div>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: s.pnl >= 0 ? T.green : T.red,
                    width: 70,
                    textAlign: "right",
                    fontFamily: "DM Mono, monospace",
                  }}
                >
                  {fc(s.pnl, true)}
                </span>
                <span
                  style={{
                    fontSize: 10,
                    color: T.textMuted,
                    width: 40,
                    textAlign: "right",
                    fontFamily: "DM Mono, monospace",
                  }}
                >
                  {s.wr.toFixed(0)}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Long/Short ratio donut */}
        <div style={cardStyle(T)}>
          <SectionHeader title="Long / Short Bias" accent={T.gold} />
          {stats && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 16,
              }}
            >
              <div
                style={{
                  display: "flex",
                  gap: 20,
                  alignItems: "center",
                }}
              >
                <DonutChart
                  size={120}
                  segments={[
                    {
                      value: stats.longTrades,
                      color: T.green,
                      label: "Long",
                    },
                    {
                      value: stats.shortTrades,
                      color: T.red,
                      label: "Short",
                    },
                  ]}
                />
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      <div
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: 2,
                          background: T.green,
                        }}
                      />
                      <span
                        style={{ fontSize: 11, color: T.textMuted }}
                      >
                        LONG
                      </span>
                    </div>
                    <span
                      style={{
                        fontSize: 20,
                        fontWeight: 800,
                        color: T.green,
                        fontFamily: "DM Mono, monospace",
                      }}
                    >
                      {stats.longTrades}
                    </span>
                    <span
                      style={{
                        fontSize: 10,
                        color: T.textMuted,
                        display: "block",
                      }}
                    >
                      {(
                        (stats.longTrades / stats.totalTrades) *
                        100
                      ).toFixed(1)}
                      %
                    </span>
                  </div>
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      <div
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: 2,
                          background: T.red,
                        }}
                      />
                      <span
                        style={{ fontSize: 11, color: T.textMuted }}
                      >
                        SHORT
                      </span>
                    </div>
                    <span
                      style={{
                        fontSize: 20,
                        fontWeight: 800,
                        color: T.red,
                        fontFamily: "DM Mono, monospace",
                      }}
                    >
                      {stats.shortTrades}
                    </span>
                    <span
                      style={{
                        fontSize: 10,
                        color: T.textMuted,
                        display: "block",
                      }}
                    >
                      {(
                        (stats.shortTrades / stats.totalTrades) *
                        100
                      ).toFixed(1)}
                      %
                    </span>
                  </div>
                </div>
              </div>

              {/* Bias bar */}
              <div
                style={{
                  width: "100%",
                  height: 8,
                  background: T.border,
                  borderRadius: 20,
                  overflow: "hidden",
                  display: "flex",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${
                      (stats.longTrades / stats.totalTrades) * 100
                    }%`,
                    background: `linear-gradient(90deg, ${T.green}, ${T.green}88)`,
                    borderRadius: "20px 0 0 20px",
                    transition: "width 0.5s ease",
                  }}
                />
                <div
                  style={{
                    height: "100%",
                    flex: 1,
                    background: `linear-gradient(90deg, ${T.red}88, ${T.red})`,
                    borderRadius: "0 20px 20px 0",
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Shared inline styles ────────────────────────────────────────────────────
const cardStyle = (T) => ({
  background: T.surface,
  border: `1px solid ${T.border}`,
  borderRadius: 16,
  padding: 20,
});

const grid2 = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: 16,
};
