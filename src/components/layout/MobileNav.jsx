// ─── MOBILE NAV BAR ─────────────────────────────────────────────────────────
// Fixed bottom tab bar with horizontal scroll for all 8 nav items.
// Uses safe-area-inset for devices with home indicators (iPhone notch).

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
        zIndex: 200,
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
      }}
    >
      <div
        style={{
          display: "flex",
          overflowX: "auto",
          overflowY: "hidden",
          WebkitOverflowScrolling: "touch",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          padding: "6px 4px 8px",
          gap: 0,
        }}
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              style={{
                flex: "0 0 auto",
                minWidth: 56,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 3,
                padding: "6px 8px",
                background: isActive ? T.accentGlow : "none",
                border: "none",
                borderRadius: 10,
                cursor: "pointer",
                color: isActive ? T.accent : T.textMuted,
                transition: "all 0.15s",
                position: "relative",
              }}
            >
              <span style={{ fontSize: 18, lineHeight: 1 }}>{item.icon}</span>
              <span
                style={{
                  fontSize: 8,
                  fontWeight: isActive ? 800 : 600,
                  fontFamily: "DM Mono, monospace",
                  letterSpacing: "0.02em",
                  whiteSpace: "nowrap",
                }}
              >
                {item.label.split(" ")[0].toUpperCase()}
              </span>
              {/* Active indicator dot */}
              {isActive && (
                <div
                  style={{
                    position: "absolute",
                    top: 2,
                    right: 2,
                    width: 4,
                    height: 4,
                    borderRadius: "50%",
                    background: T.accent,
                  }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
