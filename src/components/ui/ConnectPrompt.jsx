// ─── CONNECT PROMPT ─────────────────────────────────────────────────────────
// Full-page prompt shown when no wallet is connected. Blocks all analytics.

import { useTheme } from "../../hooks/useTheme";
import { useWallet } from "../../hooks/useWallet";

export default function ConnectPrompt() {
  const { T } = useTheme();
  const { openWalletModal, connecting } = useWallet();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "calc(100vh - 200px)",
        textAlign: "center",
        padding: 40,
      }}
    >
      {/* Icon */}
      <div
        style={{
          width: 80,
          height: 80,
          borderRadius: 20,
          background: T.surfaceAlt,
          border: `1px solid ${T.border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 28,
        }}
      >
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
          <rect x="2" y="6" width="20" height="14" rx="3" stroke={T.textMuted} strokeWidth="1.5" />
          <path d="M6 6V5a4 4 0 018 0v1" stroke={T.textMuted} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="17" cy="13.5" r="2" fill={T.textMuted} />
        </svg>
      </div>

      {/* Title */}
      <h2
        style={{
          margin: 0,
          fontSize: 22,
          fontWeight: 900,
          color: T.text,
          letterSpacing: "-0.02em",
        }}
      >
        Connect Your Wallet
      </h2>

      {/* Description */}
      <p
        style={{
          margin: "12px 0 0",
          fontSize: 14,
          color: T.textSub,
          lineHeight: 1.6,
          maxWidth: 420,
        }}
      >
        Connect a wallet to view your trading analytics, P&L performance,
        trade journal, and risk metrics.
      </p>

      {/* Connect button */}
      <button
        onClick={openWalletModal}
        disabled={connecting}
        style={{
          marginTop: 28,
          padding: "14px 36px",
          borderRadius: 12,
          border: "none",
          background: T.text,
          color: T.bg,
          fontSize: 15,
          fontWeight: 800,
          cursor: connecting ? "wait" : "pointer",
          fontFamily: "inherit",
          display: "flex",
          alignItems: "center",
          gap: 10,
          transition: "opacity 0.15s, transform 0.15s",
          opacity: connecting ? 0.6 : 1,
        }}
        onMouseEnter={(e) => {
          if (!connecting) e.currentTarget.style.opacity = "0.85";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.opacity = connecting ? "0.6" : "1";
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <rect x="2" y="6" width="20" height="14" rx="3" stroke="currentColor" strokeWidth="1.8" />
          <path d="M6 6V5a4 4 0 018 0v1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="17" cy="13.5" r="2" fill="currentColor" />
        </svg>
        {connecting ? "Connecting..." : "Connect Wallet"}
      </button>

      {/* Features preview */}
      <div
        style={{
          marginTop: 48,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: 12,
          maxWidth: 560,
          width: "100%",
        }}
      >
        {[
          { icon: "◈", label: "Portfolio Overview", desc: "Real-time P&L tracking" },
          { icon: "≡", label: "Trade Journal", desc: "Annotated trade history" },
          { icon: "◎", label: "Risk Analytics", desc: "Drawdown & risk metrics" },
          { icon: "⏱", label: "Time Analysis", desc: "Performance by time" },
        ].map((f) => (
          <div
            key={f.label}
            style={{
              background: T.surface,
              border: `1px solid ${T.border}`,
              borderRadius: 12,
              padding: "16px 14px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 22, marginBottom: 8, opacity: 0.5 }}>{f.icon}</div>
            <div style={{ fontSize: 12, fontWeight: 700, color: T.text, marginBottom: 3 }}>{f.label}</div>
            <div style={{ fontSize: 10, color: T.textMuted }}>{f.desc}</div>
          </div>
        ))}
      </div>

      {/* Security note */}
      <p
        style={{
          marginTop: 32,
          fontSize: 11,
          color: T.textMuted,
          display: "flex",
          alignItems: "center",
          gap: 6,
        }}
      >
        <span style={{ fontSize: 14 }}>🔒</span>
        Your keys stay in your wallet. We never request signing permissions.
      </p>
    </div>
  );
}
