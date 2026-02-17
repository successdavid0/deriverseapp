// ─── MOBILE NAV BAR ─────────────────────────────────────────────────────────
import { useTheme } from "../../hooks/useTheme";
import { NAV_ITEMS } from "../../utils/constants";

export default function MobileNav({ activeTab, onTabChange }) {
  const { T } = useTheme();

  return (
    <div
      className="mobile-nav"
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        background: T.surface,
        borderTop: `1px solid ${T.border}`,
        display: "flex",
        zIndex: 200,
        padding: "8px 4px",
      }}
    >
      {NAV_ITEMS.map((item) => (
        <button
          key={item.id}
          onClick={() => onTabChange(item.id)}
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
            padding: "6px 0",
            background: "none",
            border: "none",
            cursor: "pointer",
            color: activeTab === item.id ? T.accent : T.textMuted,
          }}
        >
          <span style={{ fontSize: 18 }}>{item.icon}</span>
          <span
            style={{
              fontSize: 8,
              fontWeight: 700,
              fontFamily: "DM Mono, monospace",
              letterSpacing: "0.04em",
            }}
          >
            {item.label.split(" ")[0].toUpperCase()}
          </span>
        </button>
      ))}
    </div>
  );
}
