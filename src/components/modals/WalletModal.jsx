// ─── WALLET SELECTION MODAL ─────────────────────────────────────────────────
// Shows all supported wallets in a grid when "Connect Wallet" is clicked.

import { useState } from "react";
import { useTheme } from "../../hooks/useTheme";
import { useWallet, WALLETS } from "../../hooks/useWallet";

const CATEGORIES = ["All", "Popular", "Solana", "EVM", "Mobile", "Hardware"];

export default function WalletModal() {
  const { T } = useTheme();
  const { modalOpen, closeWalletModal, connectWallet, connecting, walletId } =
    useWallet();
  const [filter, setFilter] = useState("All");
  const [hovered, setHovered] = useState(null);

  if (!modalOpen) return null;

  const filtered =
    filter === "All"
      ? WALLETS
      : WALLETS.filter((w) => w.tag === filter || w.type === filter);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.75)",
        backdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        zIndex: 1000,
        padding: 0,
        animation: "fadeIn 0.15s ease",
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeWalletModal();
      }}
    >
      <div
        style={{
          background: T.surface,
          border: `1px solid ${T.border}`,
          borderRadius: "20px 20px 0 0",
          padding: 0,
          width: "100%",
          maxWidth: 520,
          maxHeight: "90vh",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          boxShadow: `0 -8px 40px rgba(0,0,0,0.4)`,
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "22px 24px 16px",
            borderBottom: `1px solid ${T.border}`,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <div>
              <h3
                style={{
                  margin: 0,
                  fontSize: 18,
                  fontWeight: 900,
                  color: T.text,
                  letterSpacing: "-0.02em",
                }}
              >
                Connect Wallet
              </h3>
              <p
                style={{
                  margin: "4px 0 0",
                  fontSize: 12,
                  color: T.textMuted,
                }}
              >
                Choose your preferred wallet to continue
              </p>
            </div>
            <button
              onClick={closeWalletModal}
              style={{
                background: T.surfaceAlt,
                border: `1px solid ${T.border}`,
                color: T.textSub,
                width: 34,
                height: 34,
                borderRadius: 10,
                cursor: "pointer",
                fontSize: 16,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.15s",
              }}
            >
              ×
            </button>
          </div>

          {/* Category filter pills */}
          <div
            style={{
              display: "flex",
              gap: 6,
              flexWrap: "wrap",
            }}
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                style={{
                  padding: "5px 12px",
                  borderRadius: 20,
                  border: `1px solid ${
                    filter === cat ? T.accent : T.border
                  }`,
                  background:
                    filter === cat ? T.accentGlow : "transparent",
                  color: filter === cat ? T.accent : T.textMuted,
                  fontSize: 11,
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "DM Mono, monospace",
                  transition: "all 0.15s",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Wallet grid */}
        <div
          style={{
            padding: "16px 20px 20px",
            overflowY: "auto",
            flex: 1,
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 8,
            }}
          >
            {filtered.map((w) => {
              const isConnecting = connecting && walletId === w.id;
              const isHovered = hovered === w.id;

              return (
                <button
                  key={w.id}
                  onClick={() => connectWallet(w.id)}
                  disabled={connecting}
                  onMouseEnter={() => setHovered(w.id)}
                  onMouseLeave={() => setHovered(null)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "14px 16px",
                    borderRadius: 14,
                    border: `1px solid ${
                      isHovered ? `${w.color}66` : T.border
                    }`,
                    background: isHovered
                      ? `${w.color}08`
                      : T.surfaceAlt,
                    cursor: connecting ? "wait" : "pointer",
                    textAlign: "left",
                    fontFamily: "inherit",
                    transition: "all 0.15s",
                    opacity: isConnecting ? 0.6 : 1,
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {/* Wallet icon */}
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 10,
                      background: `${w.color}15`,
                      border: `1px solid ${w.color}30`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 20,
                      flexShrink: 0,
                    }}
                  >
                    {w.icon}
                  </div>

                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: T.text,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {isConnecting ? "Connecting..." : w.name}
                    </div>
                    <div
                      style={{
                        fontSize: 10,
                        color: T.textMuted,
                        marginTop: 2,
                        fontFamily: "DM Mono, monospace",
                      }}
                    >
                      {w.type}
                    </div>
                  </div>

                  {/* Tag badge */}
                  {isHovered && !connecting && (
                    <div
                      style={{
                        position: "absolute",
                        top: 6,
                        right: 6,
                        fontSize: 8,
                        fontWeight: 700,
                        letterSpacing: "0.06em",
                        padding: "2px 6px",
                        borderRadius: 6,
                        background: `${w.color}20`,
                        color: w.color === "#000000" ? T.textSub : w.color,
                        fontFamily: "DM Mono, monospace",
                      }}
                    >
                      {w.tag}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            padding: "14px 20px",
            borderTop: `1px solid ${T.border}`,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <div
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: T.green,
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontSize: 10,
              color: T.textMuted,
              lineHeight: 1.5,
            }}
          >
            Wallets are detected automatically. Only connect wallets you trust.
            Your keys remain in your wallet at all times.
          </span>
        </div>
      </div>
    </div>
  );
}
