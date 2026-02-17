// ─── FILTER BAR ─────────────────────────────────────────────────────────────
// Global symbol + date range filter bar shown on every analytics page.

import { useTheme } from "../../hooks/useTheme";
import { useTrades } from "../../hooks/useTrades";
import { SYMBOLS, DATE_RANGES } from "../../utils/constants";

export default function FilterBar() {
  const { T } = useTheme();
  const { selectedSymbols, toggleSymbol, dateRange, setDateRange } =
    useTrades();

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 8,
        alignItems: "center",
      }}
    >
      <span
        style={{
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: "0.1em",
          color: T.textMuted,
          textTransform: "uppercase",
          fontFamily: "DM Mono, monospace",
          marginRight: 4,
        }}
      >
        FILTER
      </span>

      {SYMBOLS.map((sym) => (
        <button
          key={sym}
          onClick={() => toggleSymbol(sym)}
          style={{
            padding: "5px 12px",
            borderRadius: 20,
            border: `1px solid ${
              selectedSymbols.includes(sym) ? T.accent : T.border
            }`,
            background: selectedSymbols.includes(sym)
              ? T.accentGlow
              : "transparent",
            color: selectedSymbols.includes(sym) ? T.accent : T.textMuted,
            fontSize: 11,
            fontWeight: 600,
            cursor: "pointer",
            transition: "all 0.15s",
            fontFamily: "DM Mono, monospace",
          }}
        >
          {sym.replace("-PERP", "")}
        </button>
      ))}

      <div style={{ marginLeft: "auto", display: "flex", gap: 4 }}>
        {DATE_RANGES.map((r) => (
          <button
            key={r}
            onClick={() => setDateRange(r)}
            style={{
              padding: "5px 10px",
              borderRadius: 8,
              border: `1px solid ${dateRange === r ? T.accent : T.border}`,
              background: dateRange === r ? T.accentGlow : "transparent",
              color: dateRange === r ? T.accent : T.textMuted,
              fontSize: 11,
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.15s",
              fontFamily: "DM Mono, monospace",
            }}
          >
            {r}
          </button>
        ))}
      </div>
    </div>
  );
}
