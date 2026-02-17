// ─── SECTION HEADER ─────────────────────────────────────────────────────────
import { useTheme } from "../../hooks/useTheme";

export default function SectionHeader({ title, sub, accent }) {
  const { T } = useTheme();

  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div
          style={{
            width: 3,
            height: 22,
            background: accent || T.accent,
            borderRadius: 2,
          }}
        />
        <h2
          style={{
            margin: 0,
            fontSize: 16,
            fontWeight: 900,
            color: T.text,
            letterSpacing: "-0.02em",
          }}
        >
          {title}
        </h2>
      </div>
      {sub && (
        <p
          style={{
            margin: "4px 0 0 13px",
            fontSize: 12,
            color: T.textMuted,
          }}
        >
          {sub}
        </p>
      )}
    </div>
  );
}
