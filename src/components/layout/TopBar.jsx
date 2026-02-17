// ─── TOP BAR ────────────────────────────────────────────────────────────────
import { useTheme } from "../../hooks/useTheme";
import { NAV_ITEMS } from "../../utils/constants";

export default function TopBar({ activeTab }) {
  const { themeName, T, toggleTheme } = useTheme();

  const currentLabel =
    NAV_ITEMS.find((n) => n.id === activeTab)?.label || "";

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 20,
        flexWrap: "wrap",
        gap: 12,
      }}
    >
      <div>
        <h1
          style={{
            margin: 0,
            fontSize: 13,
            fontWeight: 900,
            color: T.text,
            letterSpacing: "-0.02em",
          }}
        >
          {currentLabel}
        </h1>
        <div
          style={{
            fontSize: 11,
            color: T.textMuted,
            marginTop: 2,
            fontFamily: "DM Mono, monospace",
          }}
        >
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric",
          })}{" "}
          · UTC
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <div
          style={{
            padding: "6px 12px",
            background: T.greenDim,
            border: `1px solid ${T.green}44`,
            borderRadius: 20,
            fontSize: 10,
            color: T.green,
            fontWeight: 700,
            fontFamily: "DM Mono, monospace",
            display: "flex",
            alignItems: "center",
            gap: 5,
          }}
        >
          <span
            style={{
              width: 5,
              height: 5,
              borderRadius: "50%",
              background: T.green,
              display: "inline-block",
              animation: "pulse 2s infinite",
            }}
          />
          LIVE
        </div>
        <button
          onClick={toggleTheme}
          style={{
            padding: "6px 12px",
            background: T.surface,
            border: `1px solid ${T.border}`,
            borderRadius: 10,
            color: T.textSub,
            cursor: "pointer",
            fontSize: 12,
            fontFamily: "inherit",
          }}
        >
          {themeName === "dark" ? "☀️" : "🌙"}
        </button>
      </div>
    </div>
  );
}
