// ─── CANDLESTICK CHART ──────────────────────────────────────────────────────
// OHLC candlestick visualization with wicks, body fills, volume bars,
// and inline data labels.

import { useState } from "react";
import { useTheme } from "../../hooks/useTheme";
import { fmt } from "../../utils/formatters";

export default function CandlestickChart({ data, height = 260 }) {
  const { T } = useTheme();
  const [hoveredIdx, setHoveredIdx] = useState(null);

  if (!data || !data.length) return null;

  const w = 700;
  const h = height;
  const volH = 40;
  const chartH = h - volH - 30;
  const padL = 50;
  const padR = 10;
  const chartW = w - padL - padR;

  const allHighs = data.map((d) => d.high);
  const allLows = data.map((d) => d.low);
  const priceMin = Math.min(...allLows);
  const priceMax = Math.max(...allHighs);
  const priceRange = priceMax - priceMin || 1;
  const maxVol = Math.max(...data.map((d) => d.volume));

  const candleW = Math.min(16, (chartW / data.length) * 0.7);
  const gap = chartW / data.length;

  const toX = (i) => padL + gap * i + gap / 2;
  const toY = (price) => 20 + chartH - ((price - priceMin) / priceRange) * chartH;

  // Y-axis grid lines
  const gridLines = 5;
  const gridStep = priceRange / gridLines;

  const hovered = hoveredIdx !== null ? data[hoveredIdx] : null;

  return (
    <div style={{ position: "relative", width: "100%" }}>
      {/* Tooltip */}
      {hovered && (
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            background: T.surface,
            border: `1px solid ${T.border}`,
            borderRadius: 10,
            padding: "10px 14px",
            zIndex: 10,
            display: "flex",
            gap: 16,
            fontSize: 11,
            fontFamily: "DM Mono, monospace",
          }}
        >
          <span style={{ color: T.textMuted }}>{hovered.label}</span>
          <span style={{ color: T.textSub }}>
            O <span style={{ color: T.text }}>{fmt.usd(hovered.open)}</span>
          </span>
          <span style={{ color: T.textSub }}>
            H <span style={{ color: T.green }}>{fmt.usd(hovered.high)}</span>
          </span>
          <span style={{ color: T.textSub }}>
            L <span style={{ color: T.red }}>{fmt.usd(hovered.low)}</span>
          </span>
          <span style={{ color: T.textSub }}>
            C{" "}
            <span style={{ color: hovered.close >= hovered.open ? T.green : T.red }}>
              {fmt.usd(hovered.close)}
            </span>
          </span>
          <span style={{ color: T.textSub }}>
            Vol <span style={{ color: T.text }}>{hovered.volume}</span>
          </span>
        </div>
      )}

      <svg
        viewBox={`0 0 ${w} ${h}`}
        style={{ width: "100%", height }}
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Y-axis price grid + labels */}
        {Array.from({ length: gridLines + 1 }, (_, i) => {
          const price = priceMin + gridStep * i;
          const y = toY(price);
          return (
            <g key={i}>
              <line
                x1={padL}
                y1={y}
                x2={w - padR}
                y2={y}
                stroke={T.border}
                strokeWidth="0.5"
                strokeDasharray="3,3"
              />
              <text
                x={padL - 6}
                y={y + 3}
                textAnchor="end"
                fill={T.textMuted}
                fontSize="9"
                fontFamily="DM Mono, monospace"
              >
                {price >= 1000 ? `${(price / 1000).toFixed(1)}k` : price.toFixed(0)}
              </text>
            </g>
          );
        })}

        {/* Volume bars at bottom */}
        {data.map((d, i) => {
          const vPct = maxVol ? (d.volume / maxVol) : 0;
          const bullish = d.close >= d.open;
          return (
            <rect
              key={`vol-${i}`}
              x={toX(i) - candleW / 2}
              y={h - volH * vPct}
              width={candleW}
              height={volH * vPct}
              fill={bullish ? T.green : T.red}
              opacity={0.15}
              rx={1}
            />
          );
        })}

        {/* Volume separator line */}
        <line
          x1={padL}
          y1={h - volH - 4}
          x2={w - padR}
          y2={h - volH - 4}
          stroke={T.border}
          strokeWidth="0.5"
        />

        {/* Candles */}
        {data.map((d, i) => {
          const x = toX(i);
          const bullish = d.close >= d.open;
          const bodyTop = toY(Math.max(d.open, d.close));
          const bodyBot = toY(Math.min(d.open, d.close));
          const bodyH = Math.max(bodyBot - bodyTop, 1);
          const wickTop = toY(d.high);
          const wickBot = toY(d.low);
          const color = bullish ? T.green : T.red;
          const isHovered = hoveredIdx === i;

          return (
            <g
              key={i}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              style={{ cursor: "crosshair" }}
            >
              {/* Hover highlight */}
              {isHovered && (
                <rect
                  x={x - gap / 2}
                  y={0}
                  width={gap}
                  height={h}
                  fill={T.accent}
                  opacity={0.03}
                />
              )}

              {/* Wick */}
              <line
                x1={x}
                y1={wickTop}
                x2={x}
                y2={wickBot}
                stroke={color}
                strokeWidth={1.2}
                opacity={isHovered ? 1 : 0.7}
              />

              {/* Body */}
              <rect
                x={x - candleW / 2}
                y={bodyTop}
                width={candleW}
                height={bodyH}
                fill={bullish ? color : color}
                stroke={color}
                strokeWidth={0.5}
                opacity={isHovered ? 1 : 0.85}
                rx={1}
              />
            </g>
          );
        })}

        {/* X-axis labels (show every Nth) */}
        {data.map((d, i) => {
          const showEvery = Math.max(1, Math.floor(data.length / 10));
          if (i % showEvery !== 0) return null;
          return (
            <text
              key={`label-${i}`}
              x={toX(i)}
              y={h - volH - 10}
              textAnchor="middle"
              fill={T.textMuted}
              fontSize="8"
              fontFamily="DM Mono, monospace"
            >
              {d.label}
            </text>
          );
        })}
      </svg>
    </div>
  );
}
