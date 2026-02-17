// ─── LINE CHART (Equity Curve) ──────────────────────────────────────────────
// SVG line chart with gradient fills, hover crosshair, and data tooltip.

import { useState } from "react";
import { useTheme } from "../../hooks/useTheme";
import { fmt } from "../../utils/formatters";

export default function LineChart({ data, height = 180 }) {
  const { T } = useTheme();
  const [hoveredIdx, setHoveredIdx] = useState(null);

  if (!data.length) return null;

  const values = data.map((d) => d.pnl);
  const min = Math.min(...values, 0);
  const max = Math.max(...values, 0);
  const range = max - min || 1;
  const w = 600;
  const h = height;

  const toX = (i) => (i / (data.length - 1)) * w;
  const toY = (v) => h - ((v - min) / range) * h;
  const zeroY = toY(0);

  const pts = data.map((d, i) => `${toX(i)},${toY(d.pnl)}`).join(" ");

  const areaAbove =
    `0,${zeroY} ` +
    data.map((d, i) => `${toX(i)},${Math.min(toY(d.pnl), zeroY)}`).join(" ") +
    ` ${w},${zeroY}`;

  const areaBelow =
    `0,${zeroY} ` +
    data.map((d, i) => `${toX(i)},${Math.max(toY(d.pnl), zeroY)}`).join(" ") +
    ` ${w},${zeroY}`;

  const hovered = hoveredIdx !== null ? data[hoveredIdx] : null;
  const hx = hoveredIdx !== null ? toX(hoveredIdx) : 0;
  const hy = hoveredIdx !== null ? toY(hovered.pnl) : 0;

  return (
    <div style={{ position: "relative", width: "100%" }}>
      {/* Hover tooltip */}
      {hovered && (
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            background: T.surface,
            border: `1px solid ${T.border}`,
            borderRadius: 8,
            padding: "8px 12px",
            zIndex: 10,
            display: "flex",
            gap: 14,
            fontSize: 11,
            fontFamily: "DM Mono, monospace",
          }}
        >
          {hovered.ts && (
            <span style={{ color: T.textMuted }}>
              {new Date(hovered.ts).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
            </span>
          )}
          <span style={{ color: hovered.pnl >= 0 ? T.green : T.red, fontWeight: 700 }}>
            {fmt.usd(hovered.pnl, true)}
          </span>
          {hovered.tradePnl !== undefined && (
            <span style={{ color: T.textSub }}>
              Trade: {fmt.usd(hovered.tradePnl, true)}
            </span>
          )}
        </div>
      )}

      <svg
        viewBox={`0 0 ${w} ${h}`}
        style={{ width: "100%", height }}
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="aboveGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={T.green} stopOpacity="0.20" />
            <stop offset="100%" stopColor={T.green} stopOpacity="0" />
          </linearGradient>
          <linearGradient id="belowGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={T.red} stopOpacity="0" />
            <stop offset="100%" stopColor={T.red} stopOpacity="0.20" />
          </linearGradient>
        </defs>

        {/* Zero line */}
        <line
          x1="0" y1={zeroY} x2={w} y2={zeroY}
          stroke={T.border} strokeWidth="1" strokeDasharray="4,4"
        />

        {/* Area fills */}
        <polygon points={areaAbove} fill="url(#aboveGrad)" />
        <polygon points={areaBelow} fill="url(#belowGrad)" />

        {/* Main line */}
        <polyline
          points={pts}
          fill="none"
          stroke={T.accent}
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Data dots */}
        {data.length < 60 &&
          data.map((d, i) => (
            <circle
              key={i}
              cx={toX(i)}
              cy={toY(d.pnl)}
              r={hoveredIdx === i ? 4 : 2.5}
              fill={d.pnl >= 0 ? T.green : T.red}
              stroke={T.surface}
              strokeWidth={hoveredIdx === i ? 2 : 1}
            />
          ))}

        {/* Hover crosshair */}
        {hoveredIdx !== null && (
          <>
            <line
              x1={hx} y1={0} x2={hx} y2={h}
              stroke={T.textMuted} strokeWidth="0.5" strokeDasharray="3,3"
            />
            <line
              x1={0} y1={hy} x2={w} y2={hy}
              stroke={T.textMuted} strokeWidth="0.5" strokeDasharray="3,3"
            />
            <circle
              cx={hx} cy={hy} r={5}
              fill={hovered.pnl >= 0 ? T.green : T.red}
              stroke={T.surface} strokeWidth={2}
            />
          </>
        )}

        {/* Invisible hover rectangles for mouse detection */}
        {data.map((d, i) => {
          const sliceW = w / data.length;
          return (
            <rect
              key={`hover-${i}`}
              x={toX(i) - sliceW / 2}
              y={0}
              width={sliceW}
              height={h}
              fill="transparent"
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              style={{ cursor: "crosshair" }}
            />
          );
        })}
      </svg>
    </div>
  );
}
