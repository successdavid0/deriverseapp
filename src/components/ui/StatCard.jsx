// ─── STAT CARD ──────────────────────────────────────────────────────────────
import { useTheme } from "../../hooks/useTheme";
import { useSettings } from "../../hooks/useSettings";
import { SparkLine } from "../charts";

export default function StatCard({
  label,
  value,
  sub,
  sparkData,
  color,
  icon,
  trend,
}) {
  const { T } = useTheme();
  const { settings } = useSettings();
  const trendColor =
    trend === "up" ? T.green : trend === "down" ? T.red : T.textSub;

  return (
    <div
      style={{
        background: T.surface,
        border: `1px solid ${T.border}`,
        borderRadius: 14,
        padding: "16px 18px",
        display: "flex",
        flexDirection: "column",
        gap: 8,
        position: "relative",
        overflow: "hidden",
        transition: "border-color 0.2s, box-shadow 0.2s",
        cursor: "default",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = T.accent;
        e.currentTarget.style.boxShadow = `0 0 18px ${T.accentGlow}`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = T.border;
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {/* Decorative radial glow */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: 80,
          height: 80,
          background: `radial-gradient(circle at top right, ${color}18 0%, transparent 70%)`,
          borderRadius: "0 14px 0 0",
        }}
      />

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <span
          style={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: T.textSub,
            fontFamily: "DM Mono, monospace",
          }}
        >
          {label}
        </span>
        <span style={{ fontSize: 18, opacity: 0.7 }}>{icon}</span>
      </div>

      <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
        <span
          style={{
            fontSize: 22,
            fontWeight: 800,
            color,
            fontFamily: "DM Mono, monospace",
            letterSpacing: "-0.03em",
          }}
        >
          {value}
        </span>
        {trend && (
          <span style={{ fontSize: 11, color: trendColor, fontWeight: 600 }}>
            {trend === "up" ? "▲" : "▼"} {sub}
          </span>
        )}
      </div>

      {!trend && sub && (
        <span style={{ fontSize: 11, color: T.textMuted }}>{sub}</span>
      )}

      {sparkData && settings.showSparklines && (
        <div style={{ marginTop: 4 }}>
          <SparkLine data={sparkData} color={color} height={32} width={140} />
        </div>
      )}
    </div>
  );
}
