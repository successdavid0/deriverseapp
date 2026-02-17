// ─── DONUT CHART ────────────────────────────────────────────────────────────
import { useTheme } from "../../hooks/useTheme";

export default function DonutChart({ segments, size = 100 }) {
  const { T } = useTheme();
  const total = segments.reduce((s, sg) => s + sg.value, 0);
  const r = 38;
  const cx = 50;
  const cy = 50;
  const stroke = 14;
  let cum = -90;

  const arcs = segments.map((sg) => {
    const pct = (sg.value / total) * 360;
    const start = cum;
    cum += pct;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const x1 = cx + r * Math.cos(toRad(start));
    const y1 = cy + r * Math.sin(toRad(start));
    const x2 = cx + r * Math.cos(toRad(start + pct));
    const y2 = cy + r * Math.sin(toRad(start + pct));
    const large = pct > 180 ? 1 : 0;
    return {
      ...sg,
      d: `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`,
      pct,
    };
  });

  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke={T.border}
        strokeWidth={stroke}
      />
      {arcs.map((arc, i) => (
        <path
          key={i}
          d={arc.d}
          fill="none"
          stroke={arc.color}
          strokeWidth={stroke}
          strokeLinecap="round"
          opacity={0.9}
        >
          <title>
            {arc.label}: {arc.pct.toFixed(1)}%
          </title>
        </path>
      ))}
    </svg>
  );
}
