// ─── CONNECT PROMPT ─────────────────────────────────────────────────────────
// Full-page prompt shown when no wallet is connected. Responsive for mobile.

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
        minHeight: "calc(100vh - 240px)",
        textAlign: "center",
        padding: "24px 16px",
      }}
    >
      {/* Icon */}
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: 16,
          background: T.surfaceAlt,
          border: `1px solid ${T.border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 20,
        }}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
          <rect x="2" y="6" width="20" height="14" rx="3" stroke={T.textMuted} strokeWidth="1.5" />
          <path d="M6 6V5a4 4 0 018 0v1" stroke={T.textMuted} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="17" cy="13.5" r="2" fill={T.textMuted} />
        </svg>
      </div>

      {/* Title */}
      <h2
        style={{
          margin: 0,
          fontSize: 20,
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
          margin: "10px 0 0",
          fontSize: 13,
          color: T.textSub,
          lineHeight: 1.6,
          maxWidth: 360,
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
          marginTop: 24,
          padding: "12px 32px",
          borderRadius: 12,
          border: "none",
          background: T.text,
          color: T.bg,
          fontSize: 14,
          fontWeight: 800,
          cursor: connecting ? "wait" : "pointer",
          fontFamily: "inherit",
          display: "flex",
          alignItems: "center",
          gap: 8,
          transition: "opacity 0.15s",
          opacity: connecting ? 0.6 : 1,
        }}
        onMouseEnter={(e) => {
          if (!connecting) e.currentTarget.style.opacity = "0.85";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.opacity = connecting ? "0.6" : "1";
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <rect x="2" y="6" width="20" height="14" rx="3" stroke="currentColor" strokeWidth="1.8" />
          <path d="M6 6V5a4 4 0 018 0v1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="17" cy="13.5" r="2" fill="currentColor" />
        </svg>
        {connecting ? "Connecting..." : "Connect Wallet"}
      </button>

      {/* Features preview — 2 columns on mobile */}
      <div
        style={{
          marginTop: 32,
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 8,
          maxWidth: 400,
          width: "100%",
        }}
      >
        {[
          { icon: "◈", label: "Portfolio", desc: "P&L tracking" },
          { icon: "≡", label: "Journal", desc: "Trade history" },
          { icon: "◎", label: "Risk", desc: "Drawdown metrics" },
          { icon: "⏱", label: "Time", desc: "Performance" },
        ].map((f) => (
          <div
            key={f.label}
            style={{
              background: T.surface,
              border: `1px solid ${T.border}`,
              borderRadius: 10,
              padding: "12px 10px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 18, marginBottom: 6, opacity: 0.5 }}>{f.icon}</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: T.text, marginBottom: 2 }}>{f.label}</div>
            <div style={{ fontSize: 9, color: T.textMuted }}>{f.desc}</div>
          </div>
        ))}
      </div>

      {/* Security note */}
      <p
        style={{
          marginTop: 24,
          fontSize: 10,
          color: T.textMuted,
          display: "flex",
          alignItems: "center",
          gap: 5,
        }}
      >
        <span style={{ fontSize: 12 }}>🔒</span>
        Your keys stay in your wallet.
      </p>
    </div>
  );
}
