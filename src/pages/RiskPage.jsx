// ─── RISK & STATISTICS PAGE ─────────────────────────────────────────────────
import { useTheme } from "../hooks/useTheme";
import { useTrades } from "../hooks/useTrades";
import { fmt } from "../utils/formatters";
import { SectionHeader } from "../components/ui";
import { BarChart } from "../components/charts";

export default function RiskPage() {
  const { T } = useTheme();
  const { filteredTrades, stats, symbolStats } = useTrades();

  const card = {
    background: T.surface,
    border: `1px solid ${T.border}`,
    borderRadius: 16,
    padding: 20,
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <SectionHeader
        title="Risk & Statistics"
        sub="Deep performance analytics and risk metrics"
      />

      {/* Core risk metric cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))",
          gap: 14,
        }}
      >
        {[
          {
            label: "Profit Factor",
            val: stats?.profitFactor?.toFixed(2),
            color: T.gold,
            desc: "Gross profit / Gross loss",
          },
          {
            label: "Max Drawdown",
            val: stats ? fmt.usd(stats.maxDrawdown) : "—",
            color: T.red,
            desc: "Largest equity decline",
          },
          {
            label: "Avg Win/Loss Ratio",
            val: stats
              ? Math.abs(stats.avgWin / stats.avgLoss).toFixed(2)
              : "—",
            color: T.accent,
            desc: "Risk/reward realized",
          },
          {
            label: "Largest Gain",
            val: stats ? fmt.usd(stats.maxGain) : "—",
            color: T.green,
            desc: "Best single trade",
          },
          {
            label: "Largest Loss",
            val: stats ? fmt.usd(stats.maxLoss) : "—",
            color: T.red,
            desc: "Worst single trade",
          },
          {
            label: "Avg Trade",
            val: stats
              ? fmt.usd(stats.totalPnl / stats.totalTrades)
              : "—",
            color: T.text,
            desc: "Expected value per trade",
          },
        ].map((item) => (
          <div
            key={item.label}
            style={{
              background: T.surface,
              border: `1px solid ${T.border}`,
              borderRadius: 14,
              padding: "16px 18px",
            }}
          >
            <div
              style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: T.textMuted,
                marginBottom: 6,
                fontFamily: "DM Mono, monospace",
              }}
            >
              {item.label}
            </div>
            <div
              style={{
                fontSize: 22,
                fontWeight: 800,
                color: item.color,
                fontFamily: "DM Mono, monospace",
                marginBottom: 4,
              }}
            >
              {item.val}
            </div>
            <div style={{ fontSize: 10, color: T.textMuted }}>
              {item.desc}
            </div>
          </div>
        ))}
      </div>

      {/* Per-symbol breakdown table */}
      <div style={card}>
        <SectionHeader
          title="Per-Symbol Breakdown"
          accent={T.purple}
        />
        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontFamily: "DM Mono, monospace",
            }}
          >
            <thead>
              <tr style={{ borderBottom: `1px solid ${T.border}` }}>
                {[
                  "Symbol",
                  "Trades",
                  "Win Rate",
                  "Total PnL",
                  "Avg Win",
                  "Avg Loss",
                  "Volume",
                  "Fees",
                ].map((h) => (
                  <th
                    key={h}
                    style={{
                      padding: "10px 14px",
                      textAlign: h === "Symbol" ? "left" : "right",
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: T.textMuted,
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {symbolStats.map((s, i) => {
                const symTrades = filteredTrades.filter(
                  (t) => t.symbol === s.sym
                );
                const wins = symTrades.filter((t) => t.isWin);
                const losses = symTrades.filter((t) => !t.isWin);
                const avgW = wins.length
                  ? wins.reduce((a, t) => a + t.pnl, 0) / wins.length
                  : 0;
                const avgL = losses.length
                  ? losses.reduce((a, t) => a + t.pnl, 0) / losses.length
                  : 0;
                const vol = symTrades.reduce((a, t) => a + t.size, 0);
                const fees = symTrades.reduce((a, t) => a + t.fee, 0);

                return (
                  <tr
                    key={s.sym}
                    style={{
                      background:
                        i % 2 === 0 ? "transparent" : T.surfaceAlt,
                    }}
                  >
                    <td
                      style={{
                        padding: "11px 14px",
                        fontWeight: 700,
                        color: T.text,
                        fontSize: 12,
                      }}
                    >
                      {s.sym}
                    </td>
                    <td
                      style={{
                        padding: "11px 14px",
                        textAlign: "right",
                        color: T.textSub,
                        fontSize: 12,
                      }}
                    >
                      {s.count}
                    </td>
                    <td
                      style={{
                        padding: "11px 14px",
                        textAlign: "right",
                        fontSize: 12,
                      }}
                    >
                      <span
                        style={{
                          color: s.wr >= 50 ? T.green : T.red,
                        }}
                      >
                        {s.wr.toFixed(1)}%
                      </span>
                    </td>
                    <td
                      style={{
                        padding: "11px 14px",
                        textAlign: "right",
                        fontWeight: 700,
                        color: s.pnl >= 0 ? T.green : T.red,
                        fontSize: 12,
                      }}
                    >
                      {fmt.usd(s.pnl, true)}
                    </td>
                    <td
                      style={{
                        padding: "11px 14px",
                        textAlign: "right",
                        color: T.green,
                        fontSize: 12,
                      }}
                    >
                      {fmt.usd(avgW, true)}
                    </td>
                    <td
                      style={{
                        padding: "11px 14px",
                        textAlign: "right",
                        color: T.red,
                        fontSize: 12,
                      }}
                    >
                      {fmt.usd(avgL, true)}
                    </td>
                    <td
                      style={{
                        padding: "11px 14px",
                        textAlign: "right",
                        color: T.textSub,
                        fontSize: 12,
                      }}
                    >
                      {fmt.usd(vol)}
                    </td>
                    <td
                      style={{
                        padding: "11px 14px",
                        textAlign: "right",
                        color: T.gold,
                        fontSize: 12,
                      }}
                    >
                      -{fmt.usd(fees)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Leverage distribution */}
      <div style={card}>
        <SectionHeader
          title="Leverage Distribution"
          accent={T.gold}
        />
        <BarChart
          data={[5, 10, 15, 20, 25, 30, 35, 40, 45, 50].map((lev) => ({
            lev: `${lev}x`,
            count: filteredTrades.filter((t) => t.leverage === lev)
              .length,
            pnl: filteredTrades
              .filter((t) => t.leverage === lev)
              .reduce((s, t) => s + t.pnl, 0),
          }))}
          valueKey="pnl"
          labelKey="lev"
          height={120}
        />
      </div>
    </div>
  );
}
