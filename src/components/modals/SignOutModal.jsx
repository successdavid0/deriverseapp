// ─── SIGN OUT CONFIRMATION MODAL ─────────────────────────────────────────────
import { useTheme } from "../../hooks/useTheme";
import { useWallet } from "../../hooks/useWallet";

export default function SignOutModal({ open, onClose }) {
  const { T } = useTheme();
  const { walletName, address, disconnectWallet } = useWallet();

  if (!open) return null;

  const handleSignOut = () => {
    disconnectWallet();
    onClose();
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.7)",
        backdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1100,
        padding: 20,
        animation: "fadeIn 0.15s ease",
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        style={{
          background: T.surface,
          border: `1px solid ${T.border}`,
          borderRadius: 18,
          padding: 28,
          width: "100%",
          maxWidth: 380,
          boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
          textAlign: "center",
        }}
      >
        {/* Icon */}
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 14,
            background: T.redDim,
            border: `1px solid ${T.red}33`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 18px",
          }}
        >
          <svg width="24" height="24" viewBox="0 0 14 14" fill="none">
            <path
              d="M5 1.5H3C2.17 1.5 1.5 2.17 1.5 3V11C1.5 11.83 2.17 12.5 3 12.5H5"
              stroke={T.red}
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <path
              d="M9.5 9.5L12.5 7L9.5 4.5"
              stroke={T.red}
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M5.5 7H12"
              stroke={T.red}
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Text */}
        <h3
          style={{
            margin: "0 0 6px",
            fontSize: 17,
            fontWeight: 800,
            color: T.text,
          }}
        >
          Sign Out?
        </h3>
        <p
          style={{
            margin: "0 0 6px",
            fontSize: 13,
            color: T.textSub,
            lineHeight: 1.5,
          }}
        >
          Disconnect your <strong style={{ color: T.text }}>{walletName}</strong> wallet
        </p>
        <p
          style={{
            margin: "0 0 22px",
            fontSize: 11,
            color: T.textMuted,
            fontFamily: "DM Mono, monospace",
          }}
        >
          {address}
        </p>

        {/* Buttons */}
        <div style={{ display: "flex", gap: 10 }}>
          <button
            onClick={onClose}
            style={{
              flex: 1,
              padding: "12px",
              background: T.surfaceAlt,
              border: `1px solid ${T.border}`,
              borderRadius: 10,
              color: T.textSub,
              fontWeight: 600,
              fontSize: 13,
              cursor: "pointer",
              fontFamily: "inherit",
              transition: "all 0.15s",
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSignOut}
            style={{
              flex: 1,
              padding: "12px",
              background: T.red,
              border: "none",
              borderRadius: 10,
              color: "#fff",
              fontWeight: 800,
              fontSize: 13,
              cursor: "pointer",
              fontFamily: "inherit",
              transition: "all 0.15s",
            }}
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
