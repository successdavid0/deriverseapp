// ─── TRADE TABLE ────────────────────────────────────────────────────────────
// Sortable, paginated trade journal table with annotation support.

import { useState, useMemo } from "react";
import { useTheme } from "../../hooks/useTheme";
import { fmt } from "../../utils/formatters";
import { TRADES_PER_PAGE } from "../../utils/constants";

export default function TradeTable({ trades, onAnnotate }) {
  const { T } = useTheme();
  const [sortCol, setSortCol] = useState("exitTs");
  const [sortDir, setSortDir] = useState("desc");
  const [page, setPage] = useState(0);

  const sorted = useMemo(() => {
    return [...trades].sort((a, b) => {
      let va = a[sortCol],
        vb = b[sortCol];
      if (typeof va === "string")
        return sortDir === "asc"
          ? va.localeCompare(vb)
          : vb.localeCompare(va);
      return sortDir === "asc" ? va - vb : vb - va;
    });
  }, [trades, sortCol, sortDir]);

  const paged = sorted.slice(
    page * TRADES_PER_PAGE,
    (page + 1) * TRADES_PER_PAGE
  );
  const pages = Math.ceil(sorted.length / TRADES_PER_PAGE);

  const handleSort = (col) => {
    setSortDir(sortCol === col && sortDir === "desc" ? "asc" : "desc");
    setSortCol(col);
  };

  const headCell = (col, label) => (
    <th
      key={col}
      onClick={() => handleSort(col)}
      style={{
        padding: "10px 12px",
        textAlign: "left",
        fontSize: 10,
        fontWeight: 700,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        color: sortCol === col ? T.accent : T.textMuted,
        cursor: "pointer",
        whiteSpace: "nowrap",
        background: T.surfaceAlt,
        borderBottom: `1px solid ${T.border}`,
      }}
    >
      {label} {sortCol === col ? (sortDir === "asc" ? "↑" : "↓") : ""}
    </th>
  );

  return (
    <div
      style={{
        borderRadius: 14,
        border: `1px solid ${T.border}`,
        overflow: "hidden",
      }}
    >
      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontFamily: "DM Mono, monospace",
          }}
        >
          <thead>
            <tr>
              {headCell("id", "ID")}
              {headCell("symbol", "Symbol")}
              {headCell("side", "Side")}
              {headCell("pnl", "PnL")}
              {headCell("fee", "Fee")}
              {headCell("size", "Size")}
              {headCell("orderType", "Order Type")}
              {headCell("duration", "Duration")}
              {headCell("leverage", "Lev")}
              {headCell("exitTs", "Close")}
              <th
                style={{
                  padding: "10px 12px",
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: T.textMuted,
                  background: T.surfaceAlt,
                  borderBottom: `1px solid ${T.border}`,
                }}
              >
                NOTE
              </th>
            </tr>
          </thead>
          <tbody>
            {paged.map((t, i) => (
              <tr
                key={t.id}
                style={{
                  background: i % 2 === 0 ? T.surface : T.surfaceAlt,
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = `${T.accent}0A`)
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background =
                    i % 2 === 0 ? T.surface : T.surfaceAlt)
                }
              >
                <td
                  style={{
                    padding: "9px 12px",
                    fontSize: 11,
                    color: T.textMuted,
                  }}
                >
                  {t.id}
                </td>
                <td
                  style={{
                    padding: "9px 12px",
                    fontSize: 12,
                    fontWeight: 700,
                    color: T.text,
                  }}
                >
                  {t.symbol}
                </td>
                <td style={{ padding: "9px 12px" }}>
                  <span
                    style={{
                      padding: "3px 8px",
                      borderRadius: 20,
                      fontSize: 10,
                      fontWeight: 700,
                      background:
                        t.side === "LONG" ? T.greenDim : T.redDim,
                      color: t.side === "LONG" ? T.green : T.red,
                      letterSpacing: "0.06em",
                    }}
                  >
                    {t.side}
                  </span>
                </td>
                <td
                  style={{
                    padding: "9px 12px",
                    fontSize: 12,
                    fontWeight: 700,
                    color: t.pnl >= 0 ? T.green : T.red,
                  }}
                >
                  {fmt.usd(t.pnl, true)}
                </td>
                <td
                  style={{
                    padding: "9px 12px",
                    fontSize: 11,
                    color: T.textSub,
                  }}
                >
                  -{fmt.usd(t.fee)}
                </td>
                <td
                  style={{
                    padding: "9px 12px",
                    fontSize: 11,
                    color: T.textSub,
                  }}
                >
                  {fmt.usd(t.size)}
                </td>
                <td style={{ padding: "9px 12px" }}>
                  <span
                    style={{
                      padding: "2px 7px",
                      borderRadius: 4,
                      fontSize: 10,
                      background: T.border,
                      color: T.textSub,
                    }}
                  >
                    {t.orderType}
                  </span>
                </td>
                <td
                  style={{
                    padding: "9px 12px",
                    fontSize: 11,
                    color: T.textSub,
                  }}
                >
                  {fmt.dur(t.duration)}
                </td>
                <td
                  style={{
                    padding: "9px 12px",
                    fontSize: 11,
                    color: T.purple,
                  }}
                >
                  {t.leverage}x
                </td>
                <td
                  style={{
                    padding: "9px 12px",
                    fontSize: 10,
                    color: T.textMuted,
                    whiteSpace: "nowrap",
                  }}
                >
                  {fmt.dt(t.exitTs)}
                </td>
                <td style={{ padding: "9px 12px" }}>
                  <button
                    onClick={() => onAnnotate(t)}
                    style={{
                      background: "none",
                      border: `1px solid ${T.border}`,
                      color: T.textSub,
                      padding: "3px 8px",
                      borderRadius: 6,
                      fontSize: 10,
                      cursor: "pointer",
                      fontFamily: "inherit",
                    }}
                  >
                    {t.note ? "✏️" : "+ Note"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination footer */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "12px 16px",
          background: T.surfaceAlt,
          borderTop: `1px solid ${T.border}`,
        }}
      >
        <span
          style={{
            fontSize: 11,
            color: T.textMuted,
            fontFamily: "DM Mono, monospace",
          }}
        >
          {trades.length} trades
        </span>
        <div style={{ display: "flex", gap: 6 }}>
          {Array.from({ length: Math.min(pages, 7) }, (_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              style={{
                width: 28,
                height: 28,
                borderRadius: 6,
                border: `1px solid ${page === i ? T.accent : T.border}`,
                background: page === i ? T.accentGlow : "none",
                color: page === i ? T.accent : T.textMuted,
                fontSize: 11,
                cursor: "pointer",
                fontFamily: "DM Mono, monospace",
              }}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
