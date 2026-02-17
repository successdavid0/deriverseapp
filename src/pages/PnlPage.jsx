// ─── P&L ANALYSIS PAGE ──────────────────────────────────────────────────────
import { useTheme } from "../hooks/useTheme";
import { useTrades } from "../hooks/useTrades";
import { fmt } from "../utils/formatters";
import { SectionHeader } from "../components/ui";
import { LineChart, BarChart } from "../components/charts";

export default function PnlPage() {
  const { T } = useTheme();
  const {
    filteredTrades,
    stats,
    cumPnlData,
    dailyPnlData,
    orderStats,
  } = useTrades();

  const card = {
    background: T.surface,
    border: `1px solid ${T.border}`,
    borderRadius: 16,
    padding: 20,
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <SectionHeader
        title="P&L Deep Dive"
        sub="Comprehensive profit and loss analysis"
      />

      {/* Metric cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))",
          gap: 12,
        }}
      >
        {[
          {
            label: "Net PnL",
            val: stats?.totalPnl,
            color: stats?.totalPnl >= 0 ? T.green : T.red,
          },
          {
            label: "Gross Profit",
            val: filteredTrades
              .filter((t) => t.isWin)
              .reduce((s, t) => s + t.pnl, 0),
            color: T.green,
          },
          {
            label: "Gross Loss",
            val: filteredTrades
              .filter((t) => !t.isWin)
              .reduce((s, t) => s + t.pnl, 0),
            color: T.red,
          },
          { label: "Largest Gain", val: stats?.maxGain, color: T.green },
          { label: "Largest Loss", val: stats?.maxLoss, color: T.red },
          { label: "Avg Win", val: stats?.avgWin, color: T.green },
          { label: "Avg Loss", val: stats?.avgLoss, color: T.red },
          {
            label: "Fees Impact",
            val: -(stats?.totalFees || 0),
            color: T.gold,
          },
        ].map(({ label, val, color }) => (
          <div
            key={label}
            style={{
              background: T.surface,
              border: `1px solid ${T.border}`,
              borderRadius: 12,
              padding: "14px 16px",
            }}
          >
            <div
              style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: T.textMuted,
                fontFamily: "DM Mono, monospace",
                marginBottom: 6,
              }}
            >
              {label}
            </div>
            <div
              style={{
                fontSize: 18,
                fontWeight: 800,
                color,
                fontFamily: "DM Mono, monospace",
              }}
            >
              {val !== undefined ? fmt.usd(val, true) : "—"}
            </div>
          </div>
        ))}
      </div>

      {/* Equity Curve */}
      <div style={card}>
        <SectionHeader title="Equity Curve + Drawdown Visualization" />
        <LineChart data={cumPnlData} height={220} />
        <div
          style={{
            marginTop: 8,
            display: "flex",
            gap: 16,
            fontSize: 11,
            color: T.textMuted,
          }}
        >
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
            }}
          >
            <div
              style={{ width: 12, height: 2, background: T.accent }}
            />
            Equity Curve
          </span>
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
            }}
          >
            <div
              style={{
                width: 12,
                height: 8,
                background: T.greenDim,
                borderRadius: 2,
              }}
            />
            Profit Zone
          </span>
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
            }}
          >
            <div
              style={{
                width: 12,
                height: 8,
                background: T.redDim,
                borderRadius: 2,
              }}
            />
            Loss Zone
          </span>
        </div>
      </div>

      {/* Daily PnL */}
      <div style={card}>
        <SectionHeader
          title="Daily P&L Bars"
          sub="Green = profitable day, Red = losing day"
        />
        <BarChart
          data={dailyPnlData.slice(-60)}
          valueKey="pnl"
          labelKey="date"
          height={160}
          colorFn={(v) => (v >= 0 ? T.green : T.red)}
        />
      </div>

      {/* Distribution + Order Type */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 16,
        }}
      >
        {/* Trade distribution */}
        <div style={card}>
          <SectionHeader title="Trade Distribution" accent={T.green} />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            {[
              {
                label: "Wins > $100",
                val: filteredTrades.filter((t) => t.pnl > 100).length,
              },
              {
                label: "Wins $0–$100",
                val: filteredTrades.filter(
                  (t) => t.pnl > 0 && t.pnl <= 100
                ).length,
              },
              {
                label: "Loss $0–$100",
                val: filteredTrades.filter(
                  (t) => t.pnl < 0 && t.pnl >= -100
                ).length,
              },
              {
                label: "Loss > $100",
                val: filteredTrades.filter((t) => t.pnl < -100).length,
              },
            ].map((row) => (
              <div
                key={row.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <span
                  style={{
                    fontSize: 11,
                    color: T.textMuted,
                    width: 100,
                  }}
                >
                  {row.label}
                </span>
                <div
                  style={{
                    flex: 1,
                    height: 18,
                    background: T.border,
                    borderRadius: 4,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${
                        (row.val / filteredTrades.length) * 100
                      }%`,
                      background: row.label.includes("Win")
                        ? T.green
                        : T.red,
                      borderRadius: 4,
                      display: "flex",
                      alignItems: "center",
                      paddingLeft: 6,
                      minWidth: row.val > 0 ? 24 : 0,
                    }}
                  >
                    {row.val > 0 && (
                      <span
                        style={{
                          fontSize: 9,
                          color: "#000",
                          fontWeight: 700,
                        }}
                      >
                        {row.val}
                      </span>
                    )}
                  </div>
                </div>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: T.text,
                    width: 24,
                    textAlign: "right",
                    fontFamily: "DM Mono, monospace",
                  }}
                >
                  {row.val}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Order type performance */}
        <div style={card}>
          <SectionHeader
            title="Order Type Performance"
            accent={T.purple}
          />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            {orderStats.map((o) => (
              <div
                key={o.type}
                style={{
                  background: T.surfaceAlt,
                  borderRadius: 10,
                  padding: "10px 14px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: T.text,
                    }}
                  >
                    {o.type}
                  </span>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: o.pnl >= 0 ? T.green : T.red,
                      fontFamily: "DM Mono, monospace",
                    }}
                  >
                    {fmt.usd(o.pnl, true)}
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: 12,
                    marginTop: 4,
                    fontSize: 10,
                    color: T.textMuted,
                  }}
                >
                  <span>{o.count} trades</span>
                  <span>WR: {o.wr.toFixed(0)}%</span>
                  <span>Avg: {fmt.usd(o.pnl / o.count, true)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
