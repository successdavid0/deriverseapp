// ─── ALERT BANNER ───────────────────────────────────────────────────────────
// Renders floating alert toasts for risk warnings, export confirmations, etc.

import { useTheme } from "../../hooks/useTheme";
import { useSettings } from "../../hooks/useSettings";

export default function AlertBanner() {
  const { T } = useTheme();
  const { alerts, dismissAlert } = useSettings();

  if (!alerts.length) return null;

  const typeStyles = {
    warning: { bg: T.redDim, border: `${T.red}44`, color: T.red, icon: "⚠" },
    success: { bg: T.greenDim, border: `${T.green}44`, color: T.green, icon: "✓" },
    info: { bg: T.accentGlow, border: `${T.accent}44`, color: T.accent, icon: "ℹ" },
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 12,
        right: 12,
        left: 12,
        zIndex: 1200,
        display: "flex",
        flexDirection: "column",
        gap: 8,
        maxWidth: 380,
        marginLeft: "auto",
      }}
    >
      {alerts.map((alert) => {
        const s = typeStyles[alert.type] || typeStyles.info;
        return (
          <div
            key={alert.id}
            style={{
              background: T.surface,
              border: `1px solid ${s.border}`,
              borderLeft: `3px solid ${s.color}`,
              borderRadius: 12,
              padding: "12px 16px",
              display: "flex",
              gap: 10,
              alignItems: "flex-start",
              boxShadow: `0 8px 24px rgba(0,0,0,0.3)`,
              animation: "slideIn 0.2s ease",
            }}
          >
            <span style={{ fontSize: 16, flexShrink: 0, marginTop: 1 }}>{s.icon}</span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: T.text }}>
                {alert.title}
              </div>
              <div style={{ fontSize: 11, color: T.textMuted, marginTop: 2, lineHeight: 1.4 }}>
                {alert.message}
              </div>
            </div>
            <button
              onClick={() => dismissAlert(alert.id)}
              style={{
                background: "none",
                border: "none",
                color: T.textMuted,
                cursor: "pointer",
                fontSize: 14,
                padding: 0,
                lineHeight: 1,
                flexShrink: 0,
              }}
            >
              ×
            </button>
          </div>
        );
      })}
    </div>
  );
}
