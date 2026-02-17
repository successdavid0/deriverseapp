// ─── BAR CHART ──────────────────────────────────────────────────────────────
// Vertical bar chart with value labels on top of each bar and axis labels below.

import { useState } from "react";
import { useTheme } from "../../hooks/useTheme";
import { useSettings } from "../../hooks/useSettings";
import { fmt } from "../../utils/formatters";

export default function BarChart({
  data,
  valueKey,
  labelKey,
  height = 140,
  colorFn,
  showValues = true,
}) {
  const { T } = useTheme();
  const { settings } = useSettings();
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const max = Math.max(...data.map((d) => Math.abs(d[valueKey])));
  const animate = settings.animateCharts;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        gap: 2,
        height,
        width: "100%",
        padding: "0 4px",
      }}
    >
      {data.map((d, i) => {
        const v = d[valueKey];
        const pct = max ? (Math.abs(v) / max) * 100 : 0;
        const color = colorFn
          ? colorFn(v, d)
          : v >= 0
          ? T.green
          : T.red;
        const isHovered = hoveredIdx === i;

        return (
          <div
            key={i}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 2,
              position: "relative",
            }}
            onMouseEnter={() => setHoveredIdx(i)}
            onMouseLeave={() => setHoveredIdx(null)}
          >
            {/* Value label on hover */}
            {showValues && isHovered && (
              <div
                style={{
                  position: "absolute",
                  bottom: `calc(${pct}% + 20px)`,
                  background: T.surface,
                  border: `1px solid ${T.border}`,
                  borderRadius: 6,
                  padding: "3px 7px",
                  fontSize: 9,
                  fontWeight: 700,
                  color: v >= 0 ? T.green : T.red,
                  fontFamily: "DM Mono, monospace",
                  whiteSpace: "nowrap",
                  zIndex: 10,
                  pointerEvents: "none",
                  boxShadow: `0 2px 8px ${T.bg}`,
                }}
              >
                {fmt.usd(v, true)}
              </div>
            )}

            {/* Bar */}
            <div
              style={{
                width: "100%",
                height: `${pct}%`,
                minHeight: 2,
                background: color,
                borderRadius: "3px 3px 0 0",
                opacity: isHovered ? 1 : 0.75,
                transition: animate ? "height 0.5s ease, opacity 0.15s" : "none",
                cursor: "crosshair",
              }}
              title={`${d[labelKey]}: ${fmt.usd(v)}`}
            />

            {/* X-axis label */}
            {data.length <= 31 && (
              <span
                style={{
                  fontSize: data.length > 12 ? 7 : 8,
                  color: isHovered ? T.text : T.textMuted,
                  writingMode: "horizontal-tb",
                  whiteSpace: "nowrap",
                  fontFamily: "DM Mono, monospace",
                  fontWeight: isHovered ? 700 : 400,
                  transition: "color 0.15s",
                }}
              >
                {d[labelKey]}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
