// ─── FILTER BAR ─────────────────────────────────────────────────────────────
// Global symbol + date range filter bar. Responsive: wraps on mobile.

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
        flexDirection: "column",
        gap: 8,
      }}
    >
      {/* Symbols row */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 6,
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
            marginRight: 2,
          }}
        >
          FILTER
        </span>

        {SYMBOLS.map((sym) => (
          <button
            key={sym}
            onClick={() => toggleSymbol(sym)}
            style={{
              padding: "4px 10px",
              borderRadius: 20,
              border: `1px solid ${
                selectedSymbols.includes(sym) ? T.accent : T.border
              }`,
              background: selectedSymbols.includes(sym)
                ? T.accentGlow
                : "transparent",
              color: selectedSymbols.includes(sym) ? T.accent : T.textMuted,
              fontSize: 10,
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.15s",
              fontFamily: "DM Mono, monospace",
            }}
          >
            {sym.replace("-PERP", "")}
          </button>
        ))}
      </div>

      {/* Date range row */}
      <div
        style={{
          display: "flex",
          gap: 4,
          flexWrap: "wrap",
        }}
      >
        {DATE_RANGES.map((r) => (
          <button
            key={r}
            onClick={() => setDateRange(r)}
            style={{
              padding: "4px 10px",
              borderRadius: 8,
              border: `1px solid ${dateRange === r ? T.accent : T.border}`,
              background: dateRange === r ? T.accentGlow : "transparent",
              color: dateRange === r ? T.accent : T.textMuted,
              fontSize: 10,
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
