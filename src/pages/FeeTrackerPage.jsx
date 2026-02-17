// ─── FEE TRACKER PAGE ───────────────────────────────────────────────────────
import { useTheme } from "../hooks/useTheme";
import { useTrades } from "../hooks/useTrades";
import { fmt } from "../utils/formatters";
import { SectionHeader } from "../components/ui";

export default function FeeTrackerPage() {
  const { T } = useTheme();
  const { filteredTrades, stats, feeBySymbol, symbolStats, cumFees } =
    useTrades();

  const card = {
    background: T.surface,
    border: `1px solid ${T.border}`,
    borderRadius: 16,
    padding: 20,
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <SectionHeader
        title="Fee Tracker"
        sub="Every dollar paid in fees tracked precisely"
      />

      {/* Fee summary cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))",
          gap: 12,
        }}
      >
        {[
          {
            label: "Total Fees",
            val: fmt.usd(stats?.totalFees || 0),
            color: T.red,
            icon: "⊕",
          },
          {
            label: "Avg Fee/Trade",
            val: fmt.usd(
              (stats?.totalFees || 0) /
                Math.max(1, filteredTrades.length)
            ),
            color: T.gold,
            icon: "÷",
          },
          {
            label: "Fees vs Gross PnL",
            val: `${(
              ((stats?.totalFees || 0) /
                Math.max(
                  1,
                  Math.abs(
                    filteredTrades
                      .filter((t) => t.isWin)
                      .reduce((s, t) => s + t.pnl, 0)
                  )
                )) *
              100
            ).toFixed(1)}%`,
            color: T.accent,
            icon: "%",
          },
          {
            label: "Highest Fee Trade",
            val: fmt.usd(Math.max(...filteredTrades.map((t) => t.fee))),
            color: T.purple,
            icon: "▲",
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
              }}
            >
              {item.val}
            </div>
          </div>
        ))}
      </div>

      {/* Cumulative fee chart */}
      <div style={card}>
        <SectionHeader
          title="Cumulative Fee Burn"
          sub="How fees compound over time against your PnL"
        />
        <div style={{ width: "100%", overflowX: "auto" }}>
          <svg
            viewBox="0 0 600 160"
            style={{ width: "100%", height: 160 }}
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient
                id="feeGrad"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor={T.red}
                  stopOpacity="0.3"
                />
                <stop
                  offset="100%"
                  stopColor={T.red}
                  stopOpacity="0"
                />
              </linearGradient>
            </defs>
            {(() => {
              const max = cumFees[cumFees.length - 1] || 1;
              const pts = cumFees
                .map(
                  (v, i) =>
                    `${(i / (cumFees.length - 1)) * 600},${
                      160 - (v / max) * 140
                    }`
                )
                .join(" ");
              return (
                <>
                  <polygon
                    points={`0,160 ${pts} 600,160`}
                    fill="url(#feeGrad)"
                  />
                  <polyline
                    points={pts}
                    fill="none"
                    stroke={T.red}
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                </>
              );
            })()}
          </svg>
        </div>
      </div>

      {/* Fee by symbol + Fee vs Net PnL */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 16,
        }}
      >
        <div style={card}>
          <SectionHeader title="Fees by Symbol" accent={T.red} />
          {feeBySymbol.map((s) => (
            <div
              key={s.sym}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 8,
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
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${(s.fee / feeBySymbol[0].fee) * 100}%`,
                    background: T.red,
                    borderRadius: 3,
                    opacity: 0.75,
                  }}
                />
              </div>
              <span
                style={{
                  fontSize: 11,
                  color: T.red,
                  fontFamily: "DM Mono, monospace",
                  width: 65,
                  textAlign: "right",
                }}
              >
                -{fmt.usd(s.fee)}
              </span>
            </div>
          ))}
        </div>

        <div style={card}>
          <SectionHeader
            title="Fee vs Net PnL by Symbol"
            accent={T.gold}
          />
          {symbolStats.map((s) => {
            const fee =
              feeBySymbol.find((f) => f.sym === s.sym)?.fee || 0;
            return (
              <div
                key={s.sym}
                style={{
                  background: T.surfaceAlt,
                  borderRadius: 10,
                  padding: "10px 14px",
                  marginBottom: 8,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 6,
                  }}
                >
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: T.text,
                    }}
                  >
                    {s.sym.replace("-PERP", "")}
                  </span>
                  <div
                    style={{
                      display: "flex",
                      gap: 12,
                      fontSize: 11,
                      fontFamily: "DM Mono, monospace",
                    }}
                  >
                    <span
                      style={{
                        color: s.pnl >= 0 ? T.green : T.red,
                      }}
                    >
                      {fmt.usd(s.pnl, true)}
                    </span>
                    <span style={{ color: T.red }}>
                      -{fmt.usd(fee)}
                    </span>
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    height: 4,
                    gap: 2,
                    borderRadius: 4,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      flex: Math.max(s.pnl, 0),
                      background: T.green,
                      borderRadius: 4,
                    }}
                  />
                  <div
                    style={{
                      flex: fee,
                      background: T.red,
                      borderRadius: 4,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
