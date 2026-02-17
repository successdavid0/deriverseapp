// ─── TIME ANALYSIS PAGE ─────────────────────────────────────────────────────
// Candlestick equity chart, hour-of-day heatmap, day-of-week, duration, monthly.

import { useTheme } from "../hooks/useTheme";
import { useTrades } from "../hooks/useTrades";
import { fmt } from "../utils/formatters";
import { SectionHeader } from "../components/ui";
import { BarChart, CandlestickChart } from "../components/charts";

export default function TimeAnalysisPage() {
  const { T } = useTheme();
  const { filteredTrades, hourlyData, dowStats, weeklyCandles } = useTrades();

  const card = {
    background: T.surface,
    border: `1px solid ${T.border}`,
    borderRadius: 16,
    padding: 20,
  };

  // Compute summary stats for the top row
  const bestHour = [...hourlyData]
    .filter((h) => h.count > 0)
    .sort((a, b) => b.pnl - a.pnl)[0];
  const worstHour = [...hourlyData]
    .filter((h) => h.count > 0)
    .sort((a, b) => a.pnl - b.pnl)[0];
  const bestDay = [...dowStats].sort((a, b) => b.pnl - a.pnl)[0];
  const worstDay = [...dowStats].sort((a, b) => a.pnl - b.pnl)[0];
  const avgTradesPerDay = (
    filteredTrades.length /
    Math.max(
      1,
      new Set(
        filteredTrades.map((t) => new Date(t.exitTs).toDateString())
      ).size
    )
  ).toFixed(1);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <SectionHeader
        title="Time-Based Analytics"
        sub="When you trade best — and worst"
      />

      {/* Summary stat strip */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(155px,1fr))",
          gap: 10,
        }}
      >
        {[
          {
            label: "Best Hour",
            val: bestHour ? `${bestHour.hour}:00` : "—",
            sub: bestHour ? fmt.usd(bestHour.pnl, true) : "",
            color: T.green,
          },
          {
            label: "Worst Hour",
            val: worstHour ? `${worstHour.hour}:00` : "—",
            sub: worstHour ? fmt.usd(worstHour.pnl, true) : "",
            color: T.red,
          },
          {
            label: "Best Day",
            val: bestDay ? bestDay.day : "—",
            sub: bestDay ? fmt.usd(bestDay.pnl, true) : "",
            color: T.green,
          },
          {
            label: "Worst Day",
            val: worstDay ? worstDay.day : "—",
            sub: worstDay ? fmt.usd(worstDay.pnl, true) : "",
            color: T.red,
          },
          {
            label: "Avg Trades/Day",
            val: avgTradesPerDay,
            sub: "active days",
            color: T.text,
          },
        ].map((item) => (
          <div
            key={item.label}
            style={{
              background: T.surface,
              border: `1px solid ${T.border}`,
              borderRadius: 12,
              padding: "12px 14px",
            }}
          >
            <div
              style={{
                fontSize: 9,
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: T.textMuted,
                fontFamily: "DM Mono, monospace",
                marginBottom: 4,
              }}
            >
              {item.label}
            </div>
            <div
              style={{
                fontSize: 20,
                fontWeight: 800,
                color: item.color,
                fontFamily: "DM Mono, monospace",
              }}
            >
              {item.val}
            </div>
            <div style={{ fontSize: 10, color: T.textMuted }}>{item.sub}</div>
          </div>
        ))}
      </div>

      {/* Weekly Candlestick Equity Chart */}
      <div style={card}>
        <SectionHeader
          title="Weekly Equity Candlesticks"
          sub="OHLC candles from weekly P&L — hover for details"
        />
        <CandlestickChart data={weeklyCandles} height={280} />
        <div
          style={{
            marginTop: 10,
            display: "flex",
            gap: 16,
            fontSize: 10,
            color: T.textMuted,
          }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <div style={{ width: 10, height: 10, background: T.green, borderRadius: 2, opacity: 0.8 }} />
            Bullish (close {">"} open)
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <div style={{ width: 10, height: 10, background: T.red, borderRadius: 2, opacity: 0.8 }} />
            Bearish (close {"<"} open)
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <div style={{ width: 10, height: 10, background: T.green, borderRadius: 2, opacity: 0.15 }} />
            Volume
          </span>
        </div>
      </div>

      {/* Hourly performance bar chart */}
      <div style={card}>
        <SectionHeader
          title="Hour-of-Day Performance"
          sub="UTC time — hover bars for exact P&L"
        />
        <BarChart
          data={hourlyData.map((h) => ({
            ...h,
            hour: `${h.hour}:00`,
          }))}
          valueKey="pnl"
          labelKey="hour"
          height={160}
          showValues={true}
        />
        {/* Best hours highlight */}
        <div
          style={{
            marginTop: 14,
            display: "flex",
            flexWrap: "wrap",
            gap: 6,
          }}
        >
          <span
            style={{
              fontSize: 9,
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: T.textMuted,
              fontFamily: "DM Mono, monospace",
              padding: "6px 0",
            }}
          >
            TOP 5 HOURS
          </span>
          {hourlyData
            .filter((h) => h.count > 0)
            .sort((a, b) => b.pnl - a.pnl)
            .slice(0, 5)
            .map((h) => (
              <div
                key={h.hour}
                style={{
                  background: T.greenDim,
                  border: `1px solid ${T.green}33`,
                  borderRadius: 8,
                  padding: "5px 12px",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 800,
                    color: T.green,
                    fontFamily: "DM Mono, monospace",
                  }}
                >
                  {h.hour}:00
                </span>
                <span
                  style={{
                    fontSize: 10,
                    color: T.green,
                    fontFamily: "DM Mono, monospace",
                    opacity: 0.7,
                  }}
                >
                  {fmt.usd(h.pnl, true)}
                </span>
                <span style={{ fontSize: 9, color: T.textMuted }}>
                  {h.count}t
                </span>
              </div>
            ))}
        </div>
      </div>

      {/* Day of week with value annotations */}
      <div style={card}>
        <SectionHeader title="Day-of-Week Performance" accent={T.purple} />
        <BarChart
          data={dowStats.map((d) => ({ ...d, label: d.day }))}
          valueKey="pnl"
          labelKey="label"
          height={150}
          showValues={true}
        />
        {/* Inline breakdown */}
        <div
          style={{
            marginTop: 14,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(60px, 1fr))",
            gap: 6,
          }}
        >
          {dowStats.map((d) => (
            <div
              key={d.day}
              style={{
                textAlign: "center",
                background: T.surfaceAlt,
                borderRadius: 8,
                padding: "8px 4px",
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  color: T.textSub,
                  fontFamily: "DM Mono, monospace",
                }}
              >
                {d.day}
              </div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 800,
                  color: d.pnl >= 0 ? T.green : T.red,
                  fontFamily: "DM Mono, monospace",
                  marginTop: 2,
                }}
              >
                {fmt.usd(d.pnl, true)}
              </div>
              <div
                style={{
                  fontSize: 9,
                  color: T.textMuted,
                  marginTop: 2,
                }}
              >
                {d.count} trades
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Duration analysis + Monthly */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 16,
        }}
      >
        <div style={card}>
          <SectionHeader title="Trade Duration Breakdown" accent={T.accent} />
          {[
            {
              label: "< 1 min",
              trades: filteredTrades.filter((t) => t.duration < 60),
            },
            {
              label: "1–60 min",
              trades: filteredTrades.filter(
                (t) => t.duration >= 60 && t.duration < 3600
              ),
            },
            {
              label: "1–4 hours",
              trades: filteredTrades.filter(
                (t) => t.duration >= 3600 && t.duration < 14400
              ),
            },
            {
              label: "> 4 hours",
              trades: filteredTrades.filter((t) => t.duration >= 14400),
            },
          ].map((row) => {
            const pnl = row.trades.reduce((s, t) => s + t.pnl, 0);
            const wr =
              (row.trades.filter((t) => t.isWin).length /
                (row.trades.length || 1)) *
              100;
            const avgPnl = row.trades.length
              ? pnl / row.trades.length
              : 0;
            return (
              <div
                key={row.label}
                style={{
                  display: "flex",
                  gap: 12,
                  alignItems: "center",
                  marginBottom: 10,
                  background: T.surfaceAlt,
                  borderRadius: 10,
                  padding: "12px 14px",
                }}
              >
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: T.text,
                    }}
                  >
                    {row.label}
                  </div>
                  <div
                    style={{
                      fontSize: 10,
                      color: T.textMuted,
                      marginTop: 2,
                      display: "flex",
                      gap: 8,
                    }}
                  >
                    <span>{row.trades.length} trades</span>
                    <span>{wr.toFixed(0)}% WR</span>
                    <span>Avg: {fmt.usd(avgPnl, true)}</span>
                  </div>
                </div>
                <div
                  style={{
                    fontSize: 16,
                    fontWeight: 800,
                    color: pnl >= 0 ? T.green : T.red,
                    fontFamily: "DM Mono, monospace",
                  }}
                >
                  {fmt.usd(pnl, true)}
                </div>
              </div>
            );
          })}
        </div>

        <div style={card}>
          <SectionHeader title="Monthly Performance" accent={T.gold} />
          {(() => {
            const map = {};
            filteredTrades.forEach((t) => {
              const k = new Date(t.exitTs).toLocaleDateString("en-US", {
                month: "short",
                year: "2-digit",
              });
              if (!map[k]) map[k] = { pnl: 0, count: 0 };
              map[k].pnl += t.pnl;
              map[k].count++;
            });
            const maxAbs = Math.max(
              ...Object.values(map).map((v) => Math.abs(v.pnl))
            );
            return Object.entries(map)
              .slice(-8)
              .map(([mon, d]) => (
                <div
                  key={mon}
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
                      color: T.textSub,
                      fontFamily: "DM Mono, monospace",
                      width: 52,
                    }}
                  >
                    {mon}
                  </span>
                  <div
                    style={{
                      flex: 1,
                      height: 10,
                      background: T.border,
                      borderRadius: 20,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${Math.min(
                          100,
                          (Math.abs(d.pnl) / maxAbs) * 100
                        )}%`,
                        background: d.pnl >= 0 ? T.green : T.red,
                        borderRadius: 20,
                      }}
                    />
                  </div>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      color: d.pnl >= 0 ? T.green : T.red,
                      fontFamily: "DM Mono, monospace",
                      width: 68,
                      textAlign: "right",
                    }}
                  >
                    {fmt.usd(d.pnl, true)}
                  </span>
                  <span
                    style={{
                      fontSize: 9,
                      color: T.textMuted,
                      width: 30,
                      textAlign: "right",
                    }}
                  >
                    {d.count}t
                  </span>
                </div>
              ));
          })()}
        </div>
      </div>
    </div>
  );
}
