// ─── SIDEBAR (Desktop) ──────────────────────────────────────────────────────
// Retractable sidebar with wallet connection, avatar, USDC balance display.

import { useTheme } from "../../hooks/useTheme";
import { useWallet } from "../../hooks/useWallet";
import { useSidebar } from "../../hooks/useSidebar";
import { useSignOut } from "../../App";
import { NAV_ITEMS } from "../../utils/constants";
import { fmt } from "../../utils/formatters";

function WalletAvatar({ size = 34, connected, displayName, collapsed }) {
  const { T } = useTheme();

  if (!connected) {
    return (
      <div
        style={{
          width: size,
          height: size,
          borderRadius: 10,
          border: `2px dashed ${T.textMuted}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <svg width={size * 0.45} height={size * 0.45} viewBox="0 0 16 16" fill="none">
          <rect x="1" y="4" width="14" height="10" rx="2" stroke={T.textMuted} strokeWidth="1.5" />
          <path d="M4 4V3a3 3 0 016 0v1" stroke={T.textMuted} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="11.5" cy="9.5" r="1.5" fill={T.textMuted} />
        </svg>
      </div>
    );
  }

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 10,
        background: `linear-gradient(135deg, ${T.accent}44, ${T.purple}44)`,
        border: `2px solid ${T.accent}66`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="7" r="4" fill={T.accent} opacity="0.7" />
        <ellipse cx="10" cy="17" rx="7" ry="5" fill={T.accent} opacity="0.5" />
      </svg>
      {/* Online indicator */}
      <div
        style={{
          position: "absolute",
          bottom: -1,
          right: -1,
          width: 10,
          height: 10,
          borderRadius: "50%",
          background: T.green,
          border: `2px solid ${T.surface}`,
        }}
      />
    </div>
  );
}

export default function Sidebar({ activeTab, onTabChange }) {
  const { themeName, T, toggleTheme } = useTheme();
  const { connected, address, balance, displayName, walletName, connecting, openWalletModal } = useWallet();
  const { collapsed, toggleSidebar, sidebarWidth } = useSidebar();
  const requestSignOut = useSignOut();

  return (
    <div
      className="sidebar-desktop"
      style={{
        width: sidebarWidth,
        minHeight: "100vh",
        background: T.surface,
        borderRight: `1px solid ${T.border}`,
        display: "flex",
        flexDirection: "column",
        position: "fixed",
        left: 0,
        top: 0,
        bottom: 0,
        zIndex: 100,
        transition: "width 0.25s cubic-bezier(0.4,0,0.2,1)",
        overflow: "hidden",
      }}
    >
      {/* ─── Logo + Collapse Toggle ─────────────────────────────────────── */}
      <div
        style={{
          padding: collapsed ? "18px 12px 14px" : "18px 16px 14px",
          borderBottom: `1px solid ${T.border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "space-between",
          gap: 8,
          minHeight: 64,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 9,
              background: `linear-gradient(135deg, ${T.accent}, ${T.purple})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 15,
              fontWeight: 900,
              color: "#000",
              flexShrink: 0,
            }}
          >
            D
          </div>
          {!collapsed && (
            <div style={{ overflow: "hidden", whiteSpace: "nowrap" }}>
              <div
                style={{
                  fontWeight: 900,
                  fontSize: 14,
                  letterSpacing: "-0.03em",
                  color: T.text,
                }}
              >
                Deriverse
              </div>
              <div
                style={{
                  fontSize: 8,
                  color: T.textMuted,
                  fontFamily: "DM Mono, monospace",
                  letterSpacing: "0.1em",
                }}
              >
                ANALYTICS PRO
              </div>
            </div>
          )}
        </div>

        {/* Collapse / expand toggle */}
        <button
          onClick={toggleSidebar}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          style={{
            width: 26,
            height: 26,
            borderRadius: 7,
            border: `1px solid ${T.border}`,
            background: T.surfaceAlt,
            color: T.textMuted,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 12,
            flexShrink: 0,
            transition: "all 0.15s",
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            style={{
              transform: collapsed ? "rotate(180deg)" : "none",
              transition: "transform 0.25s",
            }}
          >
            <path
              d="M9 3L5 7L9 11"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* ─── Navigation ─────────────────────────────────────────────────── */}
      <nav
        style={{
          padding: collapsed ? "10px 6px" : "10px 8px",
          flex: 1,
          overflowY: "auto",
          overflowX: "hidden",
        }}
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              title={collapsed ? item.label : undefined}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: collapsed ? "center" : "flex-start",
                gap: collapsed ? 0 : 10,
                padding: collapsed ? "10px 0" : "9px 12px",
                borderRadius: 10,
                border: "none",
                cursor: "pointer",
                textAlign: "left",
                background: isActive ? T.accentGlow : "transparent",
                color: isActive ? T.accent : T.textSub,
                fontWeight: isActive ? 700 : 500,
                fontSize: 13,
                fontFamily: "inherit",
                marginBottom: 2,
                transition: "all 0.15s",
                borderLeft: collapsed
                  ? "none"
                  : `3px solid ${isActive ? T.accent : "transparent"}`,
                position: "relative",
                overflow: "hidden",
                whiteSpace: "nowrap",
              }}
            >
              <span
                style={{
                  fontSize: 16,
                  width: 20,
                  textAlign: "center",
                  flexShrink: 0,
                }}
              >
                {item.icon}
              </span>
              {!collapsed && item.label}
              {/* Active dot for collapsed mode */}
              {collapsed && isActive && (
                <div
                  style={{
                    position: "absolute",
                    left: 2,
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: 3,
                    height: 14,
                    borderRadius: 2,
                    background: T.accent,
                  }}
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* ─── Bottom Section: Wallet + Profile ───────────────────────────── */}
      <div
        style={{
          borderTop: `1px solid ${T.border}`,
          padding: collapsed ? "12px 6px 32px" : "14px 12px",
          display: "flex",
          flexDirection: "column",
          gap: 10,
          position: "relative",
        }}
      >
        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          title={collapsed ? (themeName === "dark" ? "Light Mode" : "Dark Mode") : undefined}
          style={{
            width: "100%",
            padding: collapsed ? "8px 0" : "8px 12px",
            borderRadius: 9,
            border: `1px solid ${T.border}`,
            background: T.surfaceAlt,
            color: T.textSub,
            cursor: "pointer",
            fontSize: 12,
            fontFamily: "inherit",
            display: "flex",
            alignItems: "center",
            justifyContent: collapsed ? "center" : "flex-start",
            gap: 8,
            fontWeight: 600,
            transition: "all 0.15s",
          }}
        >
          <span style={{ fontSize: 14, flexShrink: 0 }}>
            {themeName === "dark" ? "☀️" : "🌙"}
          </span>
          {!collapsed && (themeName === "dark" ? "Light Mode" : "Dark Mode")}
        </button>

        {/* Wallet connect / balance */}
        {!connected ? (
          <button
            onClick={openWalletModal}
            disabled={connecting}
            style={{
              width: "100%",
              padding: collapsed ? "10px 0" : "10px 12px",
              borderRadius: 10,
              border: `1px solid ${T.accent}66`,
              background: `${T.accent}12`,
              color: T.accent,
              cursor: connecting ? "wait" : "pointer",
              fontSize: 12,
              fontWeight: 700,
              fontFamily: "DM Mono, monospace",
              display: "flex",
              alignItems: "center",
              justifyContent: collapsed ? "center" : "flex-start",
              gap: 8,
              transition: "all 0.2s",
              animation: connecting ? "none" : "connectPulse 2s infinite",
              opacity: connecting ? 0.6 : 1,
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
              <rect x="1" y="4" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.3" />
              <path d="M4 4V3a3 3 0 016 0v1" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
              <circle cx="11.5" cy="9.5" r="1.5" fill="currentColor" />
            </svg>
            {!collapsed && (connecting ? "Connecting..." : "Connect Wallet")}
          </button>
        ) : (
          <div
            style={{
              background: T.surfaceAlt,
              border: `1px solid ${T.border}`,
              borderRadius: 10,
              padding: collapsed ? "8px 4px" : "10px 12px",
              display: "flex",
              flexDirection: "column",
              gap: 6,
              transition: "all 0.15s",
            }}
          >
            {!collapsed && (
              <>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontSize: 9,
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      color: T.textMuted,
                      fontFamily: "DM Mono, monospace",
                    }}
                  >
                    BALANCE
                  </span>
                  <span
                    style={{
                      fontSize: 8,
                      padding: "2px 6px",
                      borderRadius: 10,
                      background: T.greenDim,
                      color: T.green,
                      fontWeight: 700,
                      fontFamily: "DM Mono, monospace",
                    }}
                  >
                    USDC
                  </span>
                </div>
                <span
                  style={{
                    fontSize: 18,
                    fontWeight: 800,
                    color: T.text,
                    fontFamily: "DM Mono, monospace",
                    letterSpacing: "-0.02em",
                  }}
                >
                  ${balance?.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </span>
                <span
                  style={{
                    fontSize: 10,
                    color: T.textMuted,
                    fontFamily: "DM Mono, monospace",
                  }}
                >
                  {address}
                </span>
              </>
            )}
            {collapsed && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 2,
                }}
                title={`$${balance?.toLocaleString()} USDC`}
              >
                <span style={{ fontSize: 10, color: T.green, fontWeight: 700 }}>$</span>
                <span
                  style={{
                    fontSize: 9,
                    color: T.text,
                    fontWeight: 700,
                    fontFamily: "DM Mono, monospace",
                  }}
                >
                  {(balance / 1000).toFixed(1)}k
                </span>
              </div>
            )}
          </div>
        )}

        {/* User profile row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: collapsed ? "center" : "flex-start",
            gap: collapsed ? 0 : 10,
            padding: collapsed ? "4px 0" : "6px 6px",
            borderRadius: 10,
            background: connected ? T.surfaceAlt : "transparent",
            border: connected ? `1px solid ${T.border}` : "1px solid transparent",
          }}
        >
          <WalletAvatar
            size={collapsed ? 30 : 32}
            connected={connected}
            displayName={displayName}
            collapsed={collapsed}
          />
          {!collapsed && (
            <div style={{ overflow: "hidden", minWidth: 0, flex: 1 }}>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: T.text,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {connected ? (walletName || displayName) : "Not Connected"}
              </div>
              <div
                style={{
                  fontSize: 9,
                  color: T.textMuted,
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                {connected ? (
                  <>
                    <span
                      style={{
                        display: "inline-block",
                        width: 5,
                        height: 5,
                        borderRadius: "50%",
                        background: T.green,
                        animation: "pulse 2s infinite",
                      }}
                    />
                    Pro Plan Active
                  </>
                ) : (
                  "Connect to get started"
                )}
              </div>
            </div>
          )}
          {/* Sign out button (inline) */}
          {connected && !collapsed && (
            <button
              onClick={requestSignOut}
              title="Sign out"
              style={{
                width: 28,
                height: 28,
                borderRadius: 7,
                border: `1px solid ${T.border}`,
                background: "transparent",
                color: T.textMuted,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                transition: "all 0.15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = T.redDim;
                e.currentTarget.style.borderColor = `${T.red}44`;
                e.currentTarget.style.color = T.red;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.borderColor = T.border;
                e.currentTarget.style.color = T.textMuted;
              }}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M5 1.5H3C2.17 1.5 1.5 2.17 1.5 3V11C1.5 11.83 2.17 12.5 3 12.5H5"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
                <path
                  d="M9.5 9.5L12.5 7L9.5 4.5"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M5.5 7H12"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          )}
          {/* Sign out button (collapsed) */}
          {connected && collapsed && (
            <button
              onClick={requestSignOut}
              title="Sign out"
              style={{
                position: "absolute",
                bottom: 8,
                left: "50%",
                transform: "translateX(-50%)",
                width: 24,
                height: 24,
                borderRadius: 6,
                border: `1px solid ${T.border}`,
                background: "transparent",
                color: T.textMuted,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 10,
                transition: "all 0.15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = T.redDim;
                e.currentTarget.style.borderColor = `${T.red}44`;
                e.currentTarget.style.color = T.red;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.borderColor = T.border;
                e.currentTarget.style.color = T.textMuted;
              }}
            >
              <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                <path
                  d="M5 1.5H3C2.17 1.5 1.5 2.17 1.5 3V11C1.5 11.83 2.17 12.5 3 12.5H5"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
                <path
                  d="M9.5 9.5L12.5 7L9.5 4.5"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M5.5 7H12"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
