// ─── ANNOTATION MODAL ───────────────────────────────────────────────────────
// Modal for adding/editing trade notes in the journal.

import { useState } from "react";
import { useTheme } from "../../hooks/useTheme";
import { fmt } from "../../utils/formatters";

export default function AnnotateModal({ trade, onSave, onClose }) {
  const { themeName, T } = useTheme();
  const [note, setNote] = useState(trade?.note || "");

  if (!trade) return null;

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
        zIndex: 1000,
        padding: 20,
      }}
    >
      <div
        style={{
          background: T.surface,
          border: `1px solid ${T.border}`,
          borderRadius: 18,
          padding: 28,
          width: "100%",
          maxWidth: 440,
          boxShadow: "0 24px 60px rgba(0,0,0,0.4)",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <div>
            <h3
              style={{
                margin: 0,
                color: T.text,
                fontSize: 16,
                fontWeight: 800,
              }}
            >
              {trade.id} · {trade.symbol}
            </h3>
            <span style={{ fontSize: 12, color: T.textMuted }}>
              {trade.side} · {fmt.usd(trade.pnl, true)} PnL
            </span>
          </div>
          <button
            onClick={onClose}
            style={{
              background: T.border,
              border: "none",
              color: T.text,
              width: 32,
              height: 32,
              borderRadius: 8,
              cursor: "pointer",
              fontSize: 16,
            }}
          >
            ×
          </button>
        </div>

        {/* Note textarea */}
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Add your trade note, setup description, lessons learned..."
          style={{
            width: "100%",
            minHeight: 120,
            background: T.bg,
            border: `1px solid ${T.border}`,
            color: T.text,
            padding: 14,
            borderRadius: 10,
            fontSize: 13,
            fontFamily: "inherit",
            resize: "vertical",
            outline: "none",
            boxSizing: "border-box",
          }}
        />

        {/* Actions */}
        <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
          <button
            onClick={() => {
              onSave(trade.id, note);
              onClose();
            }}
            style={{
              flex: 1,
              padding: "12px",
              background: T.accent,
              border: "none",
              borderRadius: 10,
              color: themeName === "dark" ? "#000" : "#fff",
              fontWeight: 800,
              fontSize: 14,
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            Save Note
          </button>
          <button
            onClick={onClose}
            style={{
              padding: "12px 20px",
              background: T.border,
              border: "none",
              borderRadius: 10,
              color: T.textSub,
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
